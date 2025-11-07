"use client"

import HeroSection from "@/components/HeroSection"
import { motion } from "framer-motion"

export default function HomePage() {
  return (
    <div className="section">
      <HeroSection />
      
      {/* Intro Paragraph */}
      <motion.section 
        className="mx-auto mt-16 max-w-3xl text-center px-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <p className="text-lg text-white/80 leading-relaxed">
          I love designing systems that blend creativity with technology — from AI-driven tools to real-time, responsive user interfaces. Having completed my degree in Information Technology, I'm now focused on applying my skills to real-world software projects and contributing to innovative teams that turn ideas into impactful solutions.
        </p>
      </motion.section>

      {/* Optional Line */}
      <motion.section
        className="mx-auto mt-12 mb-16 max-w-2xl text-center px-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <p className="text-white/60 text-base italic">
          Currently exploring AI prompting, automation, and modern web frameworks to craft smarter, faster, and more adaptive applications.
        </p>
      </motion.section>

      {/* Feature Grid */}
      <section className="mx-auto mb-24 grid max-w-5xl grid-cols-1 gap-4 px-6 md:grid-cols-3">
        <motion.div 
          className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white/80"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Modern UI with TailwindCSS and shadcn-style components
        </motion.div>
        <motion.div 
          className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white/80"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          Playful animations with Framer Motion and Lottie
        </motion.div>
        <motion.div 
          className="rounded-2xl border border-white/10 bg-white/5 p-6 text-white/80"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          Dark/Light mode and responsive design
        </motion.div>
      </section>
    </div>
  )
}
