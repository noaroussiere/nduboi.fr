"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { FaBriefcase, FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa"
import { useLanguage } from "../contexts/LanguageContext"
import { getExperiences, Experience as ExperienceType } from "@/lib/services/experienceService"
import { getTechColor } from "@/lib/utils"

export default function Experience() {
  const { t } = useLanguage()
  const [experiences, setExperiences] = useState<ExperienceType[]>([])

  useEffect(() => {
    getExperiences().then(setExperiences)
  }, [])


  return (
    <section id="experience" className="scroll-mt-32">
      <div className="mb-12">
        <h2 className="text-4xl font-bold tracking-tight text-foreground mb-4">
          {t("experience.title")}
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl">
          {t("experience.subtitle") || "My professional journey and previous roles."}
        </p>
      </div>

      <div className="space-y-6 relative before:absolute before:inset-y-0 before:left-5 md:before:left-1/2 before:-translate-x-1/2 before:w-[2px] before:bg-blue-500/25 before:shadow-[0_0_8px_rgba(59,130,246,0.15)]">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative flex items-center w-full group is-active py-4"
          >
            {/* Timeline Icon */}
            <div className="absolute left-5 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-blue-50 text-blue-600 border-blue-200 shrink-0 z-10 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-100 group-hover:shadow-[0_0_12px_rgba(59,130,246,0.3)]">
              <FaBriefcase size={14} />
            </div>
            
            {/* Card */}
            <div className="w-[calc(100%-3.5rem)] md:w-[calc(50%-3rem)] ml-auto md:ml-0 md:group-odd:mr-auto md:group-even:ml-auto bento-card p-6">
              <div className="flex flex-col mb-4">
                <h3 className="text-xl font-bold text-foreground tracking-tight mb-1">{t(`experience.jobs.${exp.key}.title`)}</h3>
                <p className="text-base font-medium text-muted-foreground">
                  {exp.company} <span className="opacity-70 text-sm font-normal">· {t(`experience.jobs.${exp.key}.type`)}</span>
                </p>
              </div>

              <div className="flex flex-col gap-2 mb-6 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <FaCalendarAlt className="mr-2 opacity-50" size={14} />
                  <span className="font-medium">{t(`experience.jobs.${exp.key}.period`)} <span className="opacity-60 font-normal ml-1">({t(`experience.jobs.${exp.key}.duration`)})</span></span>
                </div>
                <div className="flex items-center">
                  <FaMapMarkerAlt className="mr-2 opacity-50" size={14} />
                  <span className="font-medium">{exp.location}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold tracking-wide ${getTechColor(skill)}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
