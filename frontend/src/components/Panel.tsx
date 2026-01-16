import { ReactNode } from "react"

export default function Panel({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <div className="border border-zinc-300 dark:border-zinc-700">
      <div className="px-5 py-4 border-b border-zinc-300 dark:border-zinc-700">
        <div className="text-sm uppercase tracking-[0.22em] text-zinc-600 dark:text-zinc-400">{title}</div>
        {subtitle ? <div className="mt-1 text-base">{subtitle}</div> : null}
      </div>
      <div className="p-5">{children}</div>
    </div>
  )
}
