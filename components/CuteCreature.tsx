"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { useBlob } from "@/components/BlobAssistant"

export default function CuteCreature() {
  const { pointer, mood, hoverTarget } = useBlob()
  const ref = useRef<HTMLDivElement>(null)
  const [vw, setVw] = useState(0)
  const [vh, setVh] = useState(0)
  const [blink, setBlink] = useState(false)

  useEffect(() => {
    const onResize = () => {
      setVw(window.innerWidth)
      setVh(window.innerHeight)
    }
    onResize()
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  // Blinking
  useEffect(() => {
    let id: any
    function loop() {
      const t = 2000 + Math.random() * 3000
      id = setTimeout(() => {
        setBlink(true)
        setTimeout(() => setBlink(false), 150)
        loop()
      }, t)
    }
    loop()
    return () => clearTimeout(id)
  }, [])

  // Eye tracking
  const rect = ref.current?.getBoundingClientRect()
  const tx = hoverTarget ? hoverTarget.x : pointer.x * vw
  const ty = hoverTarget ? hoverTarget.y : pointer.y * vh
  const cx = (rect?.left ?? 0) + (rect?.width ?? 0) / 2
  const cy = (rect?.top ?? 0) + (rect?.height ?? 0) / 2
  const dx = tx - cx
  const dy = ty - cy
  const angle = Math.atan2(dy, dx)
  const lookX = Math.cos(angle) * 4
  const lookY = Math.sin(angle) * 4

  // Mood-based expressions
  const eyeScale = blink || mood === "hide" ? 0.1 : 1
  const mouthPath =
    mood === "success" || mood === "smile"
      ? "M 35 55 Q 50 65 65 55"
      : mood === "error"
      ? "M 35 60 Q 50 50 65 60"
      : mood === "curious"
      ? "M 45 58 Q 50 62 55 58"
      : "M 40 58 Q 50 60 60 58"

  const scale = mood === "success" || mood === "smile" ? 1.08 : mood === "hide" ? 0.95 : 1
  const bounce = mood === "success" ? [0, -12, 0] : [0, -6, 0]

  return (
    <motion.div
      ref={ref}
      className="pointer-events-none fixed right-6 top-6 z-[70] hidden sm:block"
      animate={{ y: bounce, scale }}
      transition={{ y: { duration: 2, repeat: Infinity, ease: "easeInOut" }, scale: { duration: 0.4 } }}
    >
      <svg width="120" height="120" viewBox="0 0 100 100">
        <defs>
          <radialGradient id="bodyGrad" cx="40%" cy="35%">
            <stop offset="0%" stopColor="#ffd4e5" />
            <stop offset="100%" stopColor="#ffb3d9" />
          </radialGradient>
          <filter id="softGlow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Body */}
        <motion.ellipse
          cx="50"
          cy="55"
          rx="35"
          ry="38"
          fill="url(#bodyGrad)"
          filter="url(#softGlow)"
          animate={{ rotate: mood === "curious" ? [0, -5, 5, 0] : 0 }}
          transition={{ duration: 0.6 }}
        />

        {/* Ears */}
        <motion.ellipse
          cx="30"
          cy="25"
          rx="12"
          ry="18"
          fill="#ffb3d9"
          animate={{ rotate: -15 }}
        />
        <motion.ellipse
          cx="70"
          cy="25"
          rx="12"
          ry="18"
          fill="#ffb3d9"
          animate={{ rotate: 15 }}
        />
        
        {/* Inner ears */}
        <ellipse cx="30" cy="28" rx="6" ry="10" fill="#ffc9e8" />
        <ellipse cx="70" cy="28" rx="6" ry="10" fill="#ffc9e8" />

        {/* Cheek blush */}
        <ellipse cx="28" cy="58" rx="8" ry="6" fill="#ffadd2" opacity="0.6" />
        <ellipse cx="72" cy="58" rx="8" ry="6" fill="#ffadd2" opacity="0.6" />

        {/* Left Eye */}
        <motion.g animate={{ scaleY: eyeScale }} transition={{ duration: 0.1 }}>
          <ellipse cx="38" cy="48" rx="8" ry="10" fill="white" />
          <motion.circle
            cx={38 + lookX}
            cy={48 + lookY}
            r="5"
            fill="#2a2a2a"
            animate={{ x: lookX, y: lookY }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <circle cx="2" cy="-1" r="2" fill="white" opacity="0.8" />
          </motion.circle>
        </motion.g>

        {/* Right Eye */}
        <motion.g animate={{ scaleY: eyeScale }} transition={{ duration: 0.1 }}>
          <ellipse cx="62" cy="48" rx="8" ry="10" fill="white" />
          <motion.circle
            cx={62 + lookX}
            cy={48 + lookY}
            r="5"
            fill="#2a2a2a"
            animate={{ x: lookX, y: lookY }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <circle cx="2" cy="-1" r="2" fill="white" opacity="0.8" />
          </motion.circle>
        </motion.g>

        {/* Nose */}
        <ellipse cx="50" cy="56" rx="4" ry="3" fill="#ff8fb3" />

        {/* Mouth */}
        <motion.path
          d={mouthPath}
          stroke="#ff6b9d"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          animate={{ d: mouthPath }}
          transition={{ duration: 0.3 }}
        />

        {/* Whiskers */}
        <line x1="15" y1="52" x2="5" y2="50" stroke="#ffadd2" strokeWidth="1.5" opacity="0.7" />
        <line x1="15" y1="56" x2="5" y2="58" stroke="#ffadd2" strokeWidth="1.5" opacity="0.7" />
        <line x1="85" y1="52" x2="95" y2="50" stroke="#ffadd2" strokeWidth="1.5" opacity="0.7" />
        <line x1="85" y1="56" x2="95" y2="58" stroke="#ffadd2" strokeWidth="1.5" opacity="0.7" />

        {/* Sparkle effect on smile */}
        {(mood === "success" || mood === "smile") && (
          <motion.g
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 1, 0], scale: [0, 1.2, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          >
            <circle cx="20" cy="30" r="2" fill="#ffe4f0" />
            <circle cx="80" cy="35" r="2" fill="#ffe4f0" />
          </motion.g>
        )}
      </svg>
    </motion.div>
  )
}
