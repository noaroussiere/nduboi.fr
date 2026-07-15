"use client"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  FaMap,
  FaExternalLinkAlt,
  FaCode,
  FaLightbulb,
  FaMountain,
  FaTools,
  FaSearchPlus,
  FaPlay,
} from "react-icons/fa"

import {
  SiGooglemaps,
} from "react-icons/si"

import {
  CiCalendarDate,
} from "react-icons/ci"

import {
  IoLocationSharp,
} from "react-icons/io5"
import type { Trip } from "../data/tripsData"
import Image from "next/image"
import { useLanguage } from "../../contexts/LanguageContext"
import MediaModal from "./MediaModal"

interface TripDetailsProps {
  trip: Trip
}

export default function TripDetails({ trip }: TripDetailsProps) {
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

  const openModal = (index: number) => {
    setSelectedMediaIndex(index)
    setModalOpen(true)
  }

  return (
    <>
      <motion.div
        key={trip.id}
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
                {trip.title}
              </h1>
              <div className="flex items-center space-x-3">
              </div>
            </div>
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
              {trip.mapUrl && (
                <motion.a
                  href={trip.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-5 py-2.5 bg-primary text-primary-foreground rounded-xl shadow-lg shadow-primary/30 transition-all group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <SiGooglemaps className="mr-2 group-hover:scale-110 transition-transform" />
                  <span className="font-semibold">Google Maps</span>
                </motion.a>
              )}
            </div>
          </div>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mb-6">
            {trip.labels.map((tech, index) => (
              <span
                key={index}
                className="bg-primary/10 text-primary border border-primary/20 px-3 py-1.5 rounded-xl text-xs font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            {t(trip.descriptionKey)}
          </p>
          
          {/* Trip Information */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {trip.location && (
              <div className="flex items-center bg-background/50 px-4 py-2 rounded-xl border border-border/40 w-fit">
                <IoLocationSharp className="text-primary text-lg mr-2" />
                <span className="text-foreground font-medium">{trip.location}</span>
              </div>
            )}
            {(trip.dateStart || trip.dateEnd) && (
              <div className="flex items-center bg-background/50 px-4 py-2 rounded-xl border border-border/40 w-fit">
                <CiCalendarDate className="text-blue-500 text-xl mr-2" />
                <span className="text-foreground font-medium">
                  {trip.dateStart && trip.dateEnd 
                    ? `${trip.dateStart} - ${trip.dateEnd}`
                    : trip.dateStart || trip.dateEnd
                  }
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Media with horizontal scroll and zoom functionality */}
        <div className="p-6 sm:p-8 lg:p-10 border-b border-border/40">
          <h2 className="text-xl sm:text-2xl font-bold mb-6 text-foreground">
            {t("trip.overview")}
          </h2>
          <div className="overflow-x-auto pb-4 custom-scrollbar">
            <div className="flex space-x-4 min-w-max">
              {trip.media.map((mediaItem, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="relative w-64 sm:w-80 lg:w-96 aspect-video rounded-2xl overflow-hidden shadow-lg border border-white/10 flex-shrink-0 group cursor-pointer"
                  onClick={() => openModal(index)}
                >
                  <Image
                    src={mediaItem.type === "video" ? mediaItem.thumbnail || mediaItem.src : mediaItem.src}
                    alt={mediaItem.alt || `${trip.title} ${mediaItem.type} ${index + 1}`}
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
                  {/* Video indicator */}
                  {mediaItem.type === "video" && (
                    <div className="absolute top-3 right-3 bg-background/80 backdrop-blur-md border border-border/50 text-foreground px-2 py-1 rounded-lg text-xs font-bold tracking-wider">
                      VIDEO
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Media Modal */}
      <MediaModal
        media={trip.media}
        currentIndex={selectedMediaIndex}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        projectTitle={trip.title}
      />
    </>
  )
}
