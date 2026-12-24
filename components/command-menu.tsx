"use client"

import { useEffect } from "react"
import { useTheme } from "next-themes"
import { Command } from "cmdk"
import { ArrowUpRight, Mail, Moon, Sun } from "lucide-react"
import { VIEWS, type View } from "@/components/nav"
import { pastProjects, profile, projects } from "@/lib/data"

interface CommandMenuProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onNavigate: (view: View) => void
}

const itemClass =
  "flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors aria-selected:bg-accent/10 aria-selected:text-foreground"

const groupClass =
  "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.2em] [&_[cmdk-group-heading]]:text-muted-foreground/70"

export default function CommandMenu({ open, onOpenChange, onNavigate }: CommandMenuProps) {
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        onOpenChange(!open)
      } else if (e.key === "Escape" && open) {
        onOpenChange(false)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, onOpenChange])

  if (!open) return null

  const close = () => onOpenChange(false)
  const openExternal = (url: string) => {
    window.open(url, url.startsWith("mailto:") ? "_self" : "_blank", "noopener,noreferrer")
    close()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[18vh]">
      <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" onClick={close} />
      <Command
        label="Search views, projects and links"
        className="relative w-full max-w-md overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-2xl"
      >
        <Command.Input
          autoFocus
          placeholder="jump to..."
          className="w-full border-b border-border bg-transparent px-4 py-3 text-sm outline-none placeholder:text-muted-foreground"
        />
        <Command.List className="max-h-72 overflow-y-auto p-2">
          <Command.Empty className="px-3 py-6 text-center text-sm text-muted-foreground">
            no results
          </Command.Empty>

          <Command.Group heading="views" className={groupClass}>
            {VIEWS.map((v) => (
              <Command.Item
                key={v}
                keywords={["go", "view", "section", v]}
                onSelect={() => {
                  onNavigate(v)
                  close()
                }}
                className={itemClass}
              >
                <span>{v}</span>
                <span className="font-mono text-[10px] text-muted-foreground/60">view</span>
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="projects" className={groupClass}>
            {[...projects, ...pastProjects].map((project) => (
              <Command.Item
                key={project.title}
                keywords={["project", project.title]}
                onSelect={() => openExternal(project.url)}
                className={itemClass}
              >
                <span>{project.title}</span>
                <ArrowUpRight size={13} className="text-accent" />
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="links" className={groupClass}>
            {[{ name: "lutra labs", url: "https://lutralabs.io" }, ...profile.socials].map((social) => (
              <Command.Item
                key={social.name}
                value={social.name === "email" ? `email ${profile.email}` : social.name}
                keywords={["link", "social", social.name]}
                onSelect={() => openExternal(social.url)}
                className={itemClass}
              >
                <span>{social.name}</span>
                {social.url.startsWith("mailto:") ? (
                  <Mail size={13} className="text-accent" />
                ) : (
                  <ArrowUpRight size={13} className="text-accent" />
                )}
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group heading="actions" className={groupClass}>
            <Command.Item
              keywords={["theme", "dark", "light", "toggle", "mode"]}
              onSelect={() => {
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
                close()
              }}
              className={itemClass}
            >
              <span>toggle theme</span>
              {resolvedTheme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
            </Command.Item>
          </Command.Group>
        </Command.List>
      </Command>
    </div>
  )
}
