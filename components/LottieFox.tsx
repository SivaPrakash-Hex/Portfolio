"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { motion } from "framer-motion"
import Lottie from "lottie-react"
import foxAnim from "@/assets/lottie/cute/fox.json"
import { useBlob } from "@/components/BlobAssistant"
import MascotParticles from "@/components/MascotParticles"
export default function LottieFox({ className = "", positionClassName }: { className?: string; positionClassName?: string }) {
  const { pointer, mood, hoverTarget } = useBlob()
  const lottieRef = useRef<any>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const [vw, setVw] = useState(0)
  const [vh, setVh] = useState(0)
  const [markers, setMarkers] = useState<Record<string, [number, number]>>({})
  const lastSeg = useRef<string>("")
  const [mascotRect, setMascotRect] = useState<DOMRect | undefined>()
  const [particleTrigger, setParticleTrigger] = useState(0)
  const [idleVariety, setIdleVariety] = useState(0)

  useEffect(() => {
    const onResize = () => {
      setVw(window.innerWidth)
      setVh(window.innerHeight)
      if (wrapRef.current) setMascotRect(wrapRef.current.getBoundingClientRect())
    }
    onResize()
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  // Update mascot rect on scroll
  useEffect(() => {
    const onScroll = () => {
      if (wrapRef.current) setMascotRect(wrapRef.current.getBoundingClientRect())
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    function build() {
      const item = lottieRef.current?.animationItem
      if (!item) return
      const mk: any[] = item.markers || []
      const raw: Record<string, [number, number]> = {}
      for (let i = 0; i < mk.length; i++) {
        const cur = mk[i]
        const next = mk[i + 1]
        if (cur && typeof cur.tm === "number") {
          const start = cur.tm
          const end = next && typeof next.tm === "number" ? next.tm - 1 : item.getDuration(true)
          const key = String(cur.cm || cur.name || `m${i}`)
          raw[key] = [start, end]
        }
      }
      const norm = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k.toLowerCase(), v]))
      const pick = (...names: string[]) => names.map(n => n.toLowerCase()).find(n => norm[n])
      const map: Record<string, [number, number]> = {}
      const idle = pick("idle", "loop", "idle_loop", "breath", "blink")
      if (idle) map.idle = norm[idle]
      const smile = pick("smile", "happy", "joy", "grin", "smiling")
      if (smile) map.smile = norm[smile]
      const hide = pick("hide", "shy", "squint", "cover", "duck", "peek")
      if (hide) map.hide = norm[hide]
      const error = pick("error", "sad", "frown", "angry", "nope", "oops")
      if (error) map.error = norm[error]
      const look = pick("look", "glance", "peek")
      if (look) map.look = norm[look]
      const lookl = pick("lookl", "look_l", "lookleft", "look left", "left")
      if (lookl) map.lookL = norm[lookl]
      const lookr = pick("lookr", "look_r", "lookright", "look right", "right")
      if (lookr) map.lookR = norm[lookr]
      const looku = pick("looku", "look_u", "lookup", "look up", "up")
      if (looku) map.lookU = norm[looku]
      const lookd = pick("lookd", "look_d", "lookdown", "look down", "down")
      if (lookd) map.lookD = norm[lookd]
      // Heuristic fallback: split timeline into ranges for each action if missing
      const total = Math.floor(item.getDuration(true) || 0)
      if (total > 0) {
        const seg = (a: number, b: number): [number, number] => [Math.floor(total * a), Math.floor(total * b)]
        const ensure = (k: string, v: [number, number]) => { if (!map[k]) map[k] = v }
        ensure("idle", seg(0.0, 0.25))
        ensure("lookL", seg(0.25, 0.30))
        ensure("lookR", seg(0.30, 0.35))
        ensure("lookU", seg(0.35, 0.40))
        ensure("lookD", seg(0.40, 0.45))
        ensure("look", seg(0.25, 0.35))
        ensure("smile", seg(0.45, 0.60))
        ensure("hide", seg(0.60, 0.75))
        ensure("error", seg(0.75, 0.90))
      }
      if (Object.keys(map).length === 0) {
        console.warn("LottieFox: No markers detected. Available:", Object.keys(raw))
      } else {
        console.info("LottieFox markers:", Object.keys(map))
      }
      setMarkers(map)
    }
    // Try now, then again on DOMLoaded/data_ready
    build()
    const item = lottieRef.current?.animationItem
    if (item) {
      item.addEventListener("DOMLoaded", build)
      item.addEventListener("data_ready", build)
      return () => { item.removeEventListener("DOMLoaded", build); item.removeEventListener("data_ready", build) }
    }
  }, [])

  function play(name: string) {
    const seg = markers[name]
    const item = lottieRef.current?.animationItem
    if (!item) return
    if (seg) {
      item.loop = name === "idle"
      item.playSegments(seg, true)
      lastSeg.current = name
    } else {
      item.loop = true
      if (item.isPaused) item.play()
      lastSeg.current = "idle"
    }
  }

  useEffect(() => {
    if (mood === "success" || mood === "smile") {
      play("smile")
      setParticleTrigger(Date.now())
    } else if (mood === "curious" || mood === "looking") {
      play("look")
    } else if (mood === "hide") {
      play("hide")
    } else if (mood === "error") {
      play("error")
      setParticleTrigger(Date.now())
    } else {
      play("idle")
    }
  }, [mood, markers])

  // Idle variety: random micro-animations
  useEffect(() => {
    if (mood !== "idle") return
    const timer = setTimeout(() => {
      setIdleVariety(Math.random())
    }, 4000 + Math.random() * 6000)
    return () => clearTimeout(timer)
  }, [mood, idleVariety])

  // Directional look selection based on pointer vs mascot center
  useEffect(() => {
    if (!(mood === "curious" || mood === "looking")) return
    const item = lottieRef.current?.animationItem
    if (!item) return
    const el = wrapRef.current
    const r = el?.getBoundingClientRect()
    if (!r) return
    const tx = hoverTarget ? hoverTarget.x : pointer.x * vw
    const ty = hoverTarget ? hoverTarget.y : pointer.y * vh
    const dx = tx - (r.left + r.width / 2)
    const dy = ty - (r.top + r.height / 2)
    let dir = ""
    if (Math.abs(dx) > Math.abs(dy)) dir = dx > 0 ? "R" : "L"; else dir = dy > 0 ? "D" : "U"
    const candidates = [`look${dir}`, "look"]
    const name = candidates.find(c => markers[c])
    if (name && lastSeg.current !== name) play(name)
  }, [pointer.x, pointer.y, hoverTarget, mood, markers, vw, vh])

  useEffect(() => {
    const item = lottieRef.current?.animationItem
    if (!item) return
    function onComplete(){
      if (mood === "idle") play("idle")
    }
    item.addEventListener("complete", onComplete)
    return () => item.removeEventListener("complete", onComplete)
  }, [mood, markers])

  const tilt = (pointer.x - 0.5) * 3
  const scaleBase = mood === "success" || mood === "smile" ? 1.05 : mood === "hide" ? 0.96 : 1
  const opacity = mood === "hide" ? 0.9 : 1

  // Markerless fallback effects
  function fallbackAnim() {
    const has = (k: string) => !!markers[k]
    let x: number | number[] = 0
    let scale: number | number[] = scaleBase
    let extraFilter = ""
    if ((mood === "curious" || mood === "looking") && !has("look") && !has("lookL") && !has("lookR") && !has("lookU") && !has("lookD")) {
      const r = wrapRef.current?.getBoundingClientRect()
      if (r) {
        const tx = hoverTarget ? hoverTarget.x : pointer.x * vw
        const dx = tx - (r.left + r.width / 2)
        x = Math.max(-8, Math.min(8, dx * 0.05))
      }
    }
    if ((mood === "success" || mood === "smile") && !has("smile")) {
      scale = [scaleBase, scaleBase * 1.08, scaleBase]
    }
    if (mood === "error" && !has("error")) {
      x = [0, -8, 8, -6, 6, 0]
    }
    if (mood === "hide" && !has("hide")) {
      extraFilter = " blur(2px) saturate(0.85)"
    }
    return { x, scale, extraFilter }
  }
  const fb = fallbackAnim()

  return (
    <motion.div
      ref={wrapRef}
      aria-hidden
      className={`pointer-events-none ${positionClassName ?? "absolute right-6 md:right-12 top-6"} w-40 md:w-60 ${className}`}
      animate={{ y: [0, -8, 0], rotate: tilt, scale: fb.scale, opacity, x: fb.x }}
      transition={{ y: { duration: 7, repeat: Infinity, ease: "easeInOut" }, scale: Array.isArray(fb.scale) ? { duration: 0.45 } : undefined, x: Array.isArray(fb.x) ? { duration: 0.45 } : undefined }}
      style={{ filter: `drop-shadow(0 8px 24px rgba(255,146,197,0.35))${fb.extraFilter}` }}
    >
      <Lottie lottieRef={lottieRef} animationData={foxAnim} loop={false} autoplay={false} />
      <MascotParticles mood={mood} trigger={particleTrigger} />
    </motion.div>
  )
}
