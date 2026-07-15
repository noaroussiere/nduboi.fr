"use client"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FaTimes, FaBars, FaSun, FaMoon } from "react-icons/fa"
import { useLanguage } from "../contexts/LanguageContext"
import { useTheme } from "next-themes"
import Link from "next/link"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()
  const { theme, setTheme } = useTheme()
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

  const closeMenu = () => setIsOpen(false)

  return (
    <motion.header
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "glass" : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="/"
              className="text-xl font-bold tracking-tight text-foreground hover:opacity-70 transition-opacity"
            >
              Noa ROUSSIÈRE
            </Link>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {["about", "projects", "trips", "contact"].map((item) => (
              <motion.a
                key={item}
                href={t(`nav.${item}-href`)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                whileHover={{ y: -1 }}
                whileTap={{ y: 0 }}
              >
                {t(`nav.${item}`)}
              </motion.a>
            ))}

            <div className="h-4 w-px bg-border mx-2"></div>

            {/* Language Toggle */}
            <motion.button
              onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
              className="flex items-center space-x-1.5 text-xs font-semibold text-foreground px-3 py-1.5 rounded-full bg-black/5 hover:bg-black/10 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>{language.toUpperCase()}</span>
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground p-2"
              whileTap={{ scale: 0.9 }}
            >
              {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-background/80 backdrop-blur-sm md:hidden mt-[72px]"
                onClick={closeMenu}
              />

              {/* Mobile Menu */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute top-full left-4 right-4 mt-2 bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-black/5 overflow-hidden md:hidden"
              >
                <div className="p-6">
                  <div className="space-y-2">
                    {["about", "projects", "trips", "contact"].map((item) => (
                      <motion.a
                        key={item}
                        href={t(`nav.${item}-href`)}
                        onClick={closeMenu}
                        className="block text-foreground text-lg font-medium py-3 px-4 rounded-xl hover:bg-black/5 transition-colors"
                      >
                        {t(`nav.${item}`)}
                      </motion.a>
                    ))}
                  </div>

                  <div className="my-4 h-px bg-border"></div>

                  <div className="flex gap-3">
                    {/* Language Toggle */}
                    <motion.button
                      onClick={() => {
                        setLanguage(language === "fr" ? "en" : "fr")
                        closeMenu()
                      }}
                      className="w-full flex items-center justify-between text-foreground py-3 px-4 rounded-xl hover:bg-black/5 transition-colors border border-black/5"
                    >
                      <span className="font-medium">
                        {language === "fr" ? "English" : "Français"}
                      </span>
                      <span className="bg-black text-white px-2.5 py-1 rounded-md text-xs font-bold">
                        {language.toUpperCase()}
                      </span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}
