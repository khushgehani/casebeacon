import { useEffect, useMemo, useRef, useState } from "react"
import { motion } from "framer-motion"
import Panel from "../components/Panel"
import TextArea from "../components/TextArea"
import Input from "../components/Input"
import Button from "../components/Button"
import { chat } from "../lib/api"

type Msg = { role: "user" | "assistant"; content: string }

export default function Chat() {
  const [context, setContext] = useState("")
  const [question, setQuestion] = useState("")
  const [history, setHistory] = useState<Msg[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const endRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem("casebeacon_last_context")
    if (saved) setContext(saved)
  }, [])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [history, loading])

  const canAsk = useMemo(
    () => context.trim().length >= 20 && question.trim().length >= 2 && !loading,
    [context, question, loading]
  )

  const ask = async () => {
    setError(null)
    setLoading(true)
    const q = question.trim()
    setQuestion("")
    const nextHist = [...history, { role: "user", content: q }]
    setHistory(nextHist)
    try {
      const r = await chat(context.trim(), q, nextHist.slice(-10))
      setHistory(h => [...h, { role: "assistant", content: r.answer }])
      localStorage.setItem("casebeacon_last_context", context.trim())
    } catch (e: any) {
      setError(e?.message || "Error")
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setHistory([])
    setError(null)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
      <div className="grid gap-6">
        <Panel title="Chat context" subtitle="Paste the text you want the assistant to reference">
          <div className="grid gap-4">
            <TextArea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="Paste your notice/email/timeline. The assistant will only answer using this text + basic informational guidance."
              className="min-h-[180px]"
            />
            <div className="flex flex-col md:flex-row gap-2">
              <Button
                onClick={() => localStorage.setItem("casebeacon_last_context", context.trim())}
                variant="ghost"
                className="md:w-56"
                disabled={loading}
              >
                Save Context
              </Button>
              <Button onClick={reset} variant="ghost" className="md:w-56" disabled={loading}>
                Clear Chat
              </Button>
            </div>
          </div>
        </Panel>

        <Panel title="Chat" subtitle="Ask questions about what you pasted">
          <div className="grid gap-3">
            <div className="border border-zinc-300 dark:border-zinc-700 p-4 max-h-[340px] overflow-auto">
              {history.length === 0 ? (
                <div className="text-sm text-zinc-600 dark:text-zinc-400">
                  Ask something like: “What does this notice mean?” or “What are my next steps based on this text?”
                </div>
              ) : (
                <div className="grid gap-3">
                  {history.map((m, i) => (
                    <div key={i} className="grid gap-1">
                      <div className="text-xs uppercase tracking-[0.22em] text-zinc-600 dark:text-zinc-400">
                        {m.role === "user" ? "You" : "Assistant"}
                      </div>
                      <div className="text-sm whitespace-pre-wrap leading-relaxed">{m.content}</div>
                      <div className="border-b border-zinc-200 dark:border-zinc-800 mt-2" />
                    </div>
                  ))}
                  {loading ? <div className="text-sm text-zinc-600 dark:text-zinc-400">Thinking…</div> : null}
                  <div ref={endRef} />
                </div>
              )}
            </div>

            <div className="grid md:grid-cols-[1fr_auto] gap-2">
              <Input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Type your question..." />
              <Button onClick={ask} disabled={!canAsk} className="md:w-40">
                Ask
              </Button>
            </div>

            {error ? (
              <div className="border border-red-400 text-red-700 dark:text-red-300 dark:border-red-700 p-3 text-sm">
                {error}
              </div>
            ) : null}

            <div className="text-xs uppercase tracking-[0.22em] text-zinc-600 dark:text-zinc-400">
              Not legal advice. If something isn’t in your text, the assistant will say what’s missing.
            </div>
          </div>
        </Panel>
      </div>
    </motion.div>
  )
}
