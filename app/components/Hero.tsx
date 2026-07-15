"use client"
import Image from "next/image"
import { motion } from "framer-motion"
import { FaGithub, FaLinkedin, FaEnvelope, FaChevronDown } from "react-icons/fa"
import { useLanguage } from "../contexts/LanguageContext"

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section id="about" className="relative min-h-[90vh] flex items-center justify-center pt-32 pb-12 overflow-hidden bg-background">
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        
        {/* Simple crisp avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden mb-10 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border-4 border-white"
        >
          <Image src="/build/img/nduboi_picture.png" alt="Noa ROUSSIÈRE" fill className="object-cover" priority />
        </motion.div>

        {/* Minimalist Typography */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground tracking-tighter leading-tight">
            Noa <br className="md:hidden" /> ROUSSIÈRE
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-10 font-medium tracking-tight">
            {t("hero.subtitle")}
          </p>
          <p className="text-lg text-muted-foreground/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            {t("hero.description")}
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <motion.a
              href="#contact"
              className="px-8 py-3.5 rounded-full bg-foreground text-background font-semibold hover:scale-105 transition-transform shadow-[0_8px_30px_rgb(0,0,0,0.12)]"
              whileTap={{ scale: 0.95 }}
            >
              {t("nav.contact")}
            </motion.a>
            
            <div className="flex items-center gap-4">
              {[
                { icon: FaGithub, href: "https://github.com/nduboi", label: "GitHub" },
                { icon: FaLinkedin, href: "https://www.linkedin.com/in/noa-roussiere/", label: "LinkedIn" },
                { icon: FaEnvelope, href: "mailto:noa.roussiere@epitech.eu", label: "Email" }
              ].map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-full bg-white border border-black/5 text-foreground hover:bg-black/5 transition-colors shadow-sm"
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
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <a href="#projects" aria-label="Scroll down">
          <FaChevronDown size={20} className="hover:text-primary transition-colors cursor-pointer" />
        </a>
      </motion.div>
    </section>
  )
}
