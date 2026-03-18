"use client"

import { Phone } from "lucide-react"

export function TopBar() {
  return (
    <div className="bg-emergency text-emergency-foreground py-2.5 px-4">
      <div className="container mx-auto flex items-center justify-center gap-3 text-sm font-semibold">
        <span className="flex items-center gap-2">
          <span className="animate-pulse">🚨</span>
          <span>Urgencias 24hs</span>
        </span>
        <span className="hidden sm:inline">|</span>
        <a 
          href="tel:+5491112345678" 
          className="flex items-center gap-1.5 hover:underline underline-offset-2"
        >
          <Phone className="size-4" />
          <span>(011) 1234-5678</span>
        </a>
      </div>
    </div>
  )
}
