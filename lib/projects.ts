import fs from "fs"
import path from "path"
import yaml from "yaml"

export type Project = {
  id: string
  title: string
  category: string
  description: string
  image?: string
  status: string
  liveUrl?: string
  target?: string
  tech?: string[]
}

export function loadProjects(): Project[] {
  const filePath = path.join(process.cwd(), "data", "projects.yml")
  const file = fs.readFileSync(filePath, "utf8")
  const data = yaml.parse(file)
  const projects: Project[] = Array.isArray(data?.projects) ? data.projects : []
  return projects
}

export type PortfolioCopy = {
  section: {
    title: string
    subtitle: string
    ctaAllProjects: string
    ctaVisitSite: string
    ctaViewDetails: string
  }
}

export function loadPortfolioCopy(): PortfolioCopy["section"] {
  const filePath = path.join(process.cwd(), "data", "portfolio.yml")
  const file = fs.readFileSync(filePath, "utf8")
  const data = yaml.parse(file) as PortfolioCopy
  return data.section
}
