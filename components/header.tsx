import { Button } from "@/components/ui/button"
import Image from "next/image"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center space-x-2">
          <Image src="/trees-logo.png" alt="Trees Software" width={40} height={40} className="rounded-lg" />
          <span className="text-xl font-bold text-primary">Trees Software</span>
        </div>

        <nav className="hidden md:flex items-center space-x-6">
          <a href="#services" className="text-sm font-medium hover:text-accent transition-colors">
            Services
          </a>
          <a href="#about" className="text-sm font-medium hover:text-accent transition-colors">
            About
          </a>
          <a href="#portfolio" className="text-sm font-medium hover:text-accent transition-colors">
            Portfolio
          </a>
          <a href="#contact" className="text-sm font-medium hover:text-accent transition-colors">
            Contact
          </a>
        </nav>

        <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Start Your Project</Button>
      </div>
    </header>
  )
}
