"use client"
import { motion } from "framer-motion"
import type { Project } from "../data/projectsData"
import { useLanguage } from "../../contexts/LanguageContext"

interface ProjectSidebarProps {
  projects: Project[]
  selectedProject: Project
  onSelectProject: (project: Project) => void
}

const getStatusColor = (status: Project["status"]) => {
  switch (status) {
    case "finished":
      return "bg-green-500"
    case "inProgress":
      return "bg-yellow-500"
    case "toImprove":
      return "bg-orange-500"
    default:
      return "bg-gray-500"
  }
}

const getStatusTextColor = (status: Project["status"]) => {
  switch (status) {
    case "finished":
      return "text-green-500"
    case "inProgress":
      return "text-yellow-500"
    case "toImprove":
      return "text-orange-500"
    default:
      return "text-gray-500"
  }
}

export default function ProjectSidebar({ projects, selectedProject, onSelectProject }: ProjectSidebarProps) {
  const { t } = useLanguage()
  return (
    <div className="blue-glass rounded-3xl p-6 border border-border/50 h-full">
      <h2 className="text-xl sm:text-2xl font-bold mb-6 text-foreground">
        {t("projects.title")}
      </h2>
      <div className="space-y-3">
        {projects.map((project, index) => (
          <motion.button
            key={project.id}
            onClick={() => onSelectProject(project)}
            className={`w-full text-left p-4 rounded-2xl transition-all duration-300 border ${
              selectedProject.id === project.id
                ? "bg-primary/10 border-primary/50 text-foreground"
                : "bg-background/50 border-border/40 text-muted-foreground hover:border-primary/30 hover:bg-background/80"
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className={`font-semibold text-base sm:text-lg ${selectedProject.id === project.id ? "text-primary" : ""}`}>{project.title}</h3>
              <div className="flex items-center">
                <div
                  className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full ${getStatusColor(project.status)} mr-2`}
                ></div>
                <span
                  className={`text-xs font-medium ${getStatusTextColor(project.status)}`}
                >
                  {t(`status.${project.status}`)}
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm line-clamp-2">{t(project.descriptionKey)}</p>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
