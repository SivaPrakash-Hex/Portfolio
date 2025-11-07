"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface Particle {
  id: number
  x: number
  y: number
  type: "heart" | "sparkle" | "sweat" | "question"
}

interface MascotParticlesProps {
  mood: string
  trigger: number
}

export default function MascotParticles({ mood, trigger }: MascotParticlesProps) {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    if (trigger === 0) return

    const type =
      mood === "success" || mood === "smile"
        ? Math.random() > 0.5 ? "heart" : "sparkle"
        : mood === "error"
        ? "sweat"
        : mood === "curious"
        ? "question"
        : null

    if (!type) return

    const count = type === "sparkle" ? 6 : type === "heart" ? 3 : 2
    const newParticles: Particle[] = []
    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: Date.now() + i,
        x: (Math.random() - 0.5) * 60,
        y: (Math.random() - 0.5) * 40,
        type
      })
    }
    setParticles(newParticles)

    const timer = setTimeout(() => setParticles([]), 1200)
    return () => clearTimeout(timer)
  }, [trigger, mood])

  return (
    <div className="absolute inset-0 pointer-events-none overflow-visible">
      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute"
            initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
            animate={{
              x: p.x,
              y: p.y - 40,
              scale: [0, 1.2, 1],
              opacity: [0, 1, 0],
              rotate: p.type === "sparkle" ? [0, 180] : 0
            }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            style={{
              left: "50%",
              top: "30%",
              fontSize: p.type === "sparkle" ? "14px" : "20px"
            }}
          >
            {p.type === "heart" && "💖"}
            {p.type === "sparkle" && "✨"}
            {p.type === "sweat" && "💧"}
            {p.type === "question" && "❓"}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
