"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { useRef } from "react"
import dynamic from "next/dynamic"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useBlob } from "@/components/BlobAssistant"

const LottieComponent = dynamic(() => import('lottie-react'), { ssr: false })

export interface ProjectCardProps {
  title: string
  description: string
  tech: string[]
  image?: string
  github?: string
  demo?: string
  lottieSrc?: any
}

export default function ProjectCard({ title, description, tech, image, github, demo, lottieSrc }: ProjectCardProps) {
  const blob = useBlob()
  const ref = useRef<HTMLDivElement>(null)
  
  return (
    <motion.div
      ref={ref}
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 30 }}
      viewport={{ once: true }}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      onHoverStart={() => {
        const r = ref.current?.getBoundingClientRect()
        if (r) blob.setHoverTarget(r.left + r.width / 2, r.top + r.height / 2)
        blob.curious()
      }}
      onHoverEnd={() => { blob.clearHoverTarget(); blob.idle() }}
      className="group relative bg-[#12121a]/70 backdrop-blur-lg rounded-2xl shadow-lg overflow-hidden hover:shadow-purple-500/20 transition-all duration-300"
    >
      <div className="relative aspect-video overflow-hidden">
        {lottieSrc ? (
          <div className="w-full h-full">
            <LottieComponent
              animationData={lottieSrc}
              loop={true}
              className="w-full h-full object-cover"
            />
          </div>
        ) : image ? (
          <Image
            src={image}
            alt={title}
            width={600}
            height={340}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="h-full w-full bg-radial-glow" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <h3 className="text-xl font-semibold mb-2 group-hover:text-purple-400 transition-colors">{title}</h3>
        <p className="text-sm text-gray-300 mb-3 line-clamp-2">{description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {tech.map((item, index) => (
            <span
              key={index}
              className="text-xs px-2 py-1 rounded-full bg-purple-500/20 text-purple-300 backdrop-blur-sm"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="flex gap-3">
          {github && (
            <Link href={github} target="_blank">
              <Button variant="secondary" size="sm" className="hover:bg-purple-500/20">
                Source Code
              </Button>
            </Link>
          )}
          {demo && (
            <Link href={demo} target="_blank">
              <Button variant="primary" size="sm" className="bg-purple-600 hover:bg-purple-700">
                View Project
              </Button>
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  )
}
