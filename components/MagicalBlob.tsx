"use client"

import { useEffect, useMemo, useState } from "react"
import { motion, useSpring } from "framer-motion"
import { useTheme } from "next-themes"
import { useBlob } from "@/components/BlobAssistant"

type AnimationData = any

export default function MagicalBlob() {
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

  const size = useMemo(() => Math.max(180, Math.min(vw, vh) * 0.28), [vw, vh])
  const x = useSpring(0, { stiffness: 80, damping: 20, mass: 0.6 })
  const y = useSpring(0, { stiffness: 80, damping: 20, mass: 0.6 })

  useEffect(() => {
    const margin = 24
    const nx = Math.max(8, vw - size - margin)
    const ny = Math.max(8, vh - size - margin)
    if (!Number.isFinite(nx) || !Number.isFinite(ny)) return
    x.set(nx)
    y.set(ny)
  }, [vw, vh, size, x, y])

  useEffect(() => {
    let id: any
    function schedule() {
      const t = 2000 + Math.random() * 3000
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

  const margin = 24
  const anchorX = Math.max(8, vw - size - margin) + size / 2
  const anchorY = Math.max(8, vh - size - margin) + size / 2
  const px = pointer.x * vw
  const py = pointer.y * vh
  const dx = px - anchorX
  const dy = py - anchorY
  const maxShift = Math.max(6, size * 0.045)
  const len = Math.hypot(dx, dy) || 1
  const nxLook = (dx / len) * maxShift
  const nyLook = (dy / len) * maxShift

  const eyeSpread = size * 0.21
  const eyeY = -size * 0.02
  const eyeSize = Math.max(16, size * 0.11)
  const pupilSize = Math.max(9, eyeSize * 0.62)
  const faceTilt = mood === "error" ? -8 : mood === "success" ? 6 : mood === "smile" ? 8 : mood === "curious" ? -2 : 0
  const faceOpacity = 1
  const cheekOpacity = (mood === "success" || mood === "smile") ? 0.85 : 0.55
  

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none select-none fixed top-0 left-0 z-[9999]"
      style={{ x, y, width: size, height: size, filter: `hue-rotate(${hue}deg)` }}
    >
      <div className="relative" style={{ width: size, height: size }}>
        <motion.svg
          width={size}
          height={size}
          viewBox="0 0 200 200"
          initial={false}
          animate={{ scale: mood === "hide" ? 0.92 : mood === "success" ? 1.06 : mood === "error" ? 0.98 : 1.0, rotate: mood === "error" ? -2 : mood === "success" ? 2 : 0 }}
          transition={{ type: "spring", stiffness: 90, damping: 18 }}
          style={{ filter: "drop-shadow(0 10px 25px rgba(139,92,246,0.35))" }}
        >
          <defs>
            <radialGradient id="blobFill" cx="35%" cy="30%" r="85%">
              <stop offset="0%" stopColor="#70d1ff" />
              <stop offset="55%" stopColor="#2ab5ff" />
              <stop offset="100%" stopColor="#1663ff" />
            </radialGradient>
            <radialGradient id="spec" cx="60%" cy="20%" r="28%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </radialGradient>
          </defs>
          <circle cx={100} cy={104} r={78} fill="url(#blobFill)" stroke="rgba(10,30,80,0.35)" strokeWidth={3} />
          <ellipse cx={78} cy={34} rx={12} ry={28} transform="rotate(-18 78 34)" fill="url(#blobFill)" stroke="rgba(10,30,80,0.35)" strokeWidth={3} />
          <ellipse cx={122} cy={34} rx={12} ry={28} transform="rotate(18 122 34)" fill="url(#blobFill)" stroke="rgba(10,30,80,0.35)" strokeWidth={3} />
          <ellipse cx={78} cy={36} rx={7} ry={20} transform="rotate(-18 78 36)" fill="#ffd6e5" opacity={0.9} />
          <ellipse cx={122} cy={36} rx={7} ry={20} transform="rotate(18 122 36)" fill="#ffd6e5" opacity={0.9} />
          <path d="M100 20 C104 14 112 12 118 18 C112 20 106 23 100 26 Z" fill="#cfe9ff" opacity={0.9} />
          <ellipse cx={122} cy={56} rx={34} ry={24} fill="url(#spec)" opacity={0.7} />
        </motion.svg>

        <motion.div
          className="absolute"
          style={{ left: "50%", top: size * 0.86, transform: "translateX(-50%)", width: size * 0.66, height: size * 0.18, borderRadius: "50%", background: "radial-gradient(50% 60% at 50% 40%, rgba(0,0,0,0.35), rgba(0,0,0,0) 70%)", filter: "blur(10px)", opacity: 0.5 }}
          animate={{ scale: mood === "hide" ? 0.9 : 1 }}
        />

        <motion.div
          className="absolute left-1/2 top-1/2"
          style={{
            transform: `translate(-50%, -50%) rotate(${faceTilt}deg)`,
            opacity: faceOpacity,
          }}
        >
          <div
            className="absolute rounded-full"
            style={{
              left: -eyeSpread - eyeSize * 0.2,
              top: eyeY + eyeSize * 0.2,
              width: eyeSize * 0.9,
              height: eyeSize * 0.55,
              background: "rgba(244,114,182,0.4)",
              filter: "blur(2px)",
              opacity: cheekOpacity,
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              left: eyeSpread - eyeSize * 0.7,
              top: eyeY + eyeSize * 0.2,
              width: eyeSize * 0.9,
              height: eyeSize * 0.55,
              background: "rgba(244,114,182,0.4)",
              filter: "blur(2px)",
              opacity: cheekOpacity,
            }}
          />
          <motion.div
            className="absolute rounded-full bg-white shadow"
            animate={{ scaleY: blink || mood === "hide" ? 0.1 : 1, scale: mood === "looking" ? 1.07 : 1 }}
            transition={{ duration: 0.1 }}
            style={{
              width: eyeSize,
              height: eyeSize,
              left: -eyeSpread,
              top: eyeY,
              transform: `translate(-50%, -50%)`,
              boxShadow: `0 0 0 ${Math.max(2, eyeSize * 0.08)}px #000`,
            }}
          >
            <div
              className="absolute rounded-full"
              style={{
                width: eyeSize * 0.78,
                height: eyeSize * 0.78,
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                background: "radial-gradient(circle at 40% 35%, #aee6ff 0%, #4aa9ff 35%, #174a99 80%)",
              }}
            />
            <div
              className="absolute rounded-full bg-black"
              style={{
                width: pupilSize,
                height: pupilSize,
                left: "50%",
                top: "50%",
                transform: `translate(-50%, -50%) translate(${nxLook}px, ${nyLook}px)`,
              }}
            />
            <div
              className="absolute rounded-full bg-white"
              style={{
                width: pupilSize * 0.35,
                height: pupilSize * 0.35,
                left: "55%",
                top: "42%",
                transform: "translate(-50%, -50%)",
                opacity: 0.9,
              }}
            />
            <div style={{ position: "absolute", left: -eyeSize * 0.2, top: -eyeSize * 0.65, width: eyeSize * 1.1, height: eyeSize * 0.6, borderTop: "5px solid rgba(10,20,40,0.85)", borderRadius: "50%", transform: "rotate(8deg)" }} />
            <div style={{ position: "absolute", left: -eyeSize * 0.95, top: -eyeSize * 0.1, width: 2, height: eyeSize * 0.25, background: "rgba(10,20,40,0.85)", transform: "rotate(-22deg)", opacity: 0.9 }} />
            <div style={{ position: "absolute", left: -eyeSize * 1.0, top: eyeSize * 0.06, width: 2, height: eyeSize * 0.22, background: "rgba(10,20,40,0.85)", transform: "rotate(0deg)", opacity: 0.9 }} />
            <div style={{ position: "absolute", left: -eyeSize * 0.92, top: eyeSize * 0.18, width: 2, height: eyeSize * 0.18, background: "rgba(10,20,40,0.85)", transform: "rotate(18deg)", opacity: 0.9 }} />
            {(blink || mood === "hide") && (
              <div style={{ position: "absolute", left: "50%", top: "50%", width: eyeSize * 0.9, height: Math.max(2, eyeSize * 0.08), background: "black", borderRadius: 9999, transform: "translate(-50%, -50%)" }} />
            )}
          </motion.div>
          <motion.div
            className="absolute rounded-full bg-white shadow"
            animate={{ scaleY: blink || mood === "hide" ? 0.1 : 1, scale: mood === "looking" ? 1.07 : 1 }}
            transition={{ duration: 0.1 }}
            style={{
              width: eyeSize,
              height: eyeSize,
              left: eyeSpread,
              top: eyeY,
              transform: `translate(-50%, -50%)`,
              boxShadow: `0 0 0 ${Math.max(2, eyeSize * 0.08)}px #000`,
            }}
          >
            <div
              className="absolute rounded-full"
              style={{
                width: eyeSize * 0.78,
                height: eyeSize * 0.78,
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                background: "radial-gradient(circle at 40% 35%, #aee6ff 0%, #4aa9ff 35%, #174a99 80%)",
              }}
            />
            <div
              className="absolute rounded-full bg-black"
              style={{
                width: pupilSize,
                height: pupilSize,
                left: "50%",
                top: "50%",
                transform: `translate(-50%, -50%) translate(${nxLook}px, ${nyLook}px)`,
              }}
            />
            <div
              className="absolute rounded-full bg-white"
              style={{
                width: pupilSize * 0.35,
                height: pupilSize * 0.35,
                left: "55%",
                top: "42%",
                transform: "translate(-50%, -50%)",
                opacity: 0.9,
              }}
            />
            <div style={{ position: "absolute", left: -eyeSize * 0.2, top: -eyeSize * 0.65, width: eyeSize * 1.1, height: eyeSize * 0.6, borderTop: "5px solid rgba(10,20,40,0.85)", borderRadius: "50%", transform: "rotate(-8deg) scaleX(-1)" }} />
            <div style={{ position: "absolute", left: eyeSize * 0.7, top: -eyeSize * 0.1, width: 2, height: eyeSize * 0.25, background: "rgba(10,20,40,0.85)", transform: "rotate(22deg)", opacity: 0.9 }} />
            <div style={{ position: "absolute", left: eyeSize * 0.75, top: eyeSize * 0.06, width: 2, height: eyeSize * 0.22, background: "rgba(10,20,40,0.85)", transform: "rotate(0deg)", opacity: 0.9 }} />
            <div style={{ position: "absolute", left: eyeSize * 0.67, top: eyeSize * 0.18, width: 2, height: eyeSize * 0.18, background: "rgba(10,20,40,0.85)", transform: "rotate(-18deg)", opacity: 0.9 }} />
            {(blink || mood === "hide") && (
              <div style={{ position: "absolute", left: "50%", top: "50%", width: eyeSize * 0.9, height: Math.max(2, eyeSize * 0.08), background: "black", borderRadius: 9999, transform: "translate(-50%, -50%)" }} />
            )}
          </motion.div>
          <motion.svg
            width={Math.max(48, size * 0.38)}
            height={Math.max(44, size * 0.3)}
            viewBox={`0 0 120 80`}
            className="absolute"
            style={{ left: "50%", top: eyeY + eyeSize * 1.05, transform: "translate(-50%, -50%)" }}
          >
            {mood === "curious" ? (
              <motion.circle cx={60} cy={45} r={14} fill="none" stroke="black" strokeWidth={6} initial={false} animate={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 100, damping: 14 }} opacity={faceOpacity} />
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
          </motion.svg>
        </motion.div>
      </div>
    </motion.div>
  )
}
