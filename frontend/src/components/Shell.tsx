import { ReactNode, useEffect, useMemo, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { motion } from "framer-motion"
import { applyTheme, getStoredTheme, setStoredTheme, ThemeMode } from "../lib/theme"

function NavLink({ to, label }: { to: string; label: string }) {
  const loc = useLocation()
  const active = loc.pathname === to
  return (
    <Link
      to={to}
      className={[
        "px-3 py-2 border text-sm tracking-wide uppercase",
        "border-zinc-300 text-zinc-900 hover:bg-zinc-100",
        "dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-900",
        active ? "bg-zinc-100 dark:bg-zinc-900" : ""
      ].join(" ")}
    >
      {label}
    </Link>
  )
}

export default function Shell({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>("light")

  useEffect(() => {
    const m = getStoredTheme()
    setMode(m)
    applyTheme(m)
  }, [])

  const toggle = () => {
    const next: ThemeMode = mode === "dark" ? "light" : "dark"
    setMode(next)
    setStoredTheme(next)
    applyTheme(next)
  }

  const corner = useMemo(() => {
    return (
      <button
        onClick={toggle}
        className={[
          "fixed top-4 right-4 z-50 border px-3 py-2 text-xs uppercase tracking-wider",
          "border-zinc-300 text-zinc-900 hover:bg-zinc-100",
          "dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-900"
        ].join(" ")}
        aria-label="Toggle theme"
      >
        {mode === "dark" ? "Light" : "Dark"}
      </button>
    )
  }, [mode])

  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-black dark:text-zinc-100 flex flex-col">
      {corner}

      <div className="max-w-6xl mx-auto px-5 w-full flex-1">
        <div className="pt-6 pb-5 flex items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <div className="text-xs tracking-[0.3em] uppercase text-zinc-600 dark:text-zinc-400">
              CaseBeacon
            </div>
            <div className="text-2xl tracking-tight font-semibold">Clarity from your own text</div>
          </div>

          <div className="hidden md:flex gap-2">
            <NavLink to="/" label="Home" />
            <NavLink to="/analyze" label="Analyzer" />
            <NavLink to="/chat" label="Chat" />
            <NavLink to="/resources" label="Resources" />
            <NavLink to="/about" label="About" />
          </div>
        </div>

        <div className="md:hidden flex flex-wrap gap-2 pb-6">
          <NavLink to="/" label="Home" />
          <NavLink to="/analyze" label="Analyzer" />
          <NavLink to="/chat" label="Chat" />
          <NavLink to="/resources" label="Resources" />
          <NavLink to="/about" label="About" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="pb-14"
        >
          {children}
        </motion.div>
      </div>

      <footer className="border-t border-zinc-300 dark:border-zinc-700">
        <div className="max-w-6xl mx-auto px-5 py-4 flex justify-center">
          <div className="text-xs uppercase tracking-[0.25em] text-zinc-600 dark:text-zinc-400">
            Made by{" "}
            <a
              href="https://www.linkedin.com/in/khush-gehani/"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              Khush Gehani
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
