import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import Segments from "@/components/segments"
import { profile } from "@/lib/data"

export default function AboutView() {
  return (
    <section className="flex min-h-full flex-col items-center justify-center px-6 py-6 text-center sm:pb-24 sm:pt-28">
      <Image
        src={profile.image}
        alt={profile.name}
        width={112}
        height={112}
        priority
        className="h-24 w-24 rounded-full object-cover ring-1 ring-border shadow-[0_0_80px_-20px_var(--accent)] md:h-28 md:w-28"
      />
      <h1 className="mt-6 text-3xl font-semibold tracking-tight md:text-4xl">{profile.name}</h1>
      <p className="mt-2 font-mono text-xs text-accent md:text-sm">{profile.occupation}</p>

      <div className="mt-5 space-y-1.5 text-[15px] leading-relaxed text-muted-foreground md:text-base">
        {profile.bioRows.map((row, i) => (
          <p key={i}>
            <Segments segments={row} />
          </p>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[15px]">
        {profile.socials.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group text-muted-foreground transition-colors duration-200 hover:text-foreground"
          >
            {social.name}
            <ArrowUpRight
              size={11}
              className="ml-0.5 inline-block text-accent transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        ))}
      </div>

      <p className="mt-10 font-mono text-xs text-muted-foreground/70">{profile.location}</p>
    </section>
  )
}
