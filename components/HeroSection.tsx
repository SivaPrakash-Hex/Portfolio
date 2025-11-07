"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { useBlob } from "@/components/BlobAssistant"

export type HeroState = "idle" | "hover" | "success"

export default function HeroSection({ state = "idle" }: { state?: HeroState }) {
  const blob = useBlob()
  return (
    <section className="relative mx-auto mt-6 w-full max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-b from-[#0a0b33] via-[#10143f] to-[#000] px-6 py-16 md:px-12 md:py-24">
      {/* Decorative particles */}
      <Particles />

      {/* Main copy */}
      <div className="relative z-20 mx-auto max-w-4xl text-center text-white">
        <motion.h1
          className="text-4xl font-bold leading-tight md:text-6xl"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Building Intelligent, Scalable, and User-Focused Digital Experiences
        </motion.h1>
        <motion.p
          className="mx-auto mt-6 max-w-3xl text-lg text-white/85"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.05 }}
        >
          I'm Shiva Prakash, a software developer passionate about creating interactive and intelligent web applications powered by AI, APIs, and modern front-end technologies.
        </motion.p>
        <motion.div
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        >
          <Link href="/projects">
            <Button
              size="lg"
              variant="secondary"
              className="text-base"
              onMouseEnter={() => blob.hoverProject()}
              onFocus={() => blob.hoverProject()}
              onMouseLeave={() => blob.idle()}
            >
              View My Projects
            </Button>
          </Link>
          <Link href="/about">
            <Button
              size="lg"
              className="text-base"
              onMouseEnter={() => blob.smile()}
              onFocus={() => blob.smile()}
              onMouseLeave={() => blob.idle()}
            >
              About Me
            </Button>
          </Link>
        </motion.div>
      </div>

      {/* Companions are managed by MascotManager */}
    </section>
  )
}

function Particles() {
  const dots = Array.from({ length: 18 })
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0">
      {dots.map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-[3px] w-[3px] rounded-full"
          style={{
            left: `${(i * 97) % 100}%`,
            top: `${(i * 53) % 100}%`,
            background: "radial-gradient(circle, rgba(255,255,255,0.9), rgba(255,255,255,0))",
            filter: "blur(0.5px)",
          }}
          animate={{ opacity: [0.1, 0.7, 0.1] }}
          transition={{ duration: 6 + (i % 5), repeat: Infinity, ease: "easeInOut", delay: (i % 7) * 0.3 }}
        />
      ))}

      {/* soft corner glows */}
      <motion.div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-fuchsia-500/20 blur-3xl" animate={{ opacity: [0.2, 0.35, 0.2] }} transition={{ duration: 10, repeat: Infinity }} />
      <motion.div className="absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-sky-500/20 blur-3xl" animate={{ opacity: [0.2, 0.35, 0.2] }} transition={{ duration: 10, delay: 1, repeat: Infinity }} />
    </div>
  )
}
