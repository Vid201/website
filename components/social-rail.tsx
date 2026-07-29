import { profile } from "@/lib/data"

export default function SocialRail() {
  return (
    <div className="flex items-center gap-3 whitespace-nowrap font-mono text-[11px] text-muted-foreground">
      {profile.socials.map((social) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors duration-200 hover:text-accent"
        >
          {social.name}
        </a>
      ))}
    </div>
  )
}
