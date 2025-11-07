"use client"

import dynamic from 'next/dynamic'

const LottieFox = dynamic(() => import('./LottieFox'), { ssr: false })

export default function MascotManager() {
  return (
    <LottieFox positionClassName="fixed bottom-8 left-8 z-50" />
  )
}
