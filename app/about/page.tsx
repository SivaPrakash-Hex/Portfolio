"use client"

import { motion } from "framer-motion"
import { useBlob } from "@/components/BlobAssistant"

export default function AboutPage() {
  const blob = useBlob()

  return (
    <div className="section min-h-screen px-6 py-16">
      <motion.div 
        className="mx-auto max-w-6xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Title */}
        <motion.h1
          className="mb-12 text-center text-4xl font-bold text-white md:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h1>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          {/* Left column - Blob/Animation */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            onMouseEnter={() => blob.smile()}
            onMouseLeave={() => blob.idle()}
          >
            <div className="h-72 w-72 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 blur-3xl" />
          </motion.div>

          {/* Right column - Content */}
          <div className="flex flex-col gap-6">
            <motion.p
              className="text-lg text-white/90"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Hi, I'm Shiva Prakash, a passionate developer driven by curiosity and the desire to build meaningful digital experiences. I enjoy developing web applications that combine intelligence, efficiency, and design — whether it's integrating AI features, connecting APIs, or crafting smooth user interfaces.
            </motion.p>

            <motion.p
              className="text-lg text-white/80"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Over time, I've worked on projects that taught me how to turn creative concepts into working, real-time systems. I believe in writing clean, scalable code and continuously learning emerging technologies to stay ahead in the evolving tech landscape.
            </motion.p>

            <motion.p
              className="text-lg text-white/90"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              As I begin my professional journey, I'm looking to join a team where I can contribute my ideas, grow as a developer, and help build software that makes a difference.
            </motion.p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}