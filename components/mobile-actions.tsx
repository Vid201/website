"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { Moon, Search, Sun } from "lucide-react"

export default function MobileActions({ onSearch }: { onSearch: () => void }) {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  return (
    <div className="flex gap-0.5 rounded-full border border-border/70 bg-background/70 p-1 backdrop-blur-md sm:hidden">
      <button
        aria-label="Search (Ctrl+K)"
        onClick={onSearch}
        className="rounded-full p-2 text-muted-foreground transition-colors duration-200 hover:text-foreground"
      >
        <Search size={15} />
      </button>
      <button
        aria-label="Toggle theme"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        className="rounded-full p-2 text-muted-foreground transition-colors duration-200 hover:text-foreground"
      >
        {mounted && resolvedTheme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
      </button>
    </div>
  )
}
