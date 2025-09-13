import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-primary-foreground overflow-hidden">
      {/* Pine forest photo background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/pine-forest-bg.jpg')",
        }}
      />

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-primary/70" />

      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/50 via-transparent to-primary/30" />

      {/* Floating tree particles */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-4 h-4 bg-accent rounded-full animate-pulse" />
        <div className="absolute top-40 right-20 w-3 h-3 bg-accent/70 rounded-full animate-pulse delay-1000" />
        <div className="absolute top-60 left-1/3 w-2 h-2 bg-accent/50 rounded-full animate-pulse delay-2000" />
        <div className="absolute top-80 right-1/3 w-3 h-3 bg-accent/60 rounded-full animate-pulse delay-3000" />
      </div>

      {/* Ground mist effect */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/40 via-black/20 to-transparent" />

      <div className="container relative z-10 text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance leading-tight">
            Transform Your Ideas Into <span className="text-accent">Powerful Software</span> Solutions
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto text-pretty">
            From Uruguay to the World - Modern Web & Mobile Apps That Drive Business Growth
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6">
            Start Your Project
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8 py-6 bg-transparent"
          >
            <Play className="mr-2 h-5 w-5" />
            View Portfolio
          </Button>
        </div>

        <div className="pt-8 text-sm text-primary-foreground/70">
          <p>Trusted by 50+ businesses across Latin America and beyond</p>
        </div>
      </div>
    </section>
  )
}
