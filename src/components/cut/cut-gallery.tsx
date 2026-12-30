"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"
import type { KeyboardEvent } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react"
import { CUT_GALLERY, cutStory } from "@/lib/cut-story"
import type { Language } from "@/lib/i18n-config"

const round = "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition hover:border-[#d8b26a] hover:text-[#e7c88a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8b26a]"

/**
 * One row of pictures the browser itself scrolls and snaps, so a finger swipe needs no code. `index` is the picture in view;
 * it follows the finger, and the row follows it when a button or a key changes it.
 */
function Strip({ language, index, onIndex, sizes, onOpen, whole = false }: { language: Language; index: number; onIndex: (index: number) => void; sizes: string; onOpen?: () => void; whole?: boolean }) {
  const row = useRef<HTMLUListElement>(null)
  const seen = useRef(-1)
  const enlarge = cutStory(language).gallery.enlarge

  useEffect(() => {
    const el = row.current
    if (!el || seen.current === index) return
    const first = seen.current === -1
    seen.current = index
    const still = first || window.matchMedia("(prefers-reduced-motion: reduce)").matches
    el.scrollTo({ left: index * el.clientWidth, behavior: still ? "instant" : "smooth" })
  }, [index])

  // The picture counts once the row has come to rest: on the way past others nothing changes.
  useEffect(() => {
    const el = row.current
    if (!el) return
    let timer: ReturnType<typeof setTimeout>
    const settle = () => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        const now = Math.round(el.scrollLeft / Math.max(el.clientWidth, 1))
        if (now === seen.current) return
        seen.current = now
        onIndex(now)
      }, 90)
    }
    const size = new ResizeObserver(() => el.scrollTo({ left: Math.max(seen.current, 0) * el.clientWidth, behavior: "instant" }))
    el.addEventListener("scroll", settle, { passive: true })
    size.observe(el)
    return () => {
      clearTimeout(timer)
      el.removeEventListener("scroll", settle)
      size.disconnect()
    }
  }, [onIndex])

  return (
    <ul ref={row} className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {CUT_GALLERY.map((picture, i) => {
        const image = <Image src={picture.src} alt={picture.alt[language]} width={picture.width} height={picture.height} sizes={sizes} loading="lazy" className={whole ? "mx-auto h-auto max-h-[calc(100dvh-11rem)] w-auto max-w-full" : "h-auto w-full"} />
        return (
          <li key={picture.src} inert={i !== index} className="flex w-full shrink-0 snap-center items-center justify-center">
            {onOpen ? (
              <button type="button" onClick={onOpen} aria-label={`${picture.alt[language]}. ${enlarge}`} className="block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#d8b26a]">
                {image}
              </button>
            ) : (
              image
            )}
          </li>
        )
      })}
    </ul>
  )
}

/** Large picture, small pictures below, full screen on a click. Arrow keys, swipe and buttons do the same. */
export function CutGallery({ language }: { language: Language }) {
  const t = cutStory(language).gallery
  const all = CUT_GALLERY.length
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const enlarge = useRef<HTMLButtonElement>(null)
  const thumbs = useRef<HTMLDivElement>(null)
  const step = useCallback((by: number) => setIndex((now) => (now + by + all) % all), [all])

  const onKeyDown = (event: KeyboardEvent) => {
    const by = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0
    if (!by) return
    event.preventDefault()
    event.stopPropagation() // the full screen is a child of the carousel for React: one key, one step
    step(by)
  }

  // Keeps the small picture of the current one in sight, without moving the page.
  useEffect(() => {
    const box = thumbs.current
    const item = box?.children[index] as HTMLElement | undefined
    if (box && item) box.scrollTo({ left: item.offsetLeft - (box.clientWidth - item.clientWidth) / 2, behavior: "smooth" })
  }, [index])

  const caption = CUT_GALLERY[index].caption[language]

  return (
    <div role="group" aria-roledescription="carousel" aria-label={t.label} onKeyDown={onKeyDown} className="space-y-4">
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#141414] shadow-2xl shadow-black/50">
        {/* While the full screen is open its own row leads. */}
        {!open ? <Strip language={language} index={index} onIndex={setIndex} sizes="(min-width: 1152px) 1120px, 100vw" onOpen={() => setOpen(true)} /> : <div className="aspect-video" />}
        <div className="flex flex-wrap items-center gap-3 border-t border-white/10 px-3 py-3 sm:px-5">
          <p aria-live="polite" className="flex min-h-10 basis-full items-center text-sm leading-snug text-gray-200 sm:min-h-0 sm:flex-1 sm:basis-0 sm:text-base">
            <span className="sr-only">{t.of(index + 1, all)}: </span>
            {caption}
          </p>
          <span aria-hidden className="flex-1 text-sm tabular-nums text-gray-400 sm:flex-none">
            {index + 1} / {all}
          </span>
          <button type="button" onClick={() => step(-1)} aria-label={t.previous} className={round}>
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <button type="button" onClick={() => step(1)} aria-label={t.next} className={round}>
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
          <button ref={enlarge} type="button" onClick={() => setOpen(true)} aria-label={t.enlarge} title={t.enlarge} className={`${round}`}>
            <Maximize2 className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>

      <div ref={thumbs} className="relative flex gap-3 overflow-x-auto p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {CUT_GALLERY.map((picture, i) => (
          <button
            key={picture.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={t.show(i + 1)}
            aria-current={i === index}
            className={`min-w-28 flex-1 overflow-hidden rounded-lg border-2 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8b26a] ${i === index ? "border-[#d8b26a]" : "border-transparent opacity-60 hover:opacity-100"}`}
          >
            <Image src={picture.src} alt="" width={picture.width} height={picture.height} sizes="160px" loading="lazy" className="h-auto w-full" />
          </button>
        ))}
      </div>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[90] bg-black/95" />
          <Dialog.Content
            onKeyDown={onKeyDown}
            onCloseAutoFocus={(event) => {
              event.preventDefault()
              enlarge.current?.focus()
            }}
             aria-describedby={undefined}
            className="fixed inset-0 z-[91] flex flex-col justify-center outline-none"
          >
            <Dialog.Title className="sr-only">{t.label}</Dialog.Title>
            <Dialog.Close aria-label={t.close} title={t.close} className={`${round} absolute right-4 top-4 z-10`}>
              <X className="h-5 w-5" aria-hidden />
            </Dialog.Close>
            <Strip language={language} index={index} onIndex={setIndex} sizes="100vw" whole />
            <div className="mx-auto flex w-full max-w-4xl items-center gap-4 px-4 pt-4">
              <button type="button" onClick={() => step(-1)} aria-label={t.previous} className={round}>
                <ChevronLeft className="h-5 w-5" aria-hidden />
              </button>
              <p aria-live="polite" className="flex-1 text-center text-gray-200">
                <span className="sr-only">{t.of(index + 1, all)}: </span>
                {caption}
              </p>
              <button type="button" onClick={() => step(1)} aria-label={t.next} className={round}>
                <ChevronRight className="h-5 w-5" aria-hidden />
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  )
}
