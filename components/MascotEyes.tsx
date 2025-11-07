"use client"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"

interface MascotEyesProps {
  targetX: number
  targetY: number
  mascotRect?: DOMRect
  eyeColor?: string
  pupilColor?: string
  size?: number
  spread?: number
  mood?: string
}

export default function MascotEyes({
  targetX,
  targetY,
  mascotRect,
  eyeColor = "#ffffff",
  pupilColor = "#1a1a1a",
  size = 18,
  spread = 24,
  mood = "idle"
}: MascotEyesProps) {
  const [blink, setBlink] = useState(false)

  useEffect(() => {
    let id: any
    function loop() {
      const t = 2200 + Math.random() * 2800
      id = setTimeout(() => {
        setBlink(true)
        setTimeout(() => setBlink(false), 120)
        loop()
      }, t)
    }
    loop()
    return () => clearTimeout(id)
  }, [])

  if (!mascotRect) return null

  const cx = mascotRect.left + mascotRect.width / 2
  const cy = mascotRect.top + mascotRect.height / 2
  const dx = targetX - cx
  const dy = targetY - cy
  const len = Math.hypot(dx, dy) || 1
  const maxShift = size * 0.35
  const lookX = (dx / len) * maxShift
  const lookY = (dy / len) * maxShift

  const eyeScaleY = blink || mood === "hide" ? 0.1 : 1
  const pupilSize = size * 0.6
  const highlightSize = pupilSize * 0.35

  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
      {/* Left Eye */}
      <motion.div
        className="absolute"
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          backgroundColor: eyeColor,
          boxShadow: `0 0 0 2.5px ${pupilColor}30, inset 0 2px 4px rgba(0,0,0,0.1)`,
          left: `calc(50% - ${spread}px)`,
          top: "50%",
          transform: "translate(-50%, -50%)"
        }}
        animate={{ scaleY: eyeScaleY }}
        transition={{ duration: 0.1 }}
      >
        <div
          className="absolute"
          style={{
            width: size * 0.9,
            height: size * 0.9,
            borderRadius: "50%",
            backgroundColor: eyeColor,
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)"
          }}
        />
        <motion.div
          className="absolute"
          style={{
            width: pupilSize,
            height: pupilSize,
            borderRadius: "50%",
            backgroundColor: pupilColor,
            boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)"
          }}
          animate={{ x: lookX, y: lookY }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <div
            className="absolute"
            style={{
              width: highlightSize,
              height: highlightSize,
              borderRadius: "50%",
              backgroundColor: "white",
              opacity: 0.9,
              left: "56%",
              top: "42%",
              transform: "translate(-50%, -50%)"
            }}
          />
        </motion.div>
      </motion.div>

      {/* Right Eye */}
      <motion.div
        className="absolute"
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          backgroundColor: eyeColor,
          boxShadow: `0 0 0 2.5px ${pupilColor}30, inset 0 2px 4px rgba(0,0,0,0.1)`,
          left: `calc(50% + ${spread}px)`,
          top: "50%",
          transform: "translate(-50%, -50%)"
        }}
        animate={{ scaleY: eyeScaleY }}
        transition={{ duration: 0.1 }}
      >
        <div
          className="absolute"
          style={{
            width: size * 0.9,
            height: size * 0.9,
            borderRadius: "50%",
            backgroundColor: eyeColor,
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)"
          }}
        />
        <motion.div
          className="absolute"
          style={{
            width: pupilSize,
            height: pupilSize,
            borderRadius: "50%",
            backgroundColor: pupilColor,
            boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)"
          }}
          animate={{ x: lookX, y: lookY }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <div
            className="absolute"
            style={{
              width: highlightSize,
              height: highlightSize,
              borderRadius: "50%",
              backgroundColor: "white",
              opacity: 0.9,
              left: "56%",
              top: "42%",
              transform: "translate(-50%, -50%)"
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  )
}
