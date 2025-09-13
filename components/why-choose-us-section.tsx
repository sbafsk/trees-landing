import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sprout, Zap, Palette, Shield, Globe } from "lucide-react"

const features = [
  {
    icon: Sprout,
    title: "Growth Mindset",
    description: "Continuous innovation and improvement in every project, helping your business scale sustainably.",
  },
  {
    icon: Zap,
    title: "Rapid Delivery",
    description: "Agile development with clear timelines and regular updates, getting your product to market faster.",
  },
  {
    icon: Palette,
    title: "Design-First Approach",
    description: "Beautiful, user-friendly interfaces that users love, combining aesthetics with functionality.",
  },
  {
    icon: Shield,
    title: "Quality & Trust",
    description: "95%+ client satisfaction rate with high technical standards and reliable project delivery.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "From Latin America to international markets, we understand diverse business needs and cultures.",
  },
]

export function WhyChooseUsSection() {
  return (
    <section id="about" className="py-24 bg-card">
      <div className="container">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Why Choose Trees Software</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            We combine technical expertise with a deep understanding of business needs to deliver software that drives
            real results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 bg-background border-border hover:border-accent/50"
            >
              <CardHeader className="text-center">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 transition-colors">
                  <feature.icon className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-xl text-primary">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
