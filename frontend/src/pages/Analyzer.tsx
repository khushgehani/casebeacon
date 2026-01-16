import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import Panel from "../components/Panel"
import TextArea from "../components/TextArea"
import Button from "../components/Button"
import { analyze, AnalyzeResult } from "../lib/api"

function ListBox({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="border border-zinc-300 dark:border-zinc-700">
      <div className="px-4 py-3 border-b border-zinc-300 dark:border-zinc-700 text-xs uppercase tracking-[0.22em] text-zinc-600 dark:text-zinc-400">
        {title}
      </div>
      <div className="p-4">
        {items.length ? (
          <ul className="list-disc pl-5 space-y-2 text-sm text-zinc-800 dark:text-zinc-200">
            {items.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        ) : (
          <div className="text-sm text-zinc-600 dark:text-zinc-400">None listed.</div>
        )}
      </div>
    </div>
  )
}

export default function Analyzer() {
  const [text, setText] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<AnalyzeResult | null>(null)

  const canRun = useMemo(() => text.trim().length >= 20 && !loading, [text, loading])

  const run = async () => {
    setError(null)
    setLoading(true)
    setResult(null)
    try {
      const r = await analyze(text.trim())
      setResult(r)
      localStorage.setItem("casebeacon_last_context", text.trim())
    } catch (e: any) {
      setError(e?.message || "Error")
    } finally {
      setLoading(false)
    }
  }

  const clear = () => {
    setText("")
    setResult(null)
    setError(null)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
      <div className="grid gap-6">
        <Panel title="Analyzer" subtitle="Paste any notice, email, timeline, or your own summary">
          <div className="grid gap-4">
            <TextArea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste here. Remove sensitive identifiers if you prefer."
            />
            <div className="flex flex-col md:flex-row gap-2">
              <Button onClick={run} disabled={!canRun} className="md:w-56">
                {loading ? "Analyzing..." : "Analyze"}
              </Button>
              <Button onClick={clear} variant="ghost" className="md:w-56" disabled={loading}>
                Clear
              </Button>
            </div>
            {error ? (
              <div className="border border-red-400 text-red-700 dark:text-red-300 dark:border-red-700 p-3 text-sm">
                {error}
              </div>
            ) : null}
          </div>
        </Panel>

        {result ? (
          <div className="grid gap-6">
            <Panel title="Overview" subtitle="Plain-language summary">
              <div className="text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">{result.summary}</div>
              <div className="mt-4 border-t border-zinc-300 dark:border-zinc-700 pt-4 grid md:grid-cols-2 gap-4">
                <div className="border border-zinc-300 dark:border-zinc-700 p-4">
                  <div className="text-xs uppercase tracking-[0.22em] text-zinc-600 dark:text-zinc-400">Likely case type</div>
                  <div className="mt-2 text-sm">{result.likelyCaseType}</div>
                </div>
                <div className="border border-zinc-300 dark:border-zinc-700 p-4">
                  <div className="text-xs uppercase tracking-[0.22em] text-zinc-600 dark:text-zinc-400">Safety note</div>
                  <div className="mt-2 text-sm">{result.safetyNote}</div>
                </div>
              </div>
            </Panel>

            <div className="grid md:grid-cols-2 gap-6">
              <ListBox title="What you shared" items={result.whatYouShared} />
              <ListBox title="Timeline signals" items={result.timelineSignals} />
              <ListBox title="Risks and red flags" items={result.risksAndRedFlags} />
              <ListBox title="Recommended next steps" items={result.recommendedNextSteps} />
            </div>

            <Panel title="Optional clarifying questions" subtitle="Only answer what you’re comfortable sharing">
              <ul className="list-disc pl-5 space-y-2 text-sm text-zinc-800 dark:text-zinc-200">
                {result.questionsToClarify.map((x, i) => (
                  <li key={i}>{x}</li>
                ))}
              </ul>
            </Panel>
          </div>
        ) : null}
      </div>
    </motion.div>
  )
}
