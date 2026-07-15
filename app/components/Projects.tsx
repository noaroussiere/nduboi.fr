"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { FaArrowRight } from "react-icons/fa"
import Link from "next/link"
import { useLanguage } from "../contexts/LanguageContext"
import { getProjects } from "@/lib/services/projectService"
import { Project } from "../projects/data/projectsData"
import { getTechColor } from "@/lib/utils"

const projectGlows = [
  "hover:shadow-[0_20px_40px_rgba(234,179,8,0.12)] hover:border-yellow-500/30 dark:hover:shadow-[0_20px_40px_rgba(234,179,8,0.2)]", // amber
  "hover:shadow-[0_20px_40px_rgba(99,102,241,0.12)] hover:border-indigo-500/30 dark:hover:shadow-[0_20px_40px_rgba(99,102,241,0.2)]", // indigo
  "hover:shadow-[0_20px_40px_rgba(16,185,129,0.12)] hover:border-emerald-500/30 dark:hover:shadow-[0_20px_40px_rgba(16,185,129,0.2)]", // emerald
  "hover:shadow-[0_20px_40px_rgba(14,165,233,0.12)] hover:border-sky-500/30 dark:hover:shadow-[0_20px_40px_rgba(14,165,233,0.2)]", // sky
]

export default function Projects() {
  const { t } = useLanguage()
  const [projects, setProjects] = useState<Project[]>([])

  useEffect(() => {
    getProjects().then(setProjects)
  }, [])

  const displayedProjects: Project[] = projects.slice(0, 4)

  return (
    <section id="projects" className="scroll-mt-32">
      <div className="flex justify-between items-end mb-12">
        <div>
          <span className="eyebrow mb-4">
            01<span className="h-px w-8 bg-border" />WORK
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            {t("projects.title")}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl text-pretty">
            {t("projects.subtitle")}
          </p>
        </div>
        <Link href="/projects" className="hidden sm:flex items-center gap-2 text-sm font-semibold text-foreground hover:text-brand transition-colors group/link">
          {t("projects.viewAll")} <FaArrowRight className="group-hover/link:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {displayedProjects.map((project: Project, index: number) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link href={`/projects?id=${project.id}`} className="block h-full group">
              <div className={`bento-card p-6 h-full flex flex-col justify-between transition-all duration-500 dark:bg-card border border-black/5 dark:border-border rounded-3xl ${projectGlows[index % projectGlows.length]}`}>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 line-clamp-3 leading-relaxed">
                    {t(project.descriptionKey)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.technologies && project.technologies.slice(0, 3).map((techItem, idx) => (
                    <span
                      key={idx}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md tracking-wide ${getTechColor(techItem)}`}
                    >
                      {techItem}
                    </span>
                  ))}
                  {project.technologies && project.technologies.length > 3 && (
                    <span className="px-3 py-1.5 bg-black/5 text-foreground dark:bg-white/5 border border-black/5 dark:border-white/5 text-xs font-semibold rounded-md tracking-wide">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-10 sm:hidden flex justify-center">
        <Link href="/projects" className="flex items-center gap-2 text-sm font-semibold text-foreground bg-black/5 px-6 py-3 rounded-full hover:bg-black/10 transition-colors">
          {t("projects.viewAll")} <FaArrowRight />
        </Link>
      </div>
    </section>
  )
}
