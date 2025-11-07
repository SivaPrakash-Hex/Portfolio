"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import ThemeToggle from "@/components/ThemeToggle"
import { cn } from "@/lib/utils"
import { useBlob } from "@/components/BlobAssistant"

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" }
]

export default function Navbar() {
  const [path, setPath] = useState("")
  useEffect(() => {
    const update = () => setPath(window.location.pathname)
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
  const blob = useBlob()
  return (
    <div className="fixed top-4 left-0 right-0 z-50 flex justify-center">
      <nav className="glass mx-auto flex h-14 w-[95%] max-w-5xl items-center justify-between rounded-2xl px-4">
        <Link href="/" className="font-semibold text-white/90">Shiva</Link>
        <div className="flex items-center gap-1">
          {links.map(l => (
            <Link key={l.href} href={l.href} onMouseEnter={() => blob.smile()} onMouseLeave={() => blob.idle()} className={cn("rounded-xl px-3 py-2 text-sm text-white/80 hover:text-white transition", path === l.href && "bg-white/10 text-white")}>{l.label}</Link>
          ))}
        </div>
        <ThemeToggle />
      </nav>
    </div>
  )
}
