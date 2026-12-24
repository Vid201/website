import { ArrowUpRight } from "lucide-react"
import { pastProjects, projects, type Project } from "@/lib/data"

function ProjectCard({ project }: { project: Project }) {
  return (
    <div
      className="group relative rounded-xl border border-border/70 bg-card/60 p-4 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-card"
    >
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-start justify-between gap-2"
      >
        <h3 className="text-sm font-medium transition-colors duration-200 group-hover:text-accent md:text-base">
          {project.title}
        </h3>
        <ArrowUpRight
          size={14}
          className="shrink-0 text-muted-foreground transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
        />
      </a>
      <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground md:text-sm">{project.about}</p>
      {project.paperUrl && (
        <a
          href={project.paperUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-0.5 text-[13px] text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
        >
          paper
          <ArrowUpRight size={11} />
        </a>
      )}
    </div>
  )
}

export default function ProjectsView() {
  return (
    <section className="flex min-h-full items-center justify-center px-6 py-6 sm:pb-24 sm:pt-28">
      <div className="w-full max-w-2xl">
        <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-accent">projects</h2>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <h2 className="mt-10 font-mono text-xs uppercase tracking-[0.25em] text-accent">past projects</h2>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {pastProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
