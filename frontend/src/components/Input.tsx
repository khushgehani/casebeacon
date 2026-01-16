import { InputHTMLAttributes } from "react"

export default function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={[
        "w-full border px-4 py-3 text-sm",
        "border-zinc-300 bg-white text-zinc-900 placeholder:text-zinc-500",
        "dark:border-zinc-700 dark:bg-black dark:text-zinc-100 dark:placeholder:text-zinc-500",
        props.className || ""
      ].join(" ")}
    />
  )
}
