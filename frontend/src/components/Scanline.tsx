export default function Scanline() {
  return (
    <div className="relative overflow-hidden border border-zinc-300 dark:border-zinc-700">
      <div className="p-6 bg-white dark:bg-black">
        <div className="text-xs uppercase tracking-[0.25em] text-zinc-600 dark:text-zinc-400">Welcome</div>
        <div className="mt-2 text-2xl font-semibold tracking-tight">Paste → Understand → Ask</div>
        <div className="mt-3 text-zinc-700 dark:text-zinc-300 leading-relaxed">
          CaseBeacon summarizes your pasted text into a simple overview and lets you ask questions grounded in what you shared.
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-0 h-full w-1/3 opacity-25 bg-gradient-to-r from-transparent via-zinc-500 to-transparent dark:via-zinc-300 animate-scan" />
      </div>
    </div>
  )
}
