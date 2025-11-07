"use client"

import { useEffect, useMemo, useState } from "react"
import { motion, useSpring } from "framer-motion"
import { useTheme } from "next-themes"
import { useBlob } from "@/components/BlobAssistant"

type Variant = "droplet" | "mochi" | "jelly"
type Species = "bunny" | "cat" | "alien" | "royal" | "leaf"

type Rect = { x: number; y: number; w: number; h: number }
type Peer = { id: number; x: number; y: number; r: number }

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min
}

function Creature({ index, variant, species, palette, avoidRects, getPeers, report, bounds }: { index: number; variant: Variant; species: Species; palette: string[]; avoidRects: Rect[]; getPeers: () => Peer[]; report: (p: Peer) => void; bounds?: Rect }) {
  const { mood, pointer } = useBlob()
  const { resolvedTheme } = useTheme()
  const [vw, setVw] = useState(0)
  const [vh, setVh] = useState(0)
  const [blink, setBlink] = useState(false)

  useEffect(() => {
    function onResize() {
      setVw(window.innerWidth)
      setVh(window.innerHeight)
    }
    onResize()
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  const base = Math.min(vw, vh)
  const size = useMemo(() => Math.max(150, Math.min(220, base * rand(0.18, 0.24))), [base])

  const x = useSpring(0, { stiffness: 20, damping: 26 })
  const y = useSpring(0, { stiffness: 20, damping: 26 })

  // helpers for safe zones and peer avoidance
  function pointInRect(px: number, py: number, r: Rect) { return px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h }
  function circleIntersectsRect(cx: number, cy: number, cr: number, r: Rect) {
    const nx = Math.max(r.x, Math.min(cx, r.x + r.w))
    const ny = Math.max(r.y, Math.min(cy, r.y + r.h))
    const dx = cx - nx
    const dy = cy - ny
    return dx * dx + dy * dy < cr * cr
  }
  function tooCloseToPeers(cx: number, cy: number, cr: number) {
    const peers = getPeers().filter((p: Peer) => p.id !== index)
    for (const p of peers) {
      const sepPad = bounds ? 8 : 28
      const minD = p.r + cr + sepPad
      const dd = (p.x - cx) ** 2 + (p.y - cy) ** 2
      if (dd < minD * minD) return true
    }
    return false
  }

  useEffect(() => {
    function move() {
      const margin = 64
      const r = size / 2
      let nx = 0, ny = 0
      for (let i = 0; i < 25; i++) {
        if (bounds) {
          nx = rand(bounds.x, Math.max(bounds.x, bounds.x + bounds.w - size))
          ny = rand(bounds.y, Math.max(bounds.y, bounds.y + bounds.h - size))
        } else {
          nx = rand(margin, Math.max(margin, vw - size - margin))
          ny = rand(120, Math.max(140, vh - size - margin))
        }
        const cx = nx + r
        const cy = ny + r
        const collidesRect = avoidRects.some(ar => circleIntersectsRect(cx, cy, r + 8, ar))
        if (collidesRect) continue
        if (tooCloseToPeers(cx, cy, r)) continue
        break
      }
      // fallback to corners if still colliding with safe zones
      const corners = [
        { x: margin, y: margin + 80 },
        { x: Math.max(margin, vw - size - margin), y: margin + 80 },
        { x: margin, y: Math.max(140, vh - size - margin) },
        { x: Math.max(margin, vw - size - margin), y: Math.max(140, vh - size - margin) },
      ]
      const r2 = r + 8
      let cx2 = nx + r, cy2 = ny + r
      if (avoidRects.some(ar => circleIntersectsRect(cx2, cy2, r2, ar))) {
        for (const c of corners) {
          const cxTry = c.x + r, cyTry = c.y + r
          if (!avoidRects.some(ar => circleIntersectsRect(cxTry, cyTry, r2, ar)) && !tooCloseToPeers(cxTry, cyTry, r)) {
            nx = c.x; ny = c.y; break
          }
        }
      }
      x.set(nx)
      y.set(ny)
      report({ id: index, x: nx + r, y: ny + r, r })
    }
    move()
    const id = setInterval(move, 14000 + Math.random() * 8000)
    return () => clearInterval(id)
  }, [vw, vh, size, x, y, avoidRects])

  useEffect(() => {
    let id: any
    function schedule() {
      const t = 1800 + Math.random() * 3200
      id = setTimeout(() => {
        setBlink(true)
        setTimeout(() => setBlink(false), 120)
        schedule()
      }, t)
    }
    schedule()
    return () => clearTimeout(id)
  }, [])

  const hue = resolvedTheme === "dark" ? 0 : 40
  // use last reported center for eye tracking to avoid subscriptions
  const [anchor, setAnchor] = useState<{ x: number; y: number }>({ x: size / 2, y: size / 2 })
  useEffect(() => {
    const r = size / 2
    setAnchor({ x: x.get() + r, y: y.get() + r })
    const unX = x.on("change", (vx) => setAnchor((a) => ({ ...a, x: vx + r })))
    const unY = y.on("change", (vy) => setAnchor((a) => ({ ...a, y: vy + r })))
    return () => { unX && unX(); unY && unY() }
  }, [size, x, y])

  const px = pointer.x * vw
  const py = pointer.y * vh
  const dx = px - anchor.x
  const dy = py - anchor.y
  const maxShift = Math.max(6, size * 0.045)
  const len = Math.hypot(dx, dy) || 1
  const nxLook = (dx / len) * maxShift
  const nyLook = (dy / len) * maxShift

  const eyeSpread = size * 0.2
  const eyeY = -size * 0.02
  const eyeSize = Math.max(16, size * 0.1)
  const pupilSize = Math.max(9, eyeSize * 0.6)

  function Body() {
    const id = `grad-${index}`
    return (
      <svg width={size} height={size} viewBox="0 0 200 200">
        <defs>
          <radialGradient id={id} cx="35%" cy="30%" r="85%">
            <stop offset="0%" stopColor={palette[0]} />
            <stop offset="55%" stopColor={palette[1]} />
            <stop offset="100%" stopColor={palette[2]} />
          </radialGradient>
          <radialGradient id={`spec-${index}`} cx="65%" cy="25%" r="28%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
        </defs>
        {variant === "mochi" && (
          <circle cx={100} cy={104} r={78} fill={`url(#${id})`} stroke="rgba(10,30,80,0.35)" strokeWidth={3} />
        )}
        {variant === "droplet" && (
          <path transform="translate(100 100)" d="M0,-80 C26,-74 54,-53 63,-25 C72,3 64,40 44,60 C24,80 -10,84 -38,70 C-66,56 -86,24 -82,-6 C-78,-36 -50,-58 -20,-72 C10,-86 -10,-84 0,-80 Z" fill={`url(#${id})`} stroke="rgba(10,30,80,0.35)" strokeWidth={3} />
        )}
        {variant === "jelly" && (
          <path transform="translate(100 100)" d="M60,-70 C82,-48 84,-12 66,14 C48,40 10,56 -20,64 C-50,72 -78,72 -86,48 C-94,24 -82,-24 -58,-48 C-34,-72 -8,-82 20,-82 C48,-82 38,-92 60,-70 Z" fill={`url(#${id})`} stroke="rgba(10,30,80,0.35)" strokeWidth={3} />
        )}
        <ellipse cx={120} cy={56} rx={32} ry={22} fill={`url(#spec-${index})`} opacity={0.7} />

        {species === "bunny" && (
          <>
            <ellipse cx={78} cy={34} rx={12} ry={28} transform="rotate(-18 78 34)" fill={`url(#${id})`} stroke="rgba(10,30,80,0.35)" strokeWidth={3} />
            <ellipse cx={122} cy={34} rx={12} ry={28} transform="rotate(18 122 34)" fill={`url(#${id})`} stroke="rgba(10,30,80,0.35)" strokeWidth={3} />
            <ellipse cx={78} cy={36} rx={7} ry={20} transform="rotate(-18 78 36)" fill="#ffd6e5" opacity={0.9} />
            <ellipse cx={122} cy={36} rx={7} ry={20} transform="rotate(18 122 36)" fill="#ffd6e5" opacity={0.9} />
          </>
        )}
        {species === "cat" && (
          <>
            <path d="M64 38 L92 20 L88 54 Z" fill={`url(#${id})`} stroke="rgba(10,30,80,0.35)" strokeWidth={3} />
            <path d="M136 38 L108 20 L112 54 Z" fill={`url(#${id})`} stroke="rgba(10,30,80,0.35)" strokeWidth={3} />
          </>
        )}
        {species === "alien" && (
          <>
            <path d="M82 24 Q84 12 94 12" stroke="rgba(10,30,80,0.6)" strokeWidth={3} fill="none" />
            <circle cx={94} cy={12} r={4} fill="#fff" />
            <path d="M118 24 Q116 12 106 12" stroke="rgba(10,30,80,0.6)" strokeWidth={3} fill="none" />
            <circle cx={106} cy={12} r={4} fill="#fff" />
          </>
        )}
        {species === "royal" && (
          <path d="M86 22 L96 12 L104 22 L114 12 L118 26 L82 26 Z" fill="#ffd166" stroke="rgba(10,30,80,0.35)" strokeWidth={3} />
        )}
        {species === "leaf" && (
          <path d="M100 18 C92 8 84 8 80 18 C90 22 96 22 100 18 Z" fill="#9ae6b4" stroke="rgba(10,30,80,0.35)" strokeWidth={3} />
        )}
      </svg>
    )
  }

  return (
    <motion.div aria-hidden className="pointer-events-none select-none fixed top-0 left-0 z-[9999] mix-blend-screen" style={{ x, y, width: size, height: size, filter: `hue-rotate(${hue}deg)` }}>
      <motion.div initial={false} animate={{ scale: mood === "hide" ? 0.94 : mood === "success" ? 1.06 : mood === "error" ? 0.98 : 1.0, rotate: mood === "error" ? -2 : mood === "success" ? 2 : 0 }} transition={{ type: "spring", stiffness: 90, damping: 18 }}>
        <Body />
      </motion.div>

      <motion.div className="absolute left-1/2 top-1/2" style={{ transform: `translate(-50%, -50%)` }}>
        <div className="absolute rounded-full" style={{ left: -eyeSpread - eyeSize * 0.2, top: eyeY + eyeSize * 0.2, width: eyeSize * 0.9, height: eyeSize * 0.55, background: "rgba(244,114,182,0.4)", filter: "blur(2px)", opacity: (mood === "success" ? 0.85 : 0.55) }} />
        <div className="absolute rounded-full" style={{ left: eyeSpread - eyeSize * 0.7, top: eyeY + eyeSize * 0.2, width: eyeSize * 0.9, height: eyeSize * 0.55, background: "rgba(244,114,182,0.4)", filter: "blur(2px)", opacity: (mood === "success" ? 0.85 : 0.55) }} />

        <motion.div className="absolute rounded-full bg-white shadow" animate={{ scaleY: blink || mood === "hide" ? 0.1 : 1, scale: mood === "looking" ? 1.07 : 1 }} transition={{ duration: 0.1 }} style={{ width: eyeSize, height: eyeSize, left: -eyeSpread, top: eyeY, transform: `translate(-50%, -50%)`, boxShadow: `0 0 0 ${Math.max(2, eyeSize * 0.08)}px #000` }}>
          <div className="absolute rounded-full" style={{ width: eyeSize * 0.78, height: eyeSize * 0.78, left: "50%", top: "50%", transform: "translate(-50%, -50%)", background: `radial-gradient(circle at 40% 35%, #ffffff 0%, ${palette[0]} 35%, ${palette[2]} 80%)` }} />
          <div className="absolute rounded-full bg-black" style={{ width: pupilSize, height: pupilSize, left: "50%", top: "50%", transform: `translate(-50%, -50%) translate(${nxLook}px, ${nyLook}px)` }} />
          <div className="absolute rounded-full bg-white" style={{ width: pupilSize * 0.35, height: pupilSize * 0.35, left: "55%", top: "42%", transform: "translate(-50%, -50%)", opacity: 0.9 }} />
          {(blink || mood === "hide") && (<div style={{ position: "absolute", left: "50%", top: "50%", width: eyeSize * 0.9, height: Math.max(2, eyeSize * 0.08), background: "black", borderRadius: 9999, transform: "translate(-50%, -50%)" }} />)}
        </motion.div>

        <motion.div className="absolute rounded-full bg-white shadow" animate={{ scaleY: blink || mood === "hide" ? 0.1 : 1, scale: mood === "looking" ? 1.07 : 1 }} transition={{ duration: 0.1 }} style={{ width: eyeSize, height: eyeSize, left: eyeSpread, top: eyeY, transform: `translate(-50%, -50%)`, boxShadow: `0 0 0 ${Math.max(2, eyeSize * 0.08)}px #000` }}>
          <div className="absolute rounded-full" style={{ width: eyeSize * 0.78, height: eyeSize * 0.78, left: "50%", top: "50%", transform: "translate(-50%, -50%)", background: `radial-gradient(circle at 40% 35%, #ffffff 0%, ${palette[0]} 35%, ${palette[2]} 80%)` }} />
          <div className="absolute rounded-full bg-black" style={{ width: pupilSize, height: pupilSize, left: "50%", top: "50%", transform: `translate(-50%, -50%) translate(${nxLook}px, ${nyLook}px)` }} />
          <div className="absolute rounded-full bg-white" style={{ width: pupilSize * 0.35, height: pupilSize * 0.35, left: "55%", top: "42%", transform: "translate(-50%, -50%)", opacity: 0.9 }} />
          {(blink || mood === "hide") && (<div style={{ position: "absolute", left: "50%", top: "50%", width: eyeSize * 0.9, height: Math.max(2, eyeSize * 0.08), background: "black", borderRadius: 9999, transform: "translate(-50%, -50%)" }} />)}
        </motion.div>

        <svg width={Math.max(48, size * 0.38)} height={Math.max(44, size * 0.3)} viewBox={`0 0 120 80`} className="absolute" style={{ left: "50%", top: eyeY + eyeSize * 1.05, transform: "translate(-50%, -50%)" }}>
          {mood === "curious" ? (
            <circle cx={60} cy={45} r={14} fill="none" stroke="black" strokeWidth={6} />
          ) : (mood === "success" || mood === "smile") ? (
            <g>
              <path d="M30,30 Q60,15 90,30 Q90,60 60,60 Q30,60 30,30 Z" fill="#e25577" stroke="black" strokeWidth={6} />
              <ellipse cx={60} cy={52} rx={16} ry={8} fill="#ffa0b5" />
            </g>
          ) : (mood === "error") ? (
            <path d="M20 50 Q60 36 100 50" fill="transparent" stroke="black" strokeWidth={6} strokeLinecap="round" />
          ) : (
            <path d="M20 40 Q60 26 100 40" fill="transparent" stroke="black" strokeWidth={6} strokeLinecap="round" />
          )}
        </svg>
      </motion.div>
    </motion.div>
  )
}

export default function CreatureSwarm() {
  const [vw, setVw] = useState(0)
  const [vh, setVh] = useState(0)
  const [avoidRects, setAvoidRects] = useState<Rect[]>([])
  const [groupBounds, setGroupBounds] = useState<Rect | undefined>(undefined)
  const peersRef = (globalThis as any)._creaturePeersRef || { current: [] as Peer[] }
  ;(globalThis as any)._creaturePeersRef = peersRef

  useEffect(() => {
    function onResize() {
      setVw(window.innerWidth); setVh(window.innerHeight)
      const rects: Rect[] = []
      const nav = document.querySelector("nav") as HTMLElement | null
      if (nav) {
        const r = nav.getBoundingClientRect(); rects.push({ x: r.left, y: r.top - 8, w: r.width, h: r.height + 16 })
      }
      const main = document.querySelector("main.container-padding") as HTMLElement | null
      if (main) {
        const r = main.getBoundingClientRect(); rects.push({ x: r.left - 8, y: r.top - 8, w: r.width + 16, h: r.height + 16 })
      }
      const footer = document.querySelector("footer") as HTMLElement | null
      if (footer) {
        const r = footer.getBoundingClientRect(); rects.push({ x: r.left, y: r.top - 8, w: r.width, h: r.height + 8 })
      }
      const extra = document.querySelectorAll<HTMLElement>(".blob-safe, [data-blob-safe]")
      extra.forEach(el => {
        const r = el.getBoundingClientRect()
        rects.push({ x: r.left - 8, y: r.top - 8, w: r.width + 16, h: r.height + 16 })
      })
      setAvoidRects(rects)

      // compute group bounds on the side with more free space
      const vpW = window.innerWidth, vpH = window.innerHeight
      const navRect = nav?.getBoundingClientRect()
      const mainRect = main?.getBoundingClientRect()
      const footerRect = footer?.getBoundingClientRect()
      const topSafe = (navRect ? navRect.bottom : 0) + 24
      const bottomSafe = footerRect ? footerRect.top - 24 : vpH - 24
      const height = Math.max(240, Math.min(vpH * 0.46, bottomSafe - topSafe))
      const leftFree = mainRect ? Math.max(0, mainRect.left - 24) : vpW * 0.32
      const rightFree = mainRect ? Math.max(0, vpW - mainRect.right - 24) : vpW * 0.32
      const preferRight = rightFree >= leftFree
      const widthAvail = Math.max(260, Math.min(preferRight ? rightFree : leftFree, vpW * 0.46))
      const width = widthAvail
      const x = preferRight ? Math.min(vpW - width - 12, (mainRect ? mainRect.right + 12 : vpW - width - 12)) : Math.max(12, (mainRect ? mainRect.left - width - 12 : 12))
      const y = Math.max(12, topSafe)
      setGroupBounds({ x, y, w: width, h: height })
    }
    onResize()
    window.addEventListener("resize", onResize)
    const id = setInterval(onResize, 1500)
    return () => { window.removeEventListener("resize", onResize); clearInterval(id) }
  }, [])

  const count = vw < 640 ? 1 : vw < 1024 ? 2 : 3
  const palettes: string[][] = [
    ["#70d1ff", "#2ab5ff", "#1663ff"],
    ["#ffd1e8", "#ff8ab3", "#f43f5e"],
    ["#b1f0e6", "#34d399", "#059669"],
    ["#fbcfe8", "#a78bfa", "#6366f1"],
    ["#fde68a", "#f59e0b", "#b45309"],
  ]
  const variantsAll: Variant[] = ["mochi", "droplet", "jelly", "mochi", "droplet"]
  const speciesAll: Species[] = ["bunny", "cat", "alien", "royal", "leaf"]

  function getPeers() { return peersRef.current as Peer[] }
  function report(p: Peer) {
    const idx = peersRef.current.findIndex((pp: Peer) => pp.id === p.id)
    if (idx >= 0) peersRef.current[idx] = p; else peersRef.current.push(p)
  }

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <Creature
          key={i}
          index={i}
          variant={variantsAll[i % variantsAll.length]}
          species={speciesAll[i % speciesAll.length]}
          palette={palettes[i % palettes.length]}
          avoidRects={avoidRects}
          getPeers={getPeers}
          report={report}
          bounds={groupBounds}
        />
      ))}
    </>
  )
}
