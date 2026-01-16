const BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000"

export type AnalyzeResult = {
  summary: string
  whatYouShared: string[]
  likelyCaseType: string
  timelineSignals: string[]
  risksAndRedFlags: string[]
  recommendedNextSteps: string[]
  questionsToClarify: string[]
  safetyNote: string
}

export async function analyze(userText: string): Promise<AnalyzeResult> {
  const r = await fetch(`${BASE}/api/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userText })
  })
  const j = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(j?.error || "Request failed")
  return j as AnalyzeResult
}

export async function chat(
  contextText: string,
  question: string,
  history: { role: "user" | "assistant"; content: string }[]
) {
  const r = await fetch(`${BASE}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contextText, question, history })
  })
  const j = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error(j?.error || "Request failed")
  return j as { answer: string }
}
