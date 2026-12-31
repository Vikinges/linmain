"use client"

import { useState } from "react"
import { Play } from "lucide-react"
import { OWNER_VIDEO } from "@/lib/cut-release"
import { cutStory } from "@/lib/cut-story"
import type { Language } from "@/lib/i18n-config"

const WORDS: Record<Language, { title: string; play: string; note: string }> = {
  en: { title: "New Year's greeting from Vladimir", play: "Watch the video", note: "The video loads from YouTube only after you click." },
  de: { title: "Neujahrsgruß von Vladimir", play: "Video ansehen", note: "Das Video wird erst nach dem Klick von YouTube geladen." },
  ru: { title: "Новогоднее поздравление от Владимира", play: "Смотреть видео", note: "Видео загружается с YouTube только после нажатия." },
}

/**
 * The video in which Vladimir speaks himself, in the opening. Nothing at all while OWNER_VIDEO (cut-release.ts) has no address.
 * YouTube plays here on the page (youtube-nocookie.com), and nothing is asked from YouTube before the click. The poster is our own file.
 */
export function CutOwnerVideo({ language }: { language: Language }) {
  const [playing, setPlaying] = useState(false)
  const own = OWNER_VIDEO.address[language], src = own || OWNER_VIDEO.address.ru
  const id = src.match(/(?:youtu\.be\/|[?&]v=)([A-Za-z0-9_-]{11})/)?.[1]
  if (!id) return null
  const w = WORDS[language]
  const russian = !own && language !== "ru"
  return (
    <figure data-testid="cut-owner-video" className="space-y-2">
      <div className="relative aspect-video overflow-hidden rounded-xl border border-[#d8b26a]/40 bg-black shadow-xl shadow-black/40">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&hl=${language}${russian ? "&cc_load_policy=1" : ""}`}
            title={w.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`${w.play}: ${w.title}`} className="group absolute inset-0 h-full w-full cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#d8b26a]">
            {/* eslint-disable-next-line @next/next/no-img-element -- one small file of our own */}
            <img src={OWNER_VIDEO.poster} alt="" width={1280} height={720} className="h-full w-full object-cover" />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-lg bg-[#d8b26a] px-4 py-2.5 font-semibold text-[#1a1409] transition group-hover:bg-[#e7c88a]">
              <Play className="h-4 w-4 fill-current" aria-hidden />
              {w.play}
            </span>
          </button>
        )}
      </div>
      <figcaption className="text-sm text-gray-300">
        <span className="font-semibold text-white">{w.title}</span>
        {russian && ` (${cutStory(language).inRussian})`}
        <span className="block text-gray-400">{w.note}</span>
      </figcaption>
    </figure>
  )
}
