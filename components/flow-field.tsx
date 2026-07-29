"use client"

import { useEffect, useRef } from "react"

interface Palette {
  bgSolid: string
  bgFade: string
  strokes: [string, string, string]
}

const PALETTES: Record<"dark" | "light", Palette> = {
  dark: {
    bgSolid: "#171512",
    bgFade: "rgba(23, 21, 18, 0.08)",
    strokes: ["rgba(232, 169, 78, 0.17)", "rgba(163, 156, 142, 0.10)", "rgba(240, 190, 110, 0.4)"],
  },
  light: {
    bgSolid: "#f6f3ec",
    bgFade: "rgba(246, 243, 236, 0.1)",
    strokes: ["rgba(180, 83, 9, 0.15)", "rgba(111, 106, 94, 0.1)", "rgba(160, 70, 5, 0.32)"],
  },
}

interface Particle {
  x: number
  y: number
  px: number
  py: number
  vx: number
  vy: number
  life: number
  group: 0 | 1 | 2
}

const ACCEL = 0.055
const DAMPING = 0.94
const MAX_SPEED2 = 2.6
const POINTER_RADIUS = 140
const POINTER_PUSH = 0.55
const RESPAWN_MARGIN = 60

function flowAngle(x: number, y: number, t: number): number {
  return (
    Math.sin(x * 0.0021 + t * 0.00032) * 1.6 +
    Math.cos(y * 0.0017 - t * 0.00027) * 1.2 +
    Math.sin((x * 0.7 + y) * 0.0011 + t * 0.00019) * 1.4
  )
}

function pickGroup(): 0 | 1 | 2 {
  const r = Math.random()
  if (r < 0.55) return 0
  if (r < 0.85) return 1
  return 2
}

export default function FlowField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let palette: Palette = document.documentElement.classList.contains("dark")
      ? PALETTES.dark
      : PALETTES.light

    let raf = 0
    let width = 0
    let height = 0
    let particles: Particle[] = []
    const pointer = { x: -1e4, y: -1e4 }

    const spawn = (): Particle => {
      const x = Math.random() * width
      const y = Math.random() * height
      return { x, y, px: x, py: y, vx: 0, vy: 0, life: 100 + Math.random() * 240, group: pickGroup() }
    }

    const fillBackground = () => {
      ctx.fillStyle = palette.bgSolid
      ctx.fillRect(0, 0, width, height)
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.max(220, Math.min(650, Math.floor((width * height) / 2600)))
      particles = Array.from({ length: count }, spawn)
      fillBackground()
    }

    const applyTheme = () => {
      palette = document.documentElement.classList.contains("dark") ? PALETTES.dark : PALETTES.light
      fillBackground()
      if (reducedMotion) renderStatic()
    }

    const step = (t: number) => {
      ctx.fillStyle = palette.bgFade
      ctx.fillRect(0, 0, width, height)

      for (let g = 0 as 0 | 1 | 2; g < 3; g++) {
        ctx.beginPath()
        for (const p of particles) {
          if (p.group !== g) continue

          const angle = flowAngle(p.x, p.y, t)
          p.vx += Math.cos(angle) * ACCEL
          p.vy += Math.sin(angle) * ACCEL

          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const d2 = dx * dx + dy * dy
          if (d2 < POINTER_RADIUS * POINTER_RADIUS && d2 > 0.01) {
            const d = Math.sqrt(d2)
            const force = (1 - d / POINTER_RADIUS) * POINTER_PUSH
            p.vx += (dx / d) * force
            p.vy += (dy / d) * force
          }

          p.vx *= DAMPING
          p.vy *= DAMPING
          const speed2 = p.vx * p.vx + p.vy * p.vy
          if (speed2 > MAX_SPEED2) {
            const scale = Math.sqrt(MAX_SPEED2 / speed2)
            p.vx *= scale
            p.vy *= scale
          }

          p.px = p.x
          p.py = p.y
          p.x += p.vx
          p.y += p.vy
          p.life -= 1

          if (
            p.life <= 0 ||
            p.x < -RESPAWN_MARGIN ||
            p.x > width + RESPAWN_MARGIN ||
            p.y < -RESPAWN_MARGIN ||
            p.y > height + RESPAWN_MARGIN
          ) {
            Object.assign(p, spawn())
            continue
          }

          ctx.moveTo(p.px, p.py)
          ctx.lineTo(p.x, p.y)
        }
        ctx.strokeStyle = palette.strokes[g]
        ctx.lineWidth = g === 2 ? 1.2 : 0.8
        ctx.stroke()
      }
    }

    const renderStatic = () => {
      fillBackground()
      const t0 = performance.now()
      for (let i = 0; i < 320; i++) {
        step(t0 + i * 16)
      }
    }

    const tick = (t: number) => {
      step(t)
      raf = requestAnimationFrame(tick)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(tick)
    }

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
    }
    const onPointerLeave = () => {
      pointer.x = -1e4
      pointer.y = -1e4
    }
    const onVisibility = () => {
      if (reducedMotion) return
      if (document.hidden) {
        cancelAnimationFrame(raf)
      } else {
        start()
      }
    }

    resize()
    const observer = new MutationObserver(applyTheme)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

    if (reducedMotion) {
      renderStatic()
    } else {
      start()
    }

    window.addEventListener("resize", resize)
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("pointerleave", onPointerLeave)
    window.addEventListener("blur", onPointerLeave)
    document.addEventListener("visibilitychange", onVisibility)

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerleave", onPointerLeave)
      window.removeEventListener("blur", onPointerLeave)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="fixed inset-0 -z-10" />
}
