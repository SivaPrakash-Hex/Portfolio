"use client"

import { useEffect, useMemo, useState } from "react"
import { motion } from "framer-motion"
import { useTheme } from "next-themes"
import { useBlob } from "@/components/BlobAssistant"

type Shape = "mochi" | "heart" | "star"

type Rect = { x: number; y: number; w: number; h: number }

type Spec = {
  shape: Shape
  palette: [string, string, string]
  sizeMul: number
  eyeSpreadMul: number
  faceScale?: number
}

const PRESETS: Spec[] = [
  { shape: "mochi", palette: ["#cfe9ff", "#8ec5ff", "#5aa9ff"], sizeMul: 1.0, eyeSpreadMul: 0.22, faceScale: 1.0 },
  { shape: "heart", palette: ["#ffe0ec", "#ff99bf", "#ff6fa6"], sizeMul: 0.92, eyeSpreadMul: 0.20, faceScale: 1.02 },
  { shape: "star",  palette: ["#fff9cc", "#ffeeb0", "#ffd97a"], sizeMul: 0.85, eyeSpreadMul: 0.21, faceScale: 0.78 },
]

function useViewport() {
  const [vw, setVw] = useState(0)
  const [vh, setVh] = useState(0)
  useEffect(() => {
    const onResize = () => { setVw(window.innerWidth); setVh(window.innerHeight) }
    onResize(); window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])
  return { vw, vh }
}

function computeGroupBounds(): Rect | undefined {
  const nav = document.querySelector("nav") as HTMLElement | null
  const main = document.querySelector("main.container-padding") as HTMLElement | null
  const footer = document.querySelector("footer") as HTMLElement | null
  const vpW = window.innerWidth, vpH = window.innerHeight
  const navRect = nav?.getBoundingClientRect()
  const mainRect = main?.getBoundingClientRect()
  const footerRect = footer?.getBoundingClientRect()
  const topSafe = (navRect ? navRect.bottom : 0) + 24
  const bottomSafe = footerRect ? footerRect.top - 24 : vpH - 24
  const height = Math.max(220, Math.min(vpH * 0.42, bottomSafe - topSafe))
  const leftFree = mainRect ? Math.max(0, mainRect.left - 24) : vpW * 0.32
  const rightFree = mainRect ? Math.max(0, vpW - mainRect.right - 24) : vpW * 0.32
  const preferRight = rightFree >= leftFree
  const width = Math.max(260, Math.min(preferRight ? rightFree : leftFree, vpW * 0.44))
  const x = preferRight ? Math.min(vpW - width - 12, (mainRect ? mainRect.right + 12 : vpW - width - 12)) : Math.max(12, (mainRect ? mainRect.left - width - 12 : 12))
  const y = Math.max(12, topSafe)
  if (width <= 0 || height <= 0) return undefined
  return { x, y, w: width, h: height }
}

function Kawaii({ spec, index, center, layer, pointer, mood }:{ spec: Spec; index: number; center: {x:number;y:number}; layer: number; pointer: {x:number;y:number}; mood: string; }) {
  const { resolvedTheme } = useTheme()
  const hue = resolvedTheme === "dark" ? 0 : 0

  const size = 200 * spec.sizeMul
  const eyeSpread = size * spec.eyeSpreadMul
  const eyeY = -size * 0.02
  const eyeSize = Math.max(18, size * 0.12) * (spec.faceScale ?? 1)
  const pupilSize = Math.max(10, eyeSize * 0.6)
  const [blink, setBlink] = useState(false)
  const isFront = layer >= 3
  const eyeRing = `0 0 0 ${Math.max(2, eyeSize*0.06)}px rgba(20,32,60,${isFront ? 0.65 : 0.45})`
  const mouthColor = isFront ? "#2e3a55" : "rgba(46,58,85,0.65)"
  const mouthWidth = isFront ? 2 : 1.6
  const bodyStroke = `rgba(255,255,255,${isFront ? 0.45 : 0.35})`
  const bodyStrokeW = isFront ? 1.5 : 1.2
  useEffect(() => {
    let id: any
    function loop(){
      const t = 2000 + Math.random() * 3000
      id = setTimeout(()=>{ setBlink(true); setTimeout(()=>setBlink(false), 120); loop() }, t)
    }
    loop(); return ()=>clearTimeout(id)
  }, [])

  const px = pointer.x
  const py = pointer.y
  const dx = px - center.x
  const dy = py - center.y
  const maxShift = Math.max(6, size * 0.045)
  const len = Math.hypot(dx, dy) || 1
  const nxLook = (dx / len) * maxShift
  const nyLook = (dy / len) * maxShift
  const faceOffset = useMemo(() => (spec.shape === "heart" ? { x: 0, y: -4 } : spec.shape === "star" ? { x: 18, y: -4 } : { x: -12, y: -2 }), [spec.shape])

  function Body(){
    const id = `g-${index}`
    return (
      <svg width={size} height={size} viewBox="0 0 200 200" style={{ filter: "drop-shadow(0 8px 22px rgba(0,0,0,0.25))" }}>
        <defs>
          <radialGradient id={id} cx="35%" cy="30%" r="85%">
            <stop offset="0%" stopColor={spec.palette[0]} />
            <stop offset="55%" stopColor={spec.palette[1]} />
            <stop offset="100%" stopColor={spec.palette[2]} />
          </radialGradient>
          <radialGradient id={`s-${index}`} cx="62%" cy="24%" r="22%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.7)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
        </defs>
        {spec.shape === "mochi" && (
          <circle cx={100} cy={104} r={78} fill={`url(#${id})`} stroke={bodyStroke} strokeWidth={bodyStrokeW} />
        )}
        {spec.shape === "heart" && (
          <path transform="translate(100 110) scale(1.0)" d="M0,-60 C-30,-86 -82,-72 -82,-30 C-82,-2 -58,20 0,58 C58,20 82,-2 82,-30 C82,-72 30,-86 0,-60 Z" fill={`url(#${id})`} stroke={bodyStroke} strokeWidth={bodyStrokeW} />
        )}
        {spec.shape === "star" && (
          <path transform="translate(100 110) rotate(-10)" d="M0,-74 L20,-22 L74,-22 L30,8 L46,58 L0,30 L-46,58 L-30,8 L-74,-22 L-20,-22 Z" fill={`url(#${id})`} opacity={isFront ? 0.5 : 0.45} stroke={`rgba(255,255,255,${isFront ? 0.4 : 0.3})`} strokeWidth={isFront ? 1.2 : 1.0} strokeLinejoin="round" />
        )}
        {spec.shape !== "star" && (
          <ellipse cx={122} cy={56} rx={22} ry={15} fill={`url(#s-${index})`} opacity={0.35} />
        )}
      </svg>
    )
  }

  return (
    <div style={{ position:"absolute", left: center.x - size/2, top: center.y - size/2, width:size, height:size, zIndex: layer, opacity: isFront ? 1 : 0.95 }} className="pointer-events-none">
      <motion.div initial={{ y: 0, x: 0 }} animate={{ y: [0, -1, 0, 1, 0], x: [0, 0.5, 0, -0.5, 0], rotate:[0, -0.2, 0, 0.2, 0] }} transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}>
        <Body />
        <div style={{ position:"absolute", left:"50%", top:"50%", transform:`translate(-50%,-50%) translate(${faceOffset.x}px, ${faceOffset.y}px)` }}>
          <div style={{ position:"absolute", left: -eyeSpread - eyeSize*0.2, top: eyeY + eyeSize*0.26, width: eyeSize*0.95, height: eyeSize*0.6, background: "rgba(255,152,186,0.55)", filter:"blur(2px)", borderRadius:9999 }} />
          <div style={{ position:"absolute", left: eyeSpread - eyeSize*0.75, top: eyeY + eyeSize*0.26, width: eyeSize*0.95, height: eyeSize*0.6, background: "rgba(255,152,186,0.55)", filter:"blur(2px)", borderRadius:9999 }} />

          <motion.div style={{ position:"absolute", width: eyeSize, height: eyeSize, left: -eyeSpread, top: eyeY, transform:"translate(-50%,-50%)", borderRadius:9999, background:"white", boxShadow: eyeRing }} animate={{ scaleY: (blink || mood==="hide") ? 0.1 : 1, scale: mood==="looking" ? 1.06 : 1 }} transition={{ duration: 0.1 }}>
            <div style={{ position:"absolute", width: eyeSize*0.82, height: eyeSize*0.82, left:"50%", top:"50%", transform:"translate(-50%,-50%)", borderRadius:9999, background:`radial-gradient(circle at 40% 35%, #ffffff 0%, ${spec.palette[0]} 35%, ${spec.palette[2]} 80%)` }} />
            <div style={{ position:"absolute", width: pupilSize, height: pupilSize, left:"50%", top:"50%", transform:`translate(-50%,-50%) translate(${nxLook}px, ${nyLook}px)`, borderRadius:9999, background:"black" }} />
            <div style={{ position:"absolute", width: pupilSize*0.36, height: pupilSize*0.36, left:"56%", top:"42%", transform:"translate(-50%,-50%)", borderRadius:9999, background:"white", opacity:0.9 }} />
          </motion.div>

          <motion.div style={{ position:"absolute", width: eyeSize, height: eyeSize, left: eyeSpread, top: eyeY, transform:"translate(-50%,-50%)", borderRadius:9999, background:"white", boxShadow: eyeRing }} animate={{ scaleY: (blink || mood==="hide") ? 0.1 : 1, scale: mood==="looking" ? 1.06 : 1 }} transition={{ duration: 0.1 }}>
            <div style={{ position:"absolute", width: eyeSize*0.82, height: eyeSize*0.82, left:"50%", top:"50%", transform:"translate(-50%,-50%)", borderRadius:9999, background:`radial-gradient(circle at 40% 35%, #ffffff 0%, ${spec.palette[0]} 35%, ${spec.palette[2]} 80%)` }} />
            <div style={{ position:"absolute", width: pupilSize, height: pupilSize, left:"50%", top:"50%", transform:`translate(-50%,-50%) translate(${nxLook}px, ${nyLook}px)`, borderRadius:9999, background:"black" }} />
            <div style={{ position:"absolute", width: pupilSize*0.36, height: pupilSize*0.36, left:"56%", top:"42%", transform:"translate(-50%,-50%)", borderRadius:9999, background:"white", opacity:0.9 }} />
          </motion.div>

          <svg width={Math.max(48, size * 0.4)} height={Math.max(44, size * 0.3)} viewBox="0 0 120 80" style={{ position:"absolute", left:"50%", top: eyeY + eyeSize * 1.02, transform:"translate(-50%,-50%)" }}>
            {mood === "curious" ? (
              <circle cx={60} cy={45} r={14} fill="none" stroke={mouthColor} strokeWidth={mouthWidth} />
            ) : (mood === "success" || mood === "smile") ? (
              <g>
                <path d="M30,30 Q60,15 90,30 Q90,60 60,60 Q30,60 30,30 Z" fill="#e25577" stroke={mouthColor} strokeWidth={mouthWidth} />
                <ellipse cx={60} cy={52} rx={16} ry={8} fill="#ffa0b5" />
              </g>
            ) : (mood === "error") ? (
              <path d="M20 50 Q60 36 100 50" fill="transparent" stroke={mouthColor} strokeWidth={mouthWidth} strokeLinecap="round" />
            ) : (
              <path d="M20 40 Q60 26 100 40" fill="transparent" stroke={mouthColor} strokeWidth={mouthWidth} strokeLinecap="round" />
            )}
          </svg>
        </div>
      </motion.div>
    </div>
  )
}

export default function KawaiiSwarm() {
  const { vw, vh } = useViewport()
  const { mood, pointer } = useBlob()
  const [bounds, setBounds] = useState<Rect | undefined>(undefined)

  useEffect(() => {
    function measure(){ setBounds(computeGroupBounds()) }
    measure()
    window.addEventListener("resize", measure)
    const id = setInterval(measure, 1500)
    return () => { window.removeEventListener("resize", measure); clearInterval(id) }
  }, [])

  const count = vw < 640 ? 1 : vw < 1024 ? 2 : 3
  const specsRaw = PRESETS.slice(0, count)
  const specs = count === 3
    ? [PRESETS[0], PRESETS[2], PRESETS[1]]
    : (count === 2 ? [PRESETS[0], PRESETS[1]] : specsRaw)

  // Arrange centers nicely inside bounds
  const centers = useMemo(() => {
    const b = bounds || { x: vw * 0.52, y: 120, w: Math.max(260, vw * 0.36), h: 260 }
    const midX = b.x + b.w/2
    const y = b.y + b.h/2
    if (count === 1) return [{ x: midX, y }]
    if (count === 2) return [{ x: midX - b.w*0.22, y: y + 14 }, { x: midX + b.w*0.22, y: y + 14 }]
    return [
      { x: midX - b.w*0.28, y: y + 22 },
      { x: midX + b.w*0.28, y: y + 22 },
      { x: midX, y: y - 16 },
    ]
  }, [bounds, vw, count])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999]">
      {bounds && (
        <div style={{ position:"absolute", left: bounds.x, top: bounds.y, width: bounds.w, height: bounds.h, filter:"blur(18px)", opacity:0.35 }}>
          <div style={{ width: "100%", height: "100%", background: "radial-gradient(60% 60% at 50% 50%, rgba(255,255,255,0.25), rgba(255,255,255,0))" }} />
        </div>
      )}
      {bounds && (
        <div style={{ position:"absolute", left: bounds.x + bounds.w*0.2, top: bounds.y + bounds.h*0.82, width: bounds.w*0.6, height: Math.max(14, bounds.h*0.12), background: "radial-gradient(60% 60% at 50% 50%, rgba(0,0,0,0.25), rgba(0,0,0,0))", filter:"blur(8px)", opacity:0.5 }} />
      )}
      {centers.map((c, i) => (
        <Kawaii key={i} spec={specs[i % specs.length]} index={i} center={c} layer={i === 2 && count === 3 ? 3 : (i + 1)} pointer={{ x: pointer.x * vw, y: pointer.y * vh }} mood={mood} />
      ))}
    </div>
  )
}
