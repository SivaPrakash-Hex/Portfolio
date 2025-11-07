"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { useRef } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useBlob } from "@/components/BlobAssistant"

export interface ProjectCardProps {
  title: string
  description: string
  tech: string[]
  image?: string
  github?: string
  demo?: string
}

export default function ProjectCard({ title, description, tech, image, github, demo }: ProjectCardProps) {
  const blob = useBlob()
  const ref = useRef<HTMLDivElement>(null)
  return (
    <motion.div
      ref={ref}
      whileHover={{ y: -4 }}
      onHoverStart={() => {
        const r = ref.current?.getBoundingClientRect()
        if (r) blob.setHoverTarget(r.left + r.width / 2, r.top + r.height / 2)
        blob.curious()
      }}
      onHoverEnd={() => { blob.clearHoverTarget(); blob.idle() }}
    >
      <Card className="overflow-hidden">
        {image ? (
          <div className="relative h-40 w-full">
            <Image src={image} alt={title} fill className="object-cover" />
          </div>
        ) : (
          <div className="h-40 w-full bg-radial-glow" />
        )}
        <CardHeader>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <p className="mt-1 text-sm text-white/70">{description}</p>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex flex-wrap gap-2">
            {tech.map(t => (
              <span key={t} className="rounded-full bg-white/10 px-2 py-1 text-xs text-white/80">{t}</span>
            ))}
          </div>
          <div className="flex gap-2">
            {github && (
              <Link href={github} target="_blank"><Button variant="secondary" size="sm">GitHub</Button></Link>
            )}
            {demo && (
              <Link href={demo} target="_blank"><Button variant="primary" size="sm">Live Demo</Button></Link>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
