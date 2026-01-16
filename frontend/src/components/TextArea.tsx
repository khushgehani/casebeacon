import { TextareaHTMLAttributes } from "react"

export default function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={[
        "w-full min-h-[220px] resize-y border px-4 py-3 text-sm leading-relaxed",
        "border-zinc-300 bg-white text-zinc-900 placeholder:text-zinc-500",
        "dark:border-zinc-700 dark:bg-black dark:text-zinc-100 dark:placeholder:text-zinc-500",
        props.className || ""
      ].join(" ")}
    />
  )
}
