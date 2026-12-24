"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import FlowField from "@/components/flow-field"
import Nav, { VIEWS, type View } from "@/components/nav"
import CommandMenu from "@/components/command-menu"
import MobileActions from "@/components/mobile-actions"
import SocialRail from "@/components/social-rail"
import AboutView from "@/components/views/about"
import WorkView from "@/components/views/work"
import ProjectsView from "@/components/views/projects"
import WritingsView from "@/components/views/writings"
import EducationView from "@/components/views/education"

export default function Site() {
  const [view, setView] = useState<View>("about")
  const [displayed, setDisplayed] = useState<View>("about")
  const [leaving, setLeaving] = useState(false)
  const [commandOpen, setCommandOpen] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.slice(1)
      if ((VIEWS as readonly string[]).includes(hash)) {
        setView(hash as View)
      }
    }
    syncFromHash()
    window.addEventListener("hashchange", syncFromHash)
    return () => window.removeEventListener("hashchange", syncFromHash)
  }, [])

  useEffect(() => {
    if (displayed === view) return
    setLeaving(true)
    const timeout = setTimeout(() => {
      setDisplayed(view)
      setLeaving(false)
      scrollRef.current?.scrollTo({ top: 0 })
    }, 150)
    return () => clearTimeout(timeout)
  }, [view, displayed])

  const navigate = useCallback((next: View) => {
    setView(next)
    window.history.replaceState(null, "", next === "about" ? "/" : `#${next}`)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || commandOpen) return
      if (e.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return
      const index = VIEWS.indexOf(view)
      if (e.key >= "1" && e.key <= String(VIEWS.length)) {
        navigate(VIEWS[Number(e.key) - 1])
      } else if (e.key === "ArrowRight") {
        navigate(VIEWS[(index + 1) % VIEWS.length])
      } else if (e.key === "ArrowLeft") {
        navigate(VIEWS[(index + VIEWS.length - 1) % VIEWS.length])
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [view, navigate, commandOpen])

  return (
    <main className="fixed inset-0 overflow-hidden">
      <FlowField />
      <div
        ref={scrollRef}
        className="no-scrollbar absolute inset-x-0 top-[4.75rem] bottom-28 overflow-y-auto sm:top-0 sm:bottom-0"
      >
        {VIEWS.map((v) => (
          <div key={v} className={`h-full ${v === displayed ? (leaving ? "view-out" : "view-in") : "hidden"}`}>
            {v === "about" && <AboutView />}
            {v === "work" && <WorkView />}
            {v === "projects" && <ProjectsView />}
            {v === "writings" && <WritingsView />}
            {v === "education" && <EducationView />}
          </div>
        ))}
      </div>
      <div className="fixed bottom-4 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 whitespace-nowrap sm:bottom-5">
        <MobileActions onSearch={() => setCommandOpen(true)} />
        {displayed !== "about" && <SocialRail />}
        <span className="font-mono text-[10px] text-muted-foreground sm:hidden">
          © 2027 · no cookies · just a page
        </span>
      </div>
      <Nav view={view} onNavigate={navigate} onSearch={() => setCommandOpen(true)} />
      <div className="fixed bottom-5 right-6 z-10 hidden font-mono text-xs text-muted-foreground sm:block">
        © 2027 · no cookies · just a page
      </div>
      <CommandMenu open={commandOpen} onOpenChange={setCommandOpen} onNavigate={navigate} />
    </main>
  )
}
