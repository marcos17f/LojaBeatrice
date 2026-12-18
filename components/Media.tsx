"use client"

import { useEffect, useRef } from "react"

// Foto ou vídeo da peça. Vídeo só toca enquanto está na tela (economiza dados e bateria).
export default function Media({ src, video, poster, label, className = "", eager = false }: { src?: string; video?: string; poster?: string; label: string; className?: string; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = ref.current
    // com movimento reduzido o vídeo não toca: fica o pôster parado
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.25 })
    io.observe(v)
    return () => io.disconnect()
  }, [video])

  if (video) return <video suppressHydrationWarning ref={ref} className={className} src={video} poster={poster ?? src} muted loop playsInline preload={eager ? "auto" : "metadata"} aria-label={label} />
  if (src) return <img className={className} src={src} alt={label} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} />
  return <div className={`ph ${className}`} role="img" aria-label={label}><span>{label}</span></div>
}
