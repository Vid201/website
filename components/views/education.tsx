import { ArrowUpRight } from "lucide-react"
import { education } from "@/lib/data"

export default function EducationView() {
  return (
    <section className="flex min-h-full items-center justify-center px-6 py-6 sm:pb-24 sm:pt-28">
      <div className="w-full max-w-xl">
        <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-accent">education</h2>

        <ul className="mt-6 divide-y divide-border/60">
          {education.map((entry) => (
            <li key={entry.degree} className="py-4 first:pt-0">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-[15px] md:text-base">
                  <span className="font-medium">{entry.degree}</span>
                </p>
                <span className="shrink-0 font-mono text-[11px] text-muted-foreground">{entry.graduated}</span>
              </div>
              <p className="mt-1 text-[15px] text-muted-foreground">
                {entry.schoolUrl ? (
                  <a
                    href={entry.schoolUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
                  >
                    {entry.school}
                  </a>
                ) : (
                  entry.school
                )}
              </p>
              <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{entry.description}</p>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-[15px] text-muted-foreground">
          For published research work, visit my{" "}
          <a
            href="https://scholar.google.com/citations?user=dsqlvNYAAAAJ&hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
          >
            google scholar
            <ArrowUpRight size={11} />
          </a>
        </p>
      </div>
    </section>
  )
}
