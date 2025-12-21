interface ProjectsProps {
  data: {
    projects: Array<{
      title: string
      about: string
      url: string
    }>
  }
}

export default function Projects({ data }: ProjectsProps) {
  return (
    <section className="container mx-auto px-4 py-12" id="projects">
      <div className="max-w-5xl mx-auto">
        <div className="font-mono text-accent mb-6 flex flex-col items-center">
          <pre className="text-xs md:text-sm">╔═════════════════════════════════════════════╗</pre>
          <pre className="text-xs md:text-sm font-bold">║ PROJECTS ║</pre>
          <pre className="text-xs md:text-sm">╚═════════════════════════════════════════════╝</pre>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.projects?.map((project, index) => (
            <div
              key={index}
              className="border-2 border-border bg-card hover:border-accent transition-all duration-300 group flex flex-col h-full"
            >
              <div className="font-mono p-4 md:p-6 flex flex-col h-full overflow-hidden">
                <div className="text-accent text-xs md:text-sm mb-2 overflow-hidden whitespace-nowrap" style={{ display: 'flex', alignItems: 'center', lineHeight: '1' }}>
                  <span>╔</span>
                  <span className="flex-1 overflow-hidden" style={{ minWidth: 0, height: '1em', position: 'relative' }}>
                    <span style={{ 
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      overflow: 'hidden',
                      whiteSpace: 'nowrap',
                      lineHeight: '1em'
                    }}>
                      {'═'.repeat(200)}
                    </span>
                  </span>
                  <span className="flex-shrink-0">╗</span>
                </div>
                <div className="flex-1 flex flex-col">
                  <h3 className="text-foreground font-bold text-sm md:text-base mb-2 pl-2">║ {project.title}</h3>
                  <p className="text-muted-foreground text-xs leading-relaxed mb-3 pl-2 flex-1">║ {project.about}</p>
                </div>
                <div className="text-accent text-xs md:text-sm mb-2 mt-auto overflow-hidden whitespace-nowrap" style={{ display: 'flex', alignItems: 'center', lineHeight: '1' }}>
                  <span>╚</span>
                  <span className="flex-1 overflow-hidden" style={{ minWidth: 0, height: '1em', position: 'relative' }}>
                    <span style={{ 
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      overflow: 'hidden',
                      whiteSpace: 'nowrap',
                      lineHeight: '1em'
                    }}>
                      {'═'.repeat(200)}
                    </span>
                  </span>
                  <span className="flex-shrink-0">╝</span>
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-mono text-xs text-accent hover:text-foreground transition-colors border border-border px-3 py-1 mt-2 hover:bg-accent/10 w-fit"
                >
                  [view project →]
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
