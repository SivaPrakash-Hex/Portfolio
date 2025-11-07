"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react"

export default function PageTransitionWrapper({ children }: { children: React.ReactNode }) {
  const [path, setPath] = useState<string>("")
  useEffect(() => {
    const update = () => setPath(window.location.pathname + window.location.search + window.location.hash)
    update()
    const origPush = history.pushState
    const origReplace = history.replaceState
    // @ts-ignore
    history.pushState = function (...args) { origPush.apply(this, args as any); window.dispatchEvent(new Event("locationchange")) }
    // @ts-ignore
    history.replaceState = function (...args) { origReplace.apply(this, args as any); window.dispatchEvent(new Event("locationchange")) }
    window.addEventListener("popstate", update)
    window.addEventListener("locationchange", update)
    return () => {
      history.pushState = origPush
      history.replaceState = origReplace
      window.removeEventListener("popstate", update)
      window.removeEventListener("locationchange", update)
    }
  }, [])
  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={path || "init"}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="container-padding mx-auto max-w-5xl"
      >
        {children}
      </motion.main>
    </AnimatePresence>
  )
}
