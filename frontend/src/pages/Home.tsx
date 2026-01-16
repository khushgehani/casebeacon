import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import Panel from "../components/Panel"
import Button from "../components/Button"
import Scanline from "../components/Scanline"

export default function Home() {
  return (
    <div className="grid gap-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
        <Scanline />
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        <Panel title="Analyzer" subtitle="Simple overview from your pasted text">
          <div className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            Paste a notice, email, or your own timeline. Get a plain summary, timeline signals, red flags, and next steps.
          </div>
          <div className="mt-4">
            <Link to="/analyze">
              <Button className="w-full">Open Analyzer</Button>
            </Link>
          </div>
        </Panel>

        <Panel title="Chat" subtitle="Ask questions grounded in what you pasted">
          <div className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            Ask follow-ups without guessing. If a detail isn’t in the text, the assistant will say what’s missing.
          </div>
          <div className="mt-4">
            <Link to="/chat">
              <Button className="w-full">Open Chat</Button>
            </Link>
          </div>
        </Panel>

        <Panel title="Resources" subtitle="Official links + reputable communities">
          <div className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            Quick access to official sources, guides, and communities to compare experiences safely.
          </div>
          <div className="mt-4">
            <Link to="/resources">
              <Button className="w-full" variant="ghost">Open Resources</Button>
            </Link>
          </div>
        </Panel>
      </div>

      <Panel title="Privacy" subtitle="You control what you share">
        <ul className="grid md:grid-cols-2 gap-3 text-sm text-zinc-700 dark:text-zinc-300">
          <li className="border border-zinc-300 dark:border-zinc-700 p-3">Avoid pasting: SSN, passport number, full address, full A-number.</li>
          <li className="border border-zinc-300 dark:border-zinc-700 p-3">Partial info is fine. CaseBeacon will ask optional clarifying questions.</li>
        </ul>
        <div className="mt-4 text-xs uppercase tracking-[0.22em] text-zinc-600 dark:text-zinc-400">Not legal advice</div>
      </Panel>
    </div>
  )
}
