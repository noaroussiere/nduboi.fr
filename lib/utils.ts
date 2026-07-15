import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getTechColor(tech: string) {
  const normalized = tech.toLowerCase().trim()
  switch (normalized) {
    case "c":
      return "bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-100 dark:border-blue-900/30"
    case "c++":
      return "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/30"
    case "go":
    case "golang":
      return "bg-cyan-50 text-cyan-600 dark:bg-cyan-950/40 dark:text-cyan-400 border border-cyan-100 dark:border-cyan-900/30"
    case "javascript":
    case "js":
      return "bg-yellow-50 text-yellow-600 dark:bg-yellow-950/40 dark:text-yellow-400 border border-yellow-100 dark:border-yellow-900/30"
    case "typescript":
    case "ts":
      return "bg-sky-50 text-sky-600 dark:bg-sky-950/40 dark:text-sky-400 border border-sky-100 dark:border-sky-900/30"
    case "react":
    case "reactjs":
      return "bg-cyan-50 text-cyan-500 dark:bg-cyan-950/40 dark:text-cyan-400 border border-cyan-100 dark:border-cyan-900/30"
    case "nextjs":
    case "next.js":
      return "bg-neutral-50 text-neutral-800 dark:bg-neutral-950/40 dark:text-neutral-200 border border-neutral-100 dark:border-neutral-800/30"
    case "tailwindcss":
    case "tailwind":
      return "bg-sky-50 text-sky-500 dark:bg-sky-950/40 dark:text-sky-400 border border-sky-100 dark:border-sky-900/30"
    case "docker":
      return "bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-100 dark:border-blue-900/30"
    case "linux":
      return "bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-100 dark:border-amber-900/30"
    case "ruby":
    case "rails":
      return "bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400 border border-red-100 dark:border-red-900/30"
    default:
      return "bg-black/5 text-foreground dark:bg-white/5 border border-black/5 dark:border-white/5"
  }
}

