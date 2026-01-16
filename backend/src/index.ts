import "dotenv/config"
import express from "express"
import cors from "cors"
import helmet from "helmet"
import { z } from "zod"
import { GoogleGenerativeAI } from "@google/generative-ai"

const app = express()
app.disable("x-powered-by")

const PORT = Number(process.env.PORT || 8000)
const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173"
const MODEL = process.env.GEMINI_MODEL || "gemini-1.5-flash"

const apiKey = process.env.GEMINI_API_KEY
if (!apiKey) {
  console.error("Missing GEMINI_API_KEY")
}

const genAI = new GoogleGenerativeAI(apiKey || "")

app.use(helmet())
app.use(cors({ origin: CORS_ORIGIN }))
app.use(express.json({ limit: "1mb" }))

type Bucket = { ts: number; count: number }
const buckets = new Map<string, Bucket>()

function ipKey(req: express.Request) {
  const xf = req.headers["x-forwarded-for"]
  const ip = Array.isArray(xf) ? xf[0] : (xf?.split(",")[0] || req.ip)
  return (ip || "unknown").trim()
}

function rateLimit(req: express.Request, res: express.Response, next: express.NextFunction) {
  const key = ipKey(req)
  const now = Date.now()
  const windowMs = 60_000
  const max = 25

  const b = buckets.get(key)
  if (!b || now - b.ts > windowMs) {
    buckets.set(key, { ts: now, count: 1 })
    return next()
  }
  if (b.count >= max) return res.status(429).json({ error: "Rate limit: try again in a minute." })
  b.count += 1
  return next()
}

app.get("/health", (_, res) => res.json({ ok: true }))

const analyzeSchema = z.object({
  userText: z.string().min(1).max(12000)
})

const analyzeOutSchema = z.object({
  summary: z.string(),
  whatYouShared: z.array(z.string()),
  likelyCaseType: z.string(),
  timelineSignals: z.array(z.string()),
  risksAndRedFlags: z.array(z.string()),
  recommendedNextSteps: z.array(z.string()),
  questionsToClarify: z.array(z.string()),
  safetyNote: z.string()
})

function extractJsonObject(raw: string) {
  const a = raw.indexOf("{")
  const b = raw.lastIndexOf("}")
  if (a === -1 || b === -1 || b <= a) return null
  const sliced = raw.slice(a, b + 1)
  try {
    return JSON.parse(sliced)
  } catch {
    return null
  }
}

app.post("/api/analyze", rateLimit, async (req, res) => {
  const parsed = analyzeSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: "Invalid input." })

  if (!apiKey) return res.status(500).json({ error: "Server not configured." })

  const userText = parsed.data.userText

  const system = [
    "You are CaseBeacon, an informational assistant.",
    "You are NOT a lawyer. Do not provide legal advice.",
    "Be calm, formal, and direct.",
    "Only use the user's pasted text; do not invent facts.",
    "If key information is missing, ask optional clarifying questions.",
    "Return ONLY valid JSON. No markdown, no commentary, no extra text."
  ].join(" ")

  const requiredShape = {
    summary: "string",
    whatYouShared: ["string"],
    likelyCaseType: "string",
    timelineSignals: ["string"],
    risksAndRedFlags: ["string"],
    recommendedNextSteps: ["string"],
    questionsToClarify: ["string"],
    safetyNote: "string"
  }

  try {
    const model = genAI.getGenerativeModel({
      model: MODEL,
      systemInstruction: system,
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json"
      }
    })

    const prompt = [
      "Analyze the pasted immigration-related text and produce a simple overview.",
      "Rules:",
      "- If the user pasted an entire email/notice, summarize it plainly.",
      "- If numbers/dates are present, list them under timelineSignals.",
      "- If the user asks for legal advice, refuse and provide safer informational alternatives.",
      "Return JSON only.",
      "Required JSON shape:",
      JSON.stringify(requiredShape),
      "USER_TEXT:",
      userText
    ].join("\n")

    const out = await model.generateContent(prompt)
    const raw = out.response.text()

    const json = extractJsonObject(raw)
    if (!json) return res.status(502).json({ error: "Model returned invalid JSON." })

    const validated = analyzeOutSchema.safeParse(json)
    if (!validated.success) return res.status(502).json({ error: "Model output failed validation." })
    return res.json(validated.data)
  } catch (e: any) {
    const msg = typeof e?.message === "string" ? e.message : "Server error."
    return res.status(500).json({ error: msg })
  }
})

const chatSchema = z.object({
  contextText: z.string().min(1).max(12000),
  question: z.string().min(1).max(2000),
  history: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(4000) })).max(12)
})

app.post("/api/chat", rateLimit, async (req, res) => {
  const parsed = chatSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: "Invalid input." })

  if (!apiKey) return res.status(500).json({ error: "Server not configured." })

  const { contextText, question, history } = parsed.data

  const system = [
    "You are CaseBeacon Chat.",
    "You are NOT a lawyer. No legal advice.",
    "Answer using ONLY the provided CONTEXT_TEXT and the INFO_PAGES below.",
    "If the answer is not supported, say what’s missing and ask one short follow-up question.",
    "Be formal, direct, and helpful.",
    "Never claim to know case status or policy outside the text.",
    "Prefer bullet points."
  ].join(" ")

  const infoPages = [
    "INFO_PAGES:",
    "- What you can do now: organize notices, confirm deadlines, track addresses, keep copies.",
    "- Common USCIS doc types: receipt notice (I-797C), RFE, NOID, biometrics notice, approval/denial notice.",
    "- Safe help: USCIS official help, accredited representatives, reputable non-profits.",
    "- Warnings: do not share full A-number, passport number, SSN, full address in public posts."
  ].join("\n")

  try {
    const model = genAI.getGenerativeModel({
      model: MODEL,
      systemInstruction: system,
      generationConfig: { temperature: 0.25 }
    })

    const thread = history.map(m => `${m.role === "user" ? "USER" : "ASSISTANT"}: ${m.content}`).join("\n")

    const prompt = [
      infoPages,
      "CONTEXT_TEXT:",
      contextText,
      "THREAD:",
      thread || "(none)",
      "USER_QUESTION:",
      question,
      "Answer now."
    ].join("\n\n")

    const out = await model.generateContent(prompt)
    const answer = out.response.text()
    return res.json({ answer })
  } catch (e: any) {
    const msg = typeof e?.message === "string" ? e.message : "Server error."
    return res.status(500).json({ error: msg })
  }
})

app.listen(PORT, () => {
  console.log(`backend listening on ${PORT}`)
})
