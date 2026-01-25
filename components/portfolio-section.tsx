import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import { loadPortfolioCopy, loadProjects } from "@/lib/projects"

const projects = loadProjects()
const copy = loadPortfolioCopy()

export function PortfolioSection() {
  return (
    <section id="portfolio" className="py-24 bg-background">
      <div className="container">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">{copy.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">{copy.subtitle}</p>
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
                  asChild={Boolean(project.liveUrl)}
                  variant="outline"
                  size="sm"
                  className="group-hover:bg-accent group-hover:text-accent-foreground transition-colors bg-transparent"
                >
                  {project.liveUrl ? (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer noopener">
                      {copy.ctaVisitSite}
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  ) : (
                    <span>
                      {copy.ctaViewDetails}
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </span>
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            {copy.ctaAllProjects}
          </Button>
        </div>
      </div>
    </section>
  )
}
