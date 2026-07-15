"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useTheme } from "next-themes"
import { FaSun, FaMoon, FaArrowLeft } from "react-icons/fa"
import Link from "next/link"
import { useLanguage } from "../../contexts/LanguageContext"

export default function ProjectHeader() {
  const { theme, setTheme } = useTheme()
  const { language, setLanguage, t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [systemTheme, setSystemTheme] = useState<"light" | "dark">("light")

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)

    // Detect system theme
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
    setSystemTheme(mediaQuery.matches ? "dark" : "light")
    const handleThemeChange = (e: MediaQueryListEvent) => {
      setSystemTheme(e.matches ? "dark" : "light")
    }
    mediaQuery.addListener(handleThemeChange)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      mediaQuery.removeListener(handleThemeChange)
    }
  }, [])

  return (
    <motion.header
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-md py-2 border-b border-border/50" : "bg-transparent py-4"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <nav className="container mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Link href="/">
              <motion.button
                className="flex items-center text-foreground hover:text-primary transition-colors text-sm sm:text-base font-semibold"
                whileHover={{ scale: 1.05, x: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaArrowLeft className="mr-1 sm:mr-2 text-sm sm:text-base" />
                {t("nav.back")}
              </motion.button>
            </Link>
            <div className="h-4 sm:h-6 w-px bg-border"></div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <a
                href="https://nduboi.fr"
                className="text-xl sm:text-2xl font-bold text-foreground hover:text-primary transition-colors tracking-tight"
              >
                Noa ROUSSIÈRE
              </a>
            </motion.div>
          </div>

          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Language Toggle */}
            <motion.button
              onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
              className="flex items-center space-x-1 text-foreground hover:text-primary transition-colors px-3 py-1.5 rounded-full border border-border/50 bg-background/50 hover:bg-primary/10"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-sm font-bold tracking-wide">{language.toUpperCase()}</span>
              <span className="text-xs">🌐</span>
            </motion.button>


          </div>
        </div>
      </nav>
    </motion.header>
  )
}
