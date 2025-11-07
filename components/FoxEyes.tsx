"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface FoxEyesProps {
  targetX: number
  targetY: number
  mascotRect?: DOMRect
  mood?: string
}

export default function FoxEyes({ targetX, targetY, mascotRect, mood = "idle" }: FoxEyesProps) {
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
  const maxShift = 3
  const lookX = (dx / len) * maxShift
  const lookY = (dy / len) * maxShift

  const eyeScaleY = blink || mood === "hide" ? 0.1 : 1

  // Fox-specific positioning based on the low-poly style
  // Eyes are on the orange face, below the ears, centered
  const leftEyeX = "47%"  
  const leftEyeY = "54%"
  const rightEyeX = "53%"
  const rightEyeY = "54%"
  
  const eyeSize = 7
  const pupilSize = 4

  return (
    <div className="absolute inset-0 pointer-events-none">
      {/* Left Eye */}
      <motion.div
        className="absolute"
        style={{
          width: eyeSize,
          height: eyeSize,
          borderRadius: "50%",
          backgroundColor: "#1a1a1a",
          left: leftEyeX,
          top: leftEyeY,
          transform: "translate(-50%, -50%)",
          boxShadow: "0 1px 2px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.3)"
        }}
        animate={{ scaleY: eyeScaleY }}
        transition={{ duration: 0.1 }}
      >
        <motion.div
          className="absolute"
          style={{
            width: pupilSize,
            height: pupilSize,
            borderRadius: "50%",
            backgroundColor: "#000000",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)"
          }}
          animate={{ x: lookX, y: lookY }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          <div
            className="absolute"
            style={{
              width: 3,
              height: 3,
              borderRadius: "50%",
              backgroundColor: "white",
              opacity: 0.9,
              left: "60%",
              top: "35%",
              transform: "translate(-50%, -50%)"
            }}
          />
        </motion.div>
      </motion.div>

      {/* Right Eye */}
      <motion.div
        className="absolute"
        style={{
          width: eyeSize,
          height: eyeSize,
          borderRadius: "50%",
          backgroundColor: "#1a1a1a",
          left: rightEyeX,
          top: rightEyeY,
          transform: "translate(-50%, -50%)",
          boxShadow: "0 1px 2px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.3)"
        }}
        animate={{ scaleY: eyeScaleY }}
        transition={{ duration: 0.1 }}
      >
        <motion.div
          className="absolute"
          style={{
            width: pupilSize,
            height: pupilSize,
            borderRadius: "50%",
            backgroundColor: "#000000",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)"
          }}
          animate={{ x: lookX, y: lookY }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          <div
            className="absolute"
            style={{
              width: 3,
              height: 3,
              borderRadius: "50%",
              backgroundColor: "white",
              opacity: 0.9,
              left: "60%",
              top: "35%",
              transform: "translate(-50%, -50%)"
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  )
}
