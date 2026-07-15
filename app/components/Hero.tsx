"use client"
import Image from "next/image"
import { motion } from "framer-motion"
import { FaGithub, FaLinkedin, FaEnvelope, FaChevronDown } from "react-icons/fa"
import { useLanguage } from "../contexts/LanguageContext"

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section
      id="about"
      className="relative min-h-[92vh] flex items-center justify-center pt-32 pb-16 overflow-hidden"
    >
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur px-4 py-1.5 text-xs font-medium text-muted-foreground"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          {t("hero.available")}
        </motion.div>

        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden mb-8 shadow-[0_8px_30px_rgb(0,0,0,0.12)] ring-4 ring-card"
        >
          <Image src="/build/img/nduboi_picture.png" alt="Noa ROUSSIÈRE" fill className="object-cover" priority />
        </motion.div>

        {/* Typography */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <p className="text-sm md:text-base font-medium uppercase tracking-[0.2em] text-muted-foreground mb-4">
            {t("hero.title")}
          </p>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground tracking-tighter leading-[0.95] text-balance">
            Noa <span className="text-brand">ROUSSIÈRE</span>
          </h1>
          <p className="text-xl md:text-2xl text-foreground/90 mb-6 font-medium tracking-tight">
            {t("hero.subtitle")}
          </p>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed text-pretty">
            {t("hero.description")}
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <motion.a
              href="#contact"
              className="px-8 py-3.5 rounded-full bg-foreground text-background font-semibold hover:opacity-90 transition-opacity shadow-[0_8px_30px_rgb(0,0,0,0.12)]"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {t("nav.contact")}
            </motion.a>

            <div className="flex items-center gap-3">
              {[
                { icon: FaGithub, href: "https://github.com/noaroussiere", label: "GitHub" },
                { icon: FaLinkedin, href: "https://www.linkedin.com/in/noa-roussiere/", label: "LinkedIn" },
                { icon: FaEnvelope, href: "mailto:noa.roussiere@epitech.eu", label: "Email" },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-full bg-card border border-border text-foreground hover:border-brand hover:text-brand transition-colors shadow-sm"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon size={20} />
                  <span className="sr-only">{social.label}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-muted-foreground"
      >
        <a href="#projects" aria-label="Scroll down">
          <FaChevronDown size={20} className="hover:text-brand transition-colors cursor-pointer" />
        </a>
      </motion.div>
    </section>
  )
}
