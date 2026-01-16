import { ButtonHTMLAttributes } from "react"

export default function Button(props: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" }) {
  const variant = props.variant || "primary"
  const cls =
    variant === "primary"
      ? "border border-zinc-300 dark:border-zinc-700 bg-zinc-900 text-white dark:bg-white dark:text-black hover:opacity-90"
      : "border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-900"

  const base = "px-4 py-3 text-sm uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"

  return <button {...props} className={[base, cls, props.className || ""].join(" ")} />
}
