"use client"

"use client"

import PageTransitionWrapper from "@/components/PageTransitionWrapper"
import PlanetManager from "@/components/PlanetManager"

export default function ClientBody({ children }: { children: React.ReactNode }) {
  return (
    <div className="pt-20">
      <PlanetManager />
      <PageTransitionWrapper>{children}</PageTransitionWrapper>
    </div>
  )
}
