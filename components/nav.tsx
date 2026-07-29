"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { Moon, Search, Sun } from "lucide-react"

export const VIEWS = ["about", "work", "projects", "writings", "education"] as const
export type View = (typeof VIEWS)[number]

interface NavProps {
  view: View
  onNavigate: (view: View) => void
  onSearch: () => void
}

export default function Nav({ view, onNavigate, onSearch }: NavProps) {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const toggleTheme = () => setTheme(resolvedTheme === "dark" ? "light" : "dark")
  const themeIcon = mounted && resolvedTheme === "dark" ? <Sun size={15} /> : <Moon size={15} />

  return (
    <>
      <nav aria-label="Sections" className="fixed top-5 left-1/2 z-20 -translate-x-1/2">
        <div className="flex items-center gap-0.5 rounded-full border border-border/70 bg-background/70 px-1.5 py-1.5 shadow-lg shadow-black/5 backdrop-blur-md dark:shadow-black/30">
          {VIEWS.map((v) => (
            <button
              key={v}
              onClick={() => onNavigate(v)}
              aria-current={view === v ? "page" : undefined}
              className={`relative rounded-full px-2 py-1.5 text-[13px] transition-colors duration-200 sm:px-3 sm:text-sm ${
                view === v ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {v}
              {view === v && (
                <span className="absolute inset-x-0 -bottom-0.5 mx-auto h-1 w-1 rounded-full bg-accent" />
              )}
            </button>
          ))}
          <span aria-hidden="true" className="mx-1 hidden h-4 w-px bg-border sm:block" />
          <button
            aria-label="Search (Ctrl+K)"
            onClick={onSearch}
            className="hidden rounded-full p-2 text-muted-foreground transition-colors duration-200 hover:text-foreground sm:block"
          >
            <Search size={15} />
          </button>
          <button
            aria-label="Toggle theme"
            onClick={toggleTheme}
            className="hidden rounded-full p-2 text-muted-foreground transition-colors duration-200 hover:text-foreground sm:block"
          >
            {themeIcon}
          </button>
        </div>
      </nav>
    </>
  )
}
