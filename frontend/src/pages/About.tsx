import { motion } from "framer-motion"
import Panel from "../components/Panel"

export default function About() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
      <div className="grid gap-6">
        <Panel title="About" subtitle="Why this exists">
          <div className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
            CaseBeacon is a text-first assistant: paste what you have, get a clean overview, and ask follow-up questions grounded in your text. It does not connect to USCIS systems and does not provide legal advice.
          </div>
        </Panel>

        <Panel title="Disclaimer" subtitle="Important">
          <div className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
            This tool provides general informational help and plain-language summaries. It is not a substitute for professional legal advice. If you face deadlines, denials, or complex issues, consider consulting accredited support or an attorney.
          </div>
        </Panel>
      </div>
    </motion.div>
  )
}
