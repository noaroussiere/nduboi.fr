"use client"
import { useState, useEffect } from "react"
import TripHeader from "./components/TripHeader"
import Footer from "../components/Footer"
import TripSidebar from "./components/TripSidebar"
import TripDetails from "./components/TripDetails"
import { getTrips } from "@/lib/services/tripService"
import { Trip } from "./data/tripsData"
import { useLanguage } from "../contexts/LanguageContext"

export default function TripsPage() {
  const [trips, setTrips] = useState<Trip[]>([])
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null)
  const { t } = useLanguage()

  // Load trips from service
  useEffect(() => {
    getTrips().then((data) => {
      setTrips(data)
      if (data.length > 0) {
        setSelectedTrip(data[0])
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

  if (!selectedTrip) {
    return (
      <div className="bg-background min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="bg-background min-h-screen">
      <TripHeader />
      <main className="pt-24 pb-12 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/[0.03] rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/[0.03] rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-cyan-500/[0.03] rounded-full blur-[140px] pointer-events-none" />
        
        <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-10 text-center text-foreground tracking-tight">
            {t("projects.myTrips")}
          </h1>
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            <div className="lg:w-1/4">
              <TripSidebar
                projects={trips}
                selectedProject={selectedTrip}
                onSelectProject={setSelectedTrip}
              />
            </div>
            <div className="lg:w-3/4 w-full">
              <TripDetails trip={selectedTrip} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

