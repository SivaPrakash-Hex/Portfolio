"use client"

import dynamic from 'next/dynamic'

const Planet = dynamic(() => import('./Planet'), { ssr: false })

export default function PlanetManager() {
  return (
    <div className="fixed top-8 right-8 z-50">
      <Planet />
    </div>
  )
}
