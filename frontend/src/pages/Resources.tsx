import { motion } from "framer-motion"
import Panel from "../components/Panel"

function LinkCard({ title, desc, href }: { title: string; desc: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="border border-zinc-300 dark:border-zinc-700 p-4 hover:bg-zinc-100 dark:hover:bg-zinc-900"
    >
      <div className="text-sm uppercase tracking-[0.22em] text-zinc-600 dark:text-zinc-400">{title}</div>
      <div className="mt-2 text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">{desc}</div>
      <div className="mt-3 text-xs uppercase tracking-[0.22em] text-zinc-600 dark:text-zinc-400 break-all">{href}</div>
    </a>
  )
}

export default function Resources() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
      <div className="grid gap-6">
        <Panel title="Official sources" subtitle="Start with primary information">
          <div className="grid md:grid-cols-2 gap-4">
            <LinkCard title="USCIS Home" desc="Official USCIS homepage." href="https://www.uscis.gov/" />
            <LinkCard title="USCIS X (Twitter)" desc="Official announcements, alerts, and updates." href="https://x.com/USCIS" />
            <LinkCard title="USCIS Contact Center" desc="Official contact and help options." href="https://www.uscis.gov/contactcenter" />
            <LinkCard title="Avoid scams" desc="Learn common scam patterns and safe practices." href="https://www.uscis.gov/avoid-scams" />
          </div>
        </Panel>

        <Panel title="Communities" subtitle="Compare experiences without oversharing">
          <div className="grid md:grid-cols-2 gap-4">
            <LinkCard title="r/USCIS" desc="General discussion for USCIS processes." href="https://www.reddit.com/r/USCIS/" />
            <LinkCard title="r/immigration" desc="Broad immigration support discussions." href="https://www.reddit.com/r/immigration/" />
            <LinkCard title="VisaJourney" desc="Community forums and timelines." href="https://www.visajourney.com/" />
            <LinkCard title="AILA lawyer search" desc="Find an immigration attorney (verify credentials)." href="https://www.aila.org/lawyer-search" />
          </div>
        </Panel>

        <Panel title="Safety" subtitle="What not to post publicly">
          <ul className="grid md:grid-cols-2 gap-3 text-sm text-zinc-800 dark:text-zinc-200">
            <li className="border border-zinc-300 dark:border-zinc-700 p-4">Full A-number, SSN, passport number</li>
            <li className="border border-zinc-300 dark:border-zinc-700 p-4">Full address, DOB + document IDs together</li>
            <li className="border border-zinc-300 dark:border-zinc-700 p-4">Case numbers tied to identity on public forums</li>
            <li className="border border-zinc-300 dark:border-zinc-700 p-4">Scans of notices with barcodes intact</li>
          </ul>
        </Panel>
      </div>
    </motion.div>
  )
}
