"use client"
import "./globals.css"
import { useState, useEffect } from "react"
import { LanguageProvider } from "./contexts/LanguageContext"
import { ThemeProvider } from "./components/ThemeProvider"
import type { ReactNode } from "react"

export default function ClientLayout({
  children,
}: {
  children: ReactNode
}) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <ThemeProvider>
      <LanguageProvider>{children}</LanguageProvider>
    </ThemeProvider>
  )
}
