import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"

const projects = [
  {
    title: "Maicemita Alfajores",
    category: "E-commerce Platform",
    description:
      "Complete e-commerce solution for artisanal alfajores with online ordering, payment processing, and inventory management.",
    image: "/alfajores-ecommerce-website.jpg",
    status: "Live Production",
  },
  {
    title: "BarberPro Management",
    category: "Business Tools",
    description:
      "Comprehensive barber shop management system with appointment booking, client management, and payment tracking.",
    image: "/barber-shop-management-dashboard.jpg",
    status: "In Development",
  },
  {
    title: "Portfolio Showcase",
    category: "Professional Websites",
    description: "Modern portfolio websites for creative professionals with dynamic galleries and contact management.",
    image: "/creative-portfolio-website.png",
    status: "Multiple Deployments",
  },
  {
    title: "ReservaFácil",
    category: "Booking System",
    description:
      "Multi-business reservation platform for restaurants, salons, and service providers with real-time availability.",
    image: "/booking-reservation-system.jpg",
    status: "Beta Testing",
  },
]

export function PortfolioSection() {
  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="container">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Our Portfolio</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Real projects delivering real results for businesses across Latin America and beyond.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-border hover:border-accent/50 overflow-hidden"
            >
              <div className="aspect-video bg-muted overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-accent bg-accent/10 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                  <span className="text-xs text-muted-foreground">{project.status}</span>
                </div>
                <CardTitle className="text-xl text-primary">{project.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground leading-relaxed mb-4">
                  {project.description}
                </CardDescription>
                <Button
                  variant="outline"
                  size="sm"
                  className="group-hover:bg-accent group-hover:text-accent-foreground transition-colors bg-transparent"
                >
                  View Details
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            View All Projects
          </Button>
        </div>
      </div>
    </section>
  )
}
