"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface SwitchProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean
  onChange?: (checked: boolean) => void
}

export function Switch({ checked, onChange, className, ...props }: SwitchProps) {
  const [isOn, setIsOn] = React.useState(!!checked)
  React.useEffect(() => { if (typeof checked === 'boolean') setIsOn(checked) }, [checked])
  function toggle() {
    const next = !isOn
    setIsOn(next)
    onChange?.(next)
  }
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      onClick={toggle}
      className={cn("relative inline-flex h-6 w-11 items-center rounded-full transition-colors", isOn ? "bg-brand-600" : "bg-white/20", className)}
      {...props}
    >
      <span className={cn("inline-block h-5 w-5 transform rounded-full bg-white transition-transform", isOn ? "translate-x-5" : "translate-x-1")} />
    </button>
  )
}
