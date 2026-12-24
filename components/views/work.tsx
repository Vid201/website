import Segments from "@/components/segments"
import { pastWork, skills, work, type WorkEntry } from "@/lib/data"

function WorkItem({ job }: { job: WorkEntry }) {
  return (
    <li className="py-4 first:pt-0">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[15px] md:text-base">
          <span className="font-medium">{job.title}</span>
          <span className="text-muted-foreground"> @ </span>
          {job.companyUrl ? (
            <a
              href={job.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
            >
              {job.company}
            </a>
          ) : (
            <span>{job.company}</span>
          )}
        </p>
        <span className="shrink-0 font-mono text-[11px] text-muted-foreground">{job.years}</span>
      </div>
      {job.location && (
        <p className="mt-0.5 text-[13px] text-muted-foreground">
          <Segments segments={job.location} />
        </p>
      )}
      <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">
        <Segments segments={job.description} />
      </p>
    </li>
  )
}

export default function WorkView() {
  return (
    <section className="flex min-h-full items-center justify-center px-6 py-6 sm:pb-24 sm:pt-28">
      <div className="w-full max-w-xl">
        <h2 className="font-mono text-xs uppercase tracking-[0.25em] text-accent">work</h2>

        <ul className="mt-6 divide-y divide-border/60">
          {work.map((job) => (
            <WorkItem key={job.company} job={job} />
          ))}
        </ul>

        <h2 className="mt-10 font-mono text-xs uppercase tracking-[0.25em] text-accent">past work</h2>

        <ul className="mt-6 divide-y divide-border/60">
          {pastWork.map((job) => (
            <WorkItem key={job.company} job={job} />
          ))}
        </ul>

        <div className="mt-10">
          <h3 className="font-mono text-xs tracking-[0.25em] text-muted-foreground">skills.md</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-border/70 bg-card/50 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
