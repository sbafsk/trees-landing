const technologies = {
  frontend: [
    { name: "Next.js 15", logo: "/nextjs-logo.png" },
    { name: "React", logo: "/react-logo.png" },
    { name: "TypeScript", logo: "/typescript-logo.png" },
    { name: "TailwindCSS", logo: "/tailwind-logo.png" },
  ],
  mobile: [
    { name: "Flutter 3.35.3", logo: "/flutter-logo.png" },
    { name: "Dart", logo: "/dart-logo.jpg" },
  ],
  backend: [
    { name: "Phoenix/Elixir", logo: "/elixir-logo.jpg" },
    { name: "Node.js", logo: "/nodejs-logo.png" },
    { name: "Supabase", logo: "/supabase-logo.png" },
  ],
  deployment: [
    { name: "Vercel", logo: "/vercel-logo.png" },
    { name: "Cloud Hosting", logo: "/cloud-hosting-logo.jpg" },
  ],
}

export function TechStackSection() {
  return (
    <section className="py-24 bg-card">
      <div className="container">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Technology Stack</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            We use cutting-edge technologies to build fast, scalable, and maintainable applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {Object.entries(technologies).map(([category, techs]) => (
            <div key={category} className="space-y-4">
              <h3 className="text-lg font-semibold text-primary capitalize text-center">
                {category === "frontend"
                  ? "Frontend"
                  : category === "mobile"
                    ? "Mobile"
                    : category === "backend"
                      ? "Backend"
                      : "Deployment"}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {techs.map((tech, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center p-4 bg-background rounded-lg border border-border hover:border-accent/50 transition-colors group"
                  >
                    <img
                      src={tech.logo || "/placeholder.svg"}
                      alt={tech.name}
                      className="w-10 h-10 mb-2 group-hover:scale-110 transition-transform"
                    />
                    <span className="text-sm font-medium text-center text-muted-foreground group-hover:text-primary transition-colors">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
