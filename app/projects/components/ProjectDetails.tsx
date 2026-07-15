"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  FaGithub,
  FaExternalLinkAlt,
  FaCode,
  FaLightbulb,
  FaMountain,
  FaTools,
  FaSearchPlus,
  FaPlay,
} from "react-icons/fa"
import type { Project } from "../data/projectsData"
import Image from "next/image"
import { useLanguage } from "../../contexts/LanguageContext"
import LiveStatusIndicator from "./LiveStatusIndicator"
import MediaModal from "./MediaModal"
import { getTechColor } from "@/lib/utils"

interface ProjectDetailsProps {
  project: Project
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

export default function ProjectDetails({ project }: ProjectDetailsProps) {
  const { t } = useLanguage()
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedMediaIndex, setSelectedMediaIndex] = useState(0)

  // S'assurer que le scroll n'est pas bloqué au chargement
  useEffect(() => {
    const forceScrollEnabled = () => {
      document.body.style.overflow = "auto"
      document.body.style.paddingRight = "0px"
      document.body.style.height = "auto"
    }

    // Forcer immédiatement
    forceScrollEnabled()

    // Observer pour détecter les changements de style sur le body
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'style') {
          const bodyStyle = document.body.style
          if (bodyStyle.overflow === 'hidden') {
            forceScrollEnabled()
          }
        }
      })
    })

    // Observer le body pour les changements de style
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['style']
    })

    // Nettoyer l'observer au démontage
    return () => {
      observer.disconnect()
      forceScrollEnabled()
    }
  }, [])

  // Determine if we have improvements to show
  const hasImprovements =
    project.status === "toImprove" && project.improvementsKey && project.improvementsKey.length > 0

  // Dynamic grid classes based on whether we have improvements
  const gridClasses = hasImprovements
    ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
    : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"

  const openModal = (index: number) => {
    setSelectedMediaIndex(index)
    setModalOpen(true)
  }

  return (
    <>
      <motion.div
        key={project.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="blue-glass rounded-3xl overflow-hidden border border-border/50"
      >
        {/* Header */}
        <div className="p-6 sm:p-8 lg:p-10 border-b border-border/40">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center mb-4 sm:mb-0">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2 sm:mb-0 sm:mr-4">
                {project.title}
              </h1>
              <div className="flex items-center space-x-3">
                <div className="flex items-center bg-background/50 px-3 py-1.5 rounded-full border border-border/40">
                  <div className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full ${getStatusColor(project.status)} mr-2 shadow-[0_0_8px_currentColor] opacity-80`}></div>
                  <span className={`text-xs font-semibold ${getStatusTextColor(project.status)}`}>
                    {t(`status.${project.status}`)}
                  </span>
                </div>
                {/* Live Status Indicator for all projects with liveUrl */}
                {project.liveUrl && <LiveStatusIndicator url={project.liveUrl} />}
              </div>
            </div>
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center px-5 py-2.5 bg-background border border-border hover:border-primary/50 text-foreground rounded-xl transition-all shadow-sm group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaGithub className="mr-2 group-hover:text-primary transition-colors" />
                <span className="font-semibold">GitHub</span>
              </motion.a>
              {project.liveUrl && (
                <motion.a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-5 py-2.5 bg-primary text-primary-foreground rounded-xl shadow-lg shadow-primary/30 transition-all group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaExternalLinkAlt className="mr-2 group-hover:rotate-12 transition-transform" />
                  <span className="font-semibold">{t("projects.viewSite")}</span>
                </motion.a>
              )}
            </div>
          </div>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech, index) => (
              <span
                key={index}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${getTechColor(tech)}`}
              >
                {tech}
              </span>
            ))}
          </div>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">{t(project.longDescriptionKey)}</p>
        </div>

        {/* Media with horizontal scroll and zoom functionality */}
        <div className="p-6 sm:p-8 lg:p-10 border-b border-border/40">
          <h2 className="text-xl sm:text-2xl font-bold mb-6 text-foreground">
            {t("projects.overview")}
          </h2>
          <div className="overflow-x-auto pb-4 custom-scrollbar">
            <div className="flex space-x-4 min-w-max">
              {project.media.map((mediaItem, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="relative w-64 sm:w-80 lg:w-96 aspect-video rounded-2xl overflow-hidden shadow-lg border border-white/10 flex-shrink-0 group cursor-pointer"
                  onClick={() => openModal(index)}
                >
                  <Image
                    src={mediaItem.type === "video" ? mediaItem.thumbnail || mediaItem.src : mediaItem.src ? mediaItem.src : ""}
                    alt={mediaItem.alt || `${project.title} ${mediaItem.type} ${index + 1}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Media overlay */}
                  <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-background/80 backdrop-blur-sm rounded-full p-4 border border-border/50">
                      {mediaItem.type === "video" ? (
                        <FaPlay className="text-foreground pl-1" size={20} />
                      ) : (
                        <FaSearchPlus className="text-foreground" size={20} />
                      )}
                    </div>
                  </div>
                  {/* Video/GIF indicator */}
                  {mediaItem.type === "video" && (
                    <div className="absolute top-3 right-3 bg-background/80 backdrop-blur-md border border-border/50 text-foreground px-2 py-1 rounded-lg text-xs font-bold tracking-wider">
                      VIDEO
                    </div>
                  )}
                  {mediaItem.type === "gif" && (
                    <div className="absolute top-3 right-3 bg-background/80 backdrop-blur-md border border-border/50 text-foreground px-2 py-1 rounded-lg text-xs font-bold tracking-wider">
                      GIF
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Features, Challenges, Learnings, Improvements - Dynamic grid */}
        <div className={`p-6 sm:p-8 lg:p-10 ${gridClasses}`}>
          {/* Features */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-4 text-foreground flex items-center">
              <div className="p-2 bg-yellow-500/10 rounded-lg mr-3">
                <FaCode className="text-yellow-500 text-base" />
              </div>
              {t("projects.features")}
            </h3>
            <ul className="space-y-3">
              {project.featuresKey?.map((featureKey, index) => (
                <li key={index} className="text-sm sm:text-base text-muted-foreground flex items-start">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-2.5 mr-3 flex-shrink-0"></span>
                  {t(featureKey)}
                </li>
              ))}
            </ul>
          </div>

          {/* Challenges */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-4 text-foreground flex items-center">
              <div className="p-2 bg-red-500/10 rounded-lg mr-3">
                <FaMountain className="text-red-500 text-base" />
              </div>
              {t("projects.challenges")}
            </h3>
            <ul className="space-y-3">
              {project.challengesKey?.map((challengeKey, index) => (
                <li key={index} className="text-sm sm:text-base text-muted-foreground flex items-start">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2.5 mr-3 flex-shrink-0"></span>
                  {t(challengeKey)}
                </li>
              ))}
            </ul>
          </div>

          {/* Learnings */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold mb-4 text-foreground flex items-center">
              <div className="p-2 bg-blue-500/10 rounded-lg mr-3">
                <FaLightbulb className="text-blue-500 text-base" />
              </div>
              {t("projects.learnings")}
            </h3>
            <ul className="space-y-3">
              {project.learningsKey?.map((learningKey, index) => (
                <li key={index} className="text-sm sm:text-base text-muted-foreground flex items-start">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2.5 mr-3 flex-shrink-0"></span>
                  {t(learningKey)}
                </li>
              ))}
            </ul>
          </div>

          {/* Improvements - Only rendered if they exist */}
          {hasImprovements && (
            <div>
              <h3 className="text-lg sm:text-xl font-bold mb-4 text-foreground flex items-center">
                <div className="p-2 bg-orange-500/10 rounded-lg mr-3">
                  <FaTools className="text-orange-500 text-base" />
                </div>
                {t("projects.toImprove")}
              </h3>
              <ul className="space-y-3">
                {project.improvementsKey!.map((improvementKey, index) => (
                  <li key={index} className="text-sm sm:text-base text-muted-foreground flex items-start">
                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2.5 mr-3 flex-shrink-0"></span>
                    {t(improvementKey)}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </motion.div>

      {/* Media Modal */}
      <MediaModal
        media={project.media}
        currentIndex={selectedMediaIndex}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        projectTitle={project.title}
      />
    </>
  )
}
