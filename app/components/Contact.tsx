"use client"
import { motion } from "framer-motion"
import { FaGithub, FaEnvelope, FaDownload, FaLinkedin } from "react-icons/fa6"
import { useLanguage } from "../contexts/LanguageContext"

export default function Contact() {
  const { t } = useLanguage()
  return (
    <section id="contact" className="scroll-mt-32">
      <div className="mb-12">
        <h2 className="text-4xl font-bold tracking-tight text-foreground mb-4">
          {t("contact.stayConnected")}
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl">
          {t("contact.collaborationText") || "Let's work together."}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* CV Download Card */}
        <motion.a
          href="/cv.pdf"
          download={`NOA_ROUSSIÈRE_STAGE_EPITECH_CV_${new Date().getFullYear()}.pdf`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bento-card p-8 flex flex-col items-center justify-center group bg-gradient-to-br from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white transition-all shadow-md hover:shadow-lg hover:shadow-blue-500/20 border border-blue-500/20"
        >
          <div className="bg-white/20 p-4 rounded-full mb-4 text-white group-hover:scale-110 transition-transform">
            <FaDownload size={28} />
          </div>
          <span className="text-2xl font-bold mb-1 text-center text-white">{t("contact.downloadCV")}</span>
          <span className="text-xs font-medium opacity-80 uppercase tracking-widest text-white/90">PDF Format</span>
        </motion.a>

        {/* Email Card */}
        <motion.a
          href="mailto:noa.roussiere@epitech.eu"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bento-card p-8 flex flex-col items-center justify-center group"
        >
          <div className="bg-black/5 p-4 rounded-full mb-4 group-hover:bg-black/10 transition-colors">
            <FaEnvelope size={28} className="text-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground mb-1">{t("contact.email")}</span>
          <span className="text-sm font-medium text-muted-foreground text-center">noa.roussiere@epitech.eu</span>
        </motion.a>
      </div>

      {/* Social Media Grid */}
      <div className="grid sm:grid-cols-2 gap-6">
        {[
          {
            icon: FaGithub,
            label: "GitHub",
            url: "https://github.com/nduboi",
          },
          {
            icon: FaLinkedin,
            label: "LinkedIn",
            url: "https://www.linkedin.com/in/noa-roussiere/",
          },
        ].map((social, index) => (
          <motion.a
            key={social.label}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 + (index * 0.1) }}
            className="bento-card p-6 flex items-center justify-center gap-4 group hover:bg-black/5"
          >
            <social.icon size={24} className="text-foreground group-hover:scale-110 transition-transform" />
            <span className="text-foreground font-bold text-base">{social.label}</span>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
