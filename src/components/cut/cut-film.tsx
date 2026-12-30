"use client"

import { useEffect, useRef } from "react"

/** A muted loop that is loaded and runs only while it is on the screen; with "reduce motion" the poster stays, with controls. */
export function CutFilm({ src, poster, label, width = 1920, height = 1080, sound = false }: { src: string; poster: string; label: string; width?: number; height?: number; sound?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const video = ref.current
    if (!video || sound) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true
      return
    }
    const seen = new IntersectionObserver(([entry]) => (entry.isIntersecting ? void video.play().catch(() => undefined) : video.pause()), { threshold: 0.35 })
    seen.observe(video)
    return () => seen.disconnect()
  }, [sound])
  return (
    <video ref={ref} muted={!sound} loop={!sound} controls={sound} playsInline preload="none" poster={poster} width={width} height={height} aria-label={label} className="h-auto w-full">
      <source src={src} type="video/mp4" />
    </video>
  )
}
