import Header from "./components/Header"
import Hero from "./components/Hero"
import Projects from "./components/Projects"
import Skills from "./components/Skills"
import Experience from "./components/Experience"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      {/* Background ambient glowing colors */}
      <div className="absolute top-[10%] left-0 w-[500px] h-[500px] bg-purple-500/[0.03] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-[35%] right-0 w-[600px] h-[600px] bg-cyan-500/[0.03] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-[60%] left-[-100px] w-[500px] h-[500px] bg-emerald-500/[0.03] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-[85%] right-[-100px] w-[500px] h-[500px] bg-amber-500/[0.03] rounded-full blur-[140px] pointer-events-none" />

      <Header />
      <Hero />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-32 pb-32 relative z-10">
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </div>
      <Footer />
    </main>
  )
}
