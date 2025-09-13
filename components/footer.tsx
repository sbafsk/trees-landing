import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-full h-32 opacity-20">
        <svg
          className="absolute bottom-0 w-full h-full"
          viewBox="0 0 1200 128"
          fill="currentColor"
          className="text-accent"
        >
          <path d="M0,128 L0,96 L20,80 L40,64 L60,48 L80,32 L100,48 L120,64 L140,80 L160,96 L180,80 L200,64 L220,48 L240,32 L260,16 L280,32 L300,48 L320,64 L340,80 L360,96 L380,80 L400,64 L420,48 L440,32 L460,48 L480,64 L500,80 L520,96 L540,80 L560,64 L580,48 L600,32 L620,16 L640,32 L660,48 L680,64 L700,80 L720,96 L740,80 L760,64 L780,48 L800,32 L820,48 L840,64 L860,80 L880,96 L900,80 L920,64 L940,48 L960,32 L980,16 L1000,32 L1020,48 L1040,64 L1060,80 L1080,96 L1100,80 L1120,64 L1140,80 L1160,96 L1180,112 L1200,128 Z" />
        </svg>
      </div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Image src="/trees-logo.png" alt="Trees Software" width={32} height={32} className="rounded-lg" />
              <span className="text-lg font-bold">Trees Software</span>
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed">
              Transforming ideas into powerful software solutions from Uruguay to the world.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Web Development
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Mobile Apps
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  SaaS Platforms
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  E-commerce
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Process
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  GitHub
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-sm text-primary-foreground/60">
            © 2024 Trees Software. All rights reserved. Made with ❤️ in Uruguay.
          </p>
        </div>
      </div>
    </footer>
  )
}
