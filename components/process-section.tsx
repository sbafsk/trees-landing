import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, Palette, Code, Rocket } from "lucide-react"

const processSteps = [
  {
    icon: Search,
    title: "Discovery & Planning",
    description:
      "We start by understanding your business needs, target audience, and project goals to create a comprehensive development strategy.",
    step: "01",
  },
  {
    icon: Palette,
    title: "Design & Prototyping",
    description:
      "Creating user-centered designs and interactive prototypes to visualize the final product before development begins.",
    step: "02",
  },
  {
    icon: Code,
    title: "Development & Testing",
    description:
      "Building your application with modern technologies, following best practices, and conducting thorough testing throughout.",
    step: "03",
  },
  {
    icon: Rocket,
    title: "Launch & Support",
    description:
      "Deploying your application to production and providing ongoing maintenance, updates, and technical support.",
    step: "04",
  },
]

export function ProcessSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Our Process</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            A proven methodology that ensures your project is delivered on time, within budget, and exceeds
            expectations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step, index) => (
            <Card
              key={index}
              className="relative group hover:shadow-lg transition-all duration-300 border-border hover:border-accent/50"
            >
              <CardHeader className="text-center">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-sm font-bold">
                  {step.step}
                </div>
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 mt-4 group-hover:bg-accent/20 transition-colors">
                  <step.icon className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-lg text-primary">{step.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-muted-foreground leading-relaxed">{step.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
