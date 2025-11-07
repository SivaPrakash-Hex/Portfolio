"use client"

import React, { createContext, useContext, useEffect, useMemo, useState } from "react"
import { ThemeProvider } from "next-themes"

type BlobMood = "idle" | "looking" | "hide" | "success" | "error" | "smile" | "curious"

type BlobContextValue = {
  mood: BlobMood
  pointer: { x: number; y: number }
  focusInput: () => void
  passwordFocus: () => void
  idle: () => void
  submit: (ok: boolean) => void
  hoverProject: () => void
  smile: () => void
  curious: () => void
  hoverTarget: { x: number; y: number } | null
  setHoverTarget: (x: number, y: number) => void
  clearHoverTarget: () => void
}

const BlobContext = createContext<BlobContextValue | null>(null)

export function useBlob() {
  const ctx = useContext(BlobContext)
  if (!ctx) throw new Error("useBlob must be used within BlobProvider")
  return ctx
}

export function BlobProvider({ children }: { children: React.ReactNode }) {
  const [mood, setMood] = useState<BlobMood>("idle")
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.4 })
  const [hoverTarget, setHoverTargetState] = useState<{ x: number; y: number } | null>(null)

  useEffect(() => {
    function onMove(e: MouseEvent) {
      const x = e.clientX / window.innerWidth
      const y = e.clientY / window.innerHeight
      setPointer({ x, y })
    }
    window.addEventListener("mousemove", onMove, { passive: true })
    return () => window.removeEventListener("mousemove", onMove)
  }, [])

  function transient(target: BlobMood, ms = 1200) {
    setMood(target)
    const id = setTimeout(() => setMood("idle"), ms)
    return () => clearTimeout(id)
  }

  const value = useMemo<BlobContextValue>(() => ({
    mood,
    pointer,
    focusInput: () => setMood("looking"),
    passwordFocus: () => setMood("hide"),
    idle: () => setMood("idle"),
    submit: (ok: boolean) => transient(ok ? "success" : "error"),
    hoverProject: () => setMood("looking"),
    smile: () => transient("smile", 1200),
    curious: () => setMood("curious"),
    hoverTarget,
    setHoverTarget: (x: number, y: number) => setHoverTargetState({ x, y }),
    clearHoverTarget: () => setHoverTargetState(null)
  }), [mood, pointer, hoverTarget])

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <BlobContext.Provider value={value}>{children}</BlobContext.Provider>
    </ThemeProvider>
  )
}
