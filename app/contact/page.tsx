"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useBlob } from "@/components/BlobAssistant"

export default function ContactPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
  const blob = useBlob()

  function validate() {
    if (!name || !email || !message) return false
    const ok = /.+@.+\..+/.test(email)
    return ok
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const ok = validate()
    setStatus(ok ? "success" : "error")
    blob.submit(ok)
    if (ok) { setName(""); setEmail(""); setMessage("") }
  }

  return (
    <div className="section">
      <h2 className="text-gradient mb-8 text-3xl font-bold md:text-4xl">Contact</h2>
      <form onSubmit={onSubmit} className="mx-auto max-w-xl space-y-4">
        <div>
          <label className="mb-1 block text-sm text-white/80" htmlFor="name">Name</label>
          <Input id="name" value={name} onFocus={() => blob.smile()} onBlur={() => blob.idle()} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
        </div>
        <div>
          <label className="mb-1 block text-sm text-white/80" htmlFor="email">Email</label>
          <Input id="email" type="email" value={email} onFocus={() => blob.passwordFocus()} onBlur={() => blob.idle()} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div>
          <label className="mb-1 block text-sm text-white/80" htmlFor="message">Message</label>
          <Textarea id="message" value={message} onFocus={() => blob.focusInput()} onBlur={() => blob.idle()} onChange={(e) => setMessage(e.target.value)} placeholder="How can I help?" rows={6} />
        </div>
        <Button type="submit" size="lg">Send</Button>
        {status === "success" && <p className="text-emerald-300">Thanks! I will get back to you soon.</p>}
        {status === "error" && <p className="text-rose-300">Please fill all fields correctly.</p>}
      </form>
    </div>
  )
}
