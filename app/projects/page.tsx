"use client"
import { useState, useEffect } from "react"
import ProjectHeader from "./components/ProjectHeader"
import Footer from "../components/Footer"
import ProjectSidebar from "./components/ProjectSidebar"
import ProjectDetails from "./components/ProjectDetails"
import { getProjects } from "@/lib/services/projectService"
import { Project } from "./data/projectsData"
import { useLanguage } from "../contexts/LanguageContext"

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const { t } = useLanguage()

  useEffect(() => {
    getProjects().then((data) => {
      setProjects(data)
      const params = new URLSearchParams(window.location.search)
      const idParam = params.get("id")
      if (idParam) {
        const found = data.find((p) => p.id === parseInt(idParam, 10))
        if (found) {
          setSelectedProject(found)
          return
        }
      }
      if (data.length > 0) {
        setSelectedProject(data[0])
      }
    })
  }, [])

  // S'assurer que le scroll fonctionne
  useEffect(() => {
    const forceScrollEnabled = () => {
      document.body.style.overflow = "auto"
      document.body.style.paddingRight = "0px"
      document.body.style.height = "auto"
    }

    forceScrollEnabled()

    const interval = setInterval(() => {
      if (document.body.style.overflow === 'hidden') {
        forceScrollEnabled()
      }
    }, 100)

    return () => {
      clearInterval(interval)
      forceScrollEnabled()
    }
  }, [])

  if (!selectedProject) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <ProjectHeader />
      <main className="pt-24 pb-12 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/[0.03] rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/[0.03] rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-cyan-500/[0.03] rounded-full blur-[140px] pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-10 text-center text-foreground tracking-tight">
            {t("projects.myProjects")}
          </h1>
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            <div className="lg:w-1/4">
              <ProjectSidebar
                projects={projects}
                selectedProject={selectedProject}
                onSelectProject={setSelectedProject}
              />
            </div>
            <div className="lg:w-3/4">
              <ProjectDetails project={selectedProject} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

