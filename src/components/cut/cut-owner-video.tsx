"use client"

import { Play } from "lucide-react"
import { OWNER_VIDEO } from "@/lib/cut-release"
import { cutStory } from "@/lib/cut-story"
import type { Language } from "@/lib/i18n-config"

const TITLE: Record<Language, string> = {
  en: "Vladimir about LinArt Cut",
  de: "Vladimir über LinArt Cut",
  ru: "Владимир о LinArt Cut",
}

/**
 * The video in which Vladimir speaks himself. Nothing at all while OWNER_VIDEO (cut-release.ts) has no address. A video file plays here, only after
 * a click and with sound; an address on YouTube opens in a new tab, so nothing is asked from YouTube before the click.
 */
export function CutOwnerVideo({ language }: { language: Language }) {
  const own = OWNER_VIDEO.address[language], src = own || OWNER_VIDEO.address.ru
  if (!src) return null
  const note = !own && language !== "ru" ? ` (${cutStory(language).inRussian})` : ""
  const file = /^(?:\/|https:\/\/)[^\s?#]+\.(?:mp4|webm)$/.test(src)
  return (
    <section data-testid="cut-owner-video" className="space-y-5">
      <h2 className="text-center text-3xl font-bold tracking-tight text-white md:text-4xl">
        {TITLE[language]}
        {note && <span className="text-xl font-normal text-gray-400">{note}</span>}
      </h2>
      {file ? (
        // upright or wide: the height is limited, the width follows
        <video src={src} poster={OWNER_VIDEO.poster || undefined} controls preload="metadata" playsInline aria-label={TITLE[language]} className="mx-auto max-h-[75vh] max-w-full rounded-xl border border-white/10 bg-black" />
      ) : (
        <a href={src} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className="group relative mx-auto flex min-h-40 max-w-3xl items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#141414] transition hover:border-[#d8b26a]/60">
          {/* eslint-disable-next-line @next/next/no-img-element -- size unknown until the video is there */}
          {OWNER_VIDEO.poster && <img src={OWNER_VIDEO.poster} alt="" className="max-h-[75vh] w-full object-cover" />}
          <span className="absolute inline-flex items-center gap-3 rounded-xl bg-[#d8b26a] px-6 py-4 text-lg font-semibold text-[#1a1409] transition group-hover:bg-[#e7c88a]">
            <Play className="h-5 w-5" aria-hidden />
            {cutStory(language).watch}
          </span>
        </a>
      )}
    </section>
  )
}
