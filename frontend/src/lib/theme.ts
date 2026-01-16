export type ThemeMode = "light" | "dark"

export function getStoredTheme(): ThemeMode {
  const v = localStorage.getItem("casebeacon_theme")
  if (v === "dark" || v === "light") return v
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
  return prefersDark ? "dark" : "light"
}

export function setStoredTheme(mode: ThemeMode) {
  localStorage.setItem("casebeacon_theme", mode)
}

export function applyTheme(mode: ThemeMode) {
  const root = document.documentElement
  if (mode === "dark") root.classList.add("dark")
  else root.classList.remove("dark")
}
