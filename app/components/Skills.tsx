"use client"
import { motion } from "framer-motion"
import {
  SiC,
  SiCplusplus,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiGo,
  SiDeno,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiLinux,
  SiGit,
  SiTailwindcss,
  SiDocker,
  SiAnsible,
  SiTerraform,
  SiJenkins,
  SiCss3,
  SiHtml5,
  SiGithub,
  SiRuby,
  SiRubyonrails
} from "react-icons/si"
import { useLanguage } from "../contexts/LanguageContext"

const skillCategories = [
  {
    titleKey: "contact.category.languages",
    skills: [
      { name: "C", icon: SiC },
      { name: "C++", icon: SiCplusplus },
      { name: "Ruby", icon: SiRuby },
      { name: "Go", icon: SiGo },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Python", icon: SiPython },
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss3 },
    ],
  },
  {
    titleKey: "contact.category.frameworks",
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Deno", icon: SiDeno },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React", icon: SiReact },
      { name: "TailwindCSS", icon: SiTailwindcss },
      { name: "On Rails", icon: SiRubyonrails },
    ],
  },
  {
    titleKey: "contact.category.devops",
    skills: [
      { name: "Docker", icon: SiDocker },
      { name: "Ansible", icon: SiAnsible },
      { name: "Terraform", icon: SiTerraform },
      { name: "Jenkins", icon: SiJenkins },
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Linux", icon: SiLinux },
    ],
  },
]

const brandColors: Record<string, { text: string; bg: string; border: string; hoverBg: string; hoverBorder: string }> = {
  C: {
    text: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-50/70 dark:bg-blue-950/20",
    border: "border-blue-100 dark:border-blue-900/30",
    hoverBg: "hover:bg-blue-100/80 dark:hover:bg-blue-900/30",
    hoverBorder: "hover:border-blue-300 dark:hover:border-blue-700/50",
  },
  "C++": {
    text: "text-indigo-600 dark:text-indigo-400",
    bg: "bg-indigo-50/70 dark:bg-indigo-950/20",
    border: "border-indigo-100 dark:border-indigo-900/30",
    hoverBg: "hover:bg-indigo-100/80 dark:hover:bg-indigo-900/30",
    hoverBorder: "hover:border-indigo-300 dark:hover:border-indigo-700/50",
  },
  Ruby: {
    text: "text-red-600 dark:text-red-400",
    bg: "bg-red-50/70 dark:bg-red-950/20",
    border: "border-red-100 dark:border-red-900/30",
    hoverBg: "hover:bg-red-100/80 dark:hover:bg-red-900/30",
    hoverBorder: "hover:border-red-300 dark:hover:border-red-700/50",
  },
  "On Rails": {
    text: "text-red-700 dark:text-red-500",
    bg: "bg-red-50/70 dark:bg-red-950/20",
    border: "border-red-100 dark:border-red-900/30",
    hoverBg: "hover:bg-red-100/80 dark:hover:bg-red-900/30",
    hoverBorder: "hover:border-red-300 dark:hover:border-red-700/50",
  },
  Go: {
    text: "text-cyan-600 dark:text-cyan-400",
    bg: "bg-cyan-50/70 dark:bg-cyan-950/20",
    border: "border-cyan-100 dark:border-cyan-900/30",
    hoverBg: "hover:bg-cyan-100/80 dark:hover:bg-cyan-900/30",
    hoverBorder: "hover:border-cyan-300 dark:hover:border-cyan-700/50",
  },
  JavaScript: {
    text: "text-yellow-600 dark:text-yellow-500",
    bg: "bg-yellow-50/60 dark:bg-yellow-950/20",
    border: "border-yellow-100 dark:border-yellow-900/20",
    hoverBg: "hover:bg-yellow-100/70 dark:hover:bg-yellow-900/30",
    hoverBorder: "hover:border-yellow-300 dark:hover:border-yellow-700/50",
  },
  TypeScript: {
    text: "text-sky-600 dark:text-sky-400",
    bg: "bg-sky-50/70 dark:bg-sky-950/20",
    border: "border-sky-100 dark:border-sky-900/30",
    hoverBg: "hover:bg-sky-100/80 dark:hover:bg-sky-900/30",
    hoverBorder: "hover:border-sky-300 dark:hover:border-sky-700/50",
  },
  Python: {
    text: "text-emerald-700 dark:text-emerald-400",
    bg: "bg-emerald-50/70 dark:bg-emerald-950/20",
    border: "border-emerald-100 dark:border-emerald-900/30",
    hoverBg: "hover:bg-emerald-100/80 dark:hover:bg-emerald-900/30",
    hoverBorder: "hover:border-emerald-300 dark:hover:border-emerald-700/50",
  },
  HTML: {
    text: "text-orange-600 dark:text-orange-400",
    bg: "bg-orange-50/70 dark:bg-orange-950/20",
    border: "border-orange-100 dark:border-orange-900/30",
    hoverBg: "hover:bg-orange-100/80 dark:hover:bg-orange-900/30",
    hoverBorder: "hover:border-orange-300 dark:hover:border-orange-700/50",
  },
  CSS: {
    text: "text-blue-500 dark:text-blue-450",
    bg: "bg-blue-50/70 dark:bg-blue-950/20",
    border: "border-blue-100 dark:border-blue-900/30",
    hoverBg: "hover:bg-blue-100/80 dark:hover:bg-blue-900/30",
    hoverBorder: "hover:border-blue-300 dark:hover:border-blue-700/50",
  },
  "Node.js": {
    text: "text-green-600 dark:text-green-400",
    bg: "bg-green-50/70 dark:bg-green-950/20",
    border: "border-green-100 dark:border-green-900/30",
    hoverBg: "hover:bg-green-100/80 dark:hover:bg-green-900/30",
    hoverBorder: "hover:border-green-300 dark:hover:border-green-700/50",
  },
  Deno: {
    text: "text-neutral-700 dark:text-neutral-300",
    bg: "bg-neutral-50/70 dark:bg-neutral-900/20",
    border: "border-neutral-200 dark:border-neutral-800/30",
    hoverBg: "hover:bg-neutral-100 dark:hover:bg-neutral-800/30",
    hoverBorder: "hover:border-neutral-350 dark:hover:border-neutral-700",
  },
  "Next.js": {
    text: "text-black dark:text-white",
    bg: "bg-neutral-100/70 dark:bg-neutral-900/30",
    border: "border-neutral-200 dark:border-neutral-800/40",
    hoverBg: "hover:bg-neutral-200 dark:hover:bg-neutral-800/50",
    hoverBorder: "hover:border-neutral-400 dark:hover:border-neutral-600",
  },
  React: {
    text: "text-cyan-500 dark:text-cyan-400",
    bg: "bg-cyan-50/70 dark:bg-cyan-950/20",
    border: "border-cyan-100 dark:border-cyan-900/30",
    hoverBg: "hover:bg-cyan-100/80 dark:hover:bg-cyan-900/30",
    hoverBorder: "hover:border-cyan-300 dark:hover:border-cyan-700/50",
  },
  TailwindCSS: {
    text: "text-teal-600 dark:text-teal-400",
    bg: "bg-teal-50/70 dark:bg-teal-950/20",
    border: "border-teal-100 dark:border-teal-900/30",
    hoverBg: "hover:bg-teal-100/80 dark:hover:bg-teal-900/30",
    hoverBorder: "hover:border-teal-300 dark:hover:border-teal-700/50",
  },
  Docker: {
    text: "text-blue-500 dark:text-blue-400",
    bg: "bg-blue-50/70 dark:bg-blue-950/20",
    border: "border-blue-100 dark:border-blue-900/30",
    hoverBg: "hover:bg-blue-100/80 dark:hover:bg-blue-900/30",
    hoverBorder: "hover:border-blue-300 dark:hover:border-blue-700/50",
  },
  Ansible: {
    text: "text-red-500 dark:text-red-400",
    bg: "bg-red-50/70 dark:bg-red-950/20",
    border: "border-red-100 dark:border-red-900/30",
    hoverBg: "hover:bg-red-100/80 dark:hover:bg-red-900/30",
    hoverBorder: "hover:border-red-300 dark:hover:border-red-700/50",
  },
  Terraform: {
    text: "text-violet-600 dark:text-violet-400",
    bg: "bg-violet-50/70 dark:bg-violet-950/20",
    border: "border-violet-100 dark:border-violet-900/30",
    hoverBg: "hover:bg-violet-100/80 dark:hover:bg-violet-900/30",
    hoverBorder: "hover:border-violet-300 dark:hover:border-violet-700/50",
  },
  Jenkins: {
    text: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-50/70 dark:bg-amber-950/20",
    border: "border-amber-100 dark:border-amber-900/30",
    hoverBg: "hover:bg-amber-100/80 dark:hover:bg-amber-900/30",
    hoverBorder: "hover:border-amber-300 dark:hover:border-amber-700/50",
  },
  Git: {
    text: "text-orange-500 dark:text-orange-400",
    bg: "bg-orange-50/70 dark:bg-orange-950/20",
    border: "border-orange-100 dark:border-orange-900/30",
    hoverBg: "hover:bg-orange-100/80 dark:hover:bg-orange-900/30",
    hoverBorder: "hover:border-orange-300 dark:hover:border-orange-700/50",
  },
  GitHub: {
    text: "text-neutral-800 dark:text-neutral-200",
    bg: "bg-neutral-100/70 dark:bg-neutral-900/20",
    border: "border-neutral-200 dark:border-neutral-800/30",
    hoverBg: "hover:bg-neutral-200/80 dark:hover:bg-neutral-800/30",
    hoverBorder: "hover:border-neutral-400 dark:hover:border-neutral-600/50",
  },
  Linux: {
    text: "text-yellow-600 dark:text-yellow-400",
    bg: "bg-yellow-50/70 dark:bg-yellow-950/20",
    border: "border-yellow-100 dark:border-yellow-900/30",
    hoverBg: "hover:bg-yellow-100/80 dark:hover:bg-yellow-900/30",
    hoverBorder: "hover:border-yellow-300 dark:hover:border-yellow-700/50",
  },
}

export default function Skills() {
  const { t } = useLanguage()

  return (
    <section id="skills" className="scroll-mt-32">
      <div className="mb-12">
        <span className="eyebrow mb-4">
          02<span className="h-px w-8 bg-border" />STACK
        </span>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
          {t("contact.skills")}
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl text-pretty">
          {t("skills.subtitle")}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {skillCategories.map((category, categoryIndex) => (
          <motion.div
            key={category.titleKey}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            className="bento-card p-6 dark:bg-card border border-black/5 dark:border-border rounded-3xl"
          >
            <h3 className="text-lg font-bold text-foreground mb-6 tracking-tight border-b border-black/5 dark:border-border pb-4">{t(category.titleKey)}</h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill) => {
                const colors = brandColors[skill.name] || {
                  text: "text-foreground",
                  bg: "bg-black/5 dark:bg-white/5",
                  border: "border-black/5 dark:border-white/5",
                  hoverBg: "hover:bg-black/10 dark:hover:bg-white/10",
                  hoverBorder: "hover:border-black/10 dark:hover:bg-white/10",
                }
                return (
                  <div
                    key={skill.name}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 border ${colors.bg} ${colors.border} ${colors.hoverBg} ${colors.hoverBorder}`}
                  >
                    <skill.icon size={16} className={colors.text} />
                    <span className={`text-sm font-medium tracking-wide ${colors.text}`}>
                      {skill.name}
                    </span>
                  </div>
                )
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
