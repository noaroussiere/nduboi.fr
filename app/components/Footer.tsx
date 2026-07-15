export default function Footer() {
  return (
    <footer className="relative bg-background/50 backdrop-blur-md text-muted-foreground py-12 border-t border-border/50">
      <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <p className="text-xl font-bold text-foreground tracking-tight">Noa ROUSSIÈRE</p>
            <p className="text-sm mt-1 font-medium">Epitech Student</p>
          </div>
          <div className="mt-4 md:mt-0 text-center">
            <p className="text-sm font-medium">&copy; {new Date().getFullYear()} Noa ROUSSIÈRE. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
