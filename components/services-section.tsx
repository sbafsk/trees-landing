import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Globe, Smartphone, Cloud, ShoppingCart, Settings } from "lucide-react"

const services = [
  {
    icon: Globe,
    title: "Custom Web Development",
    description: "Modern web applications with Next.js, React, and TypeScript for scalable, fast-loading websites.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Cross-platform mobile apps with Flutter for iOS and Android, delivering native performance.",
  },
  {
    icon: Cloud,
    title: "SaaS Platform Development",
    description: "Complete SaaS solutions with scalable backend architecture and subscription management.",
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    description: "Full e-commerce platforms with payment integration, inventory management, and order processing.",
  },
  {
    icon: Settings,
    title: "Business Management Tools",
    description: "Custom CRM systems, booking platforms, and project management tools tailored to your workflow.",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <svg
          className="absolute top-0 left-0 w-full h-full"
          viewBox="0 0 800 600"
          fill="currentColor"
          className="text-primary"
        >
          <g>
            <path d="M50,600 L50,500 L30,480 L10,460 L0,440 L10,440 L30,420 L50,400 L70,420 L90,440 L100,440 L90,460 L70,480 L50,500 Z" />
            <path d="M150,600 L150,480 L130,460 L110,440 L90,420 L110,420 L130,400 L150,380 L170,400 L190,420 L210,420 L190,440 L170,460 L150,480 Z" />
            <path d="M250,600 L250,520 L230,500 L210,480 L190,460 L210,460 L230,440 L250,420 L270,440 L290,460 L310,460 L290,480 L270,500 L250,520 Z" />
            <path d="M350,600 L350,490 L330,470 L310,450 L290,430 L310,430 L330,410 L350,390 L370,410 L390,430 L410,430 L390,450 L370,470 L350,490 Z" />
            <path d="M450,600 L450,510 L430,490 L410,470 L390,450 L410,450 L430,430 L450,410 L470,430 L490,450 L510,450 L490,470 L470,490 L450,510 Z" />
            <path d="M550,600 L550,480 L530,460 L510,440 L490,420 L510,420 L530,400 L550,380 L570,400 L590,420 L610,420 L590,440 L570,460 L550,480 Z" />
            <path d="M650,600 L650,500 L630,480 L610,460 L590,440 L610,440 L630,420 L650,400 L670,420 L690,440 L710,440 L690,460 L670,480 L650,500 Z" />
            <path d="M750,600 L750,520 L730,500 L710,480 L690,460 L710,460 L730,440 L750,420 L770,440 L790,460 L800,460 L790,480 L770,500 L750,520 Z" />
          </g>
        </svg>
      </div>

      <div className="container relative z-10">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            We specialize in building modern, scalable software solutions that help businesses grow and succeed in the
            digital world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-border hover:border-accent/50 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-16 h-16 opacity-5">
                <svg viewBox="0 0 64 64" fill="currentColor" className="text-accent w-full h-full">
                  <path d="M32,64 L32,48 L28,44 L24,40 L20,36 L24,36 L28,32 L32,28 L36,32 L40,36 L44,36 L40,40 L36,44 L32,48 Z" />
                </svg>
              </div>

              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <service.icon className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-xl text-primary">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
