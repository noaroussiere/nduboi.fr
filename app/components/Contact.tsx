"use client"
import { motion } from "framer-motion"
import { FaGithub, FaEnvelope, FaDownload, FaLinkedin } from "react-icons/fa6"
import { useLanguage } from "../contexts/LanguageContext"

export default function Contact() {
  const { t } = useLanguage()
  return (
    <section id="contact" className="scroll-mt-32">
      <div className="mb-12">
        <span className="eyebrow mb-4">
          04<span className="h-px w-8 bg-border" />CONTACT
        </span>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
          {t("contact.stayConnected")}
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl text-pretty">
          {t("contact.collaborationText")}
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
          className="bento-card p-8 flex flex-col items-center justify-center group bg-brand text-brand-foreground transition-all shadow-md hover:shadow-lg hover:shadow-brand/25 border border-brand"
        >
          <div className="bg-brand-foreground/20 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform">
            <FaDownload size={28} />
          </div>
          <span className="text-2xl font-bold mb-1 text-center">{t("contact.downloadCV")}</span>
          <span className="text-xs font-medium opacity-80 uppercase tracking-widest">PDF Format</span>
        </motion.a>

        {/* Email Card */}
        <motion.a
          href="mailto:noa.roussiere@epitech.eu"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bento-card p-8 flex flex-col items-center justify-center group hover:border-brand"
        >
          <div className="bg-muted p-4 rounded-full mb-4 group-hover:bg-accent group-hover:text-brand transition-colors">
            <FaEnvelope size={28} className="text-foreground group-hover:text-brand transition-colors" />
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
            url: "https://github.com/noaroussiere",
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
            className="bento-card p-6 flex items-center justify-center gap-4 group hover:border-brand"
          >
            <social.icon size={24} className="text-foreground group-hover:text-brand group-hover:scale-110 transition-all" />
            <span className="text-foreground font-bold text-base">{social.label}</span>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
