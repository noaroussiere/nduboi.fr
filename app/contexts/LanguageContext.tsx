"use client"
import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import fr from "@/messages/fr.json"
import en from "@/messages/en.json"

type Language = "fr" | "en"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const dictionaries: Record<Language, any> = { fr, en }

function getNestedTranslation(obj: any, path: string): string | undefined {
  if (!obj || typeof obj !== "object") return undefined
  if (path in obj && typeof obj[path] === "string") {
    return obj[path]
  }
  const parts = path.split(".")
  let current: any = obj
  for (const part of parts) {
    if (current && typeof current === "object" && part in current) {
      current = current[part]
    } else {
      return undefined
    }
  }
  return typeof current === "string" ? current : undefined
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as Language
    if (savedLanguage && (savedLanguage === "fr" || savedLanguage === "en")) {
      setLanguage(savedLanguage)
    } else {
      const browserLanguage = navigator.language.toLowerCase()
      if (browserLanguage.startsWith("fr")) {
        setLanguage("fr")
      } else {
        setLanguage("en")
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("language", language)
  }, [language])

  const t = (key: string): string => {
    const translation = getNestedTranslation(dictionaries[language], key)
    if (translation !== undefined) return translation

    // Fallback to English if current language missing key
    const fallback = getNestedTranslation(dictionaries.en, key)
    if (fallback !== undefined) return fallback

    return key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
