"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import type { MouseEvent } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, Bug, Captions, Check, Code2, Copy, Heart, Languages, Mail, Megaphone, Palette, Play, Rotate3d, Smartphone, Type, UserRound, X } from "lucide-react"
import { BrandMark } from "@/components/brand/brand-mark"
import { CutDownloadButton } from "@/components/cut/cut-download-button"
import { CutGallery } from "@/components/cut/cut-gallery"
import { CutLockup } from "@/components/cut/cut-lockup"
import { CUT_LICENCE, REPO_URL, SUPPORT_URL } from "@/lib/cut-links"
import { CUT_DETAILS, CUT_LINKS, CUT_NAMING_LINE, CUT_OPENING, CUT_OTHER_WORK, cutStory } from "@/lib/cut-story"
import type { CutRelease } from "@/lib/cut"
import type { Language } from "@/lib/i18n-config"

const MORE_ICONS = [Captions, Type, Palette, Rotate3d, Smartphone, Languages] as const
const HELP_ICONS = [Play, Bug, Megaphone, Heart] as const
const PAGE_URL = "https://linart.club/cut"

const frame = "overflow-hidden rounded-xl border border-white/10 bg-[#141414]"
const quiet = "inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold text-gray-100 transition hover:border-[#d8b26a] hover:bg-[#d8b26a]/10"
const heading = "text-balance text-3xl font-bold tracking-tight text-white md:text-4xl"

/** The line of the logo: a pencil stroke that ends in Alpine peaks. It draws itself once and is the upper edge of what stands below. */
function PeakLine() {
  const still = useReducedMotion()
  return (
    <svg viewBox="0 0 1152 96" preserveAspectRatio="xMaxYMax slice" className="-mb-px block h-16 w-full md:h-24" aria-hidden>
      <motion.path
        d="M0 94H842L878 58 894 74 926 14 956 65 970 51 998 94H1152"
        fill="none"
        stroke="#d8b26a"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={still ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: still ? 0 : 1.8, ease: [0.4, 0, 0.2, 1] }}
      />
    </svg>
  )
}

function SourceButton({ language }: { language: Language }) {
  const t = cutStory(language)
  if (!REPO_URL) {
    return (
      <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-gray-300">
        <Code2 className="h-4 w-4" aria-hidden />
        {t.sourceSoon}
      </span>
    )
  }
  return (
    <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className={quiet}>
      <Code2 className="h-4 w-4 text-[#d8b26a]" aria-hidden />
      {t.source}
    </a>
  )
}

const inline = "rounded-sm text-white underline decoration-[#d8b26a] decoration-2 underline-offset-4 transition hover:text-[#e7c88a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8b26a]"

/** Opens the chat of this site (the AI consultant plugin, a button inside its shadow root). Without it the link leads to its page. */
function openConsultant(event: MouseEvent) {
  const button = document.querySelector("[data-linart-widget]")?.shadowRoot?.querySelector<HTMLButtonElement>(".lac-btn")
  if (!button) return
  event.preventDefault()
  button.click()
}

/** "… [words](key) …" -> text with links to CUT_LINKS. */
function withLinks(text: string, language: Language) {
  return text.split(/(\[[^\]]+\]\(\w+\))/).map((part, index) => {
    const [, words, key] = /^\[(.+)\]\((\w+)\)$/.exec(part) || []
    const href = key && CUT_LINKS[key]?.(language)
    if (!href) return words || part
    if (href.startsWith("/"))
      return (
        <Link key={index} href={href} className={inline}>
          {words}
        </Link>
      )
    return (
      <a key={index} href={href} target="_blank" rel="noopener" onClick={key === "consultant" ? openConsultant : undefined} className={inline}>
        {words}
      </a>
    )
  })
}

function CopyLink({ language }: { language: Language }) {
  const t = cutStory(language)
  const [done, setDone] = useState(false)
  const copy = () =>
    navigator.clipboard?.writeText(PAGE_URL).then(
      () => {
        setDone(true)
        setTimeout(() => setDone(false), 2500)
      },
      () => undefined,
    )
  return (
    <button type="button" onClick={copy} className={quiet}>
      {done ? <Check className="h-4 w-4 text-[#d8b26a]" aria-hidden /> : <Copy className="h-4 w-4 text-[#d8b26a]" aria-hidden />}
      <span aria-live="polite">{done ? t.copied : t.copy}</span>
    </button>
  )
}

type Props = {
  language: Language
  /** null = nothing published yet: the page says "coming soon" by itself. */
  release: CutRelease | null
  /** Words of the owner from the block editor; an empty one falls back to the text in cut-story.ts. */
  title?: string
  lead?: string
  whyHtml?: string
  /** As the opening of /cut: the title is the h1, and what the page tells further down is left out here. */
  opening?: boolean
}

/** Why LinArt Cut is free, told by the one who made it. */
export function CutStory({ language, release, title, lead, whyHtml, opening = false }: Props) {
  const t = cutStory(language)
  const Title = opening ? "h1" : "h2"
  const Sub = opening ? "h2" : "h3"
  const Item = opening ? "h3" : "h4"
  const later = CUT_LICENCE === "codeLater"
  const helpActions = [
    opening ? null : (
      <Link key="page" href="/cut" className={quiet}>
        {t.toPage}
        <ArrowRight className="h-4 w-4 text-[#d8b26a]" aria-hidden />
      </Link>
    ),
    <a key="mail" href="mailto:vladimir@linart.club?subject=LinArt%20Cut" className={quiet}>
      <Mail className="h-4 w-4 text-[#d8b26a]" aria-hidden />
      {t.mail}
    </a>,
    <CopyLink key="copy" language={language} />,
    <a key="donate" href={SUPPORT_URL} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className={quiet}>
      <Heart className="h-4 w-4 text-[#d8b26a]" aria-hidden />
      {t.donate}
    </a>,
  ]

  return (
    <div className="mx-auto max-w-6xl space-y-20 md:space-y-28">
      <div>
        <div className="grid gap-x-12 gap-y-7 lg:grid-cols-[1.35fr_1fr] lg:items-end">
          <div className="space-y-6">
            <CutLockup className="h-auto w-56 md:w-72" />
            <Title className="text-balance text-4xl font-bold leading-[1.08] tracking-tight text-white md:text-6xl">{title || t.title}</Title>
          </div>
          <div className="space-y-6">
            <p className="text-sm font-medium text-[#e7c88a]">{t.badge}</p>
            <p className="text-pretty text-lg leading-relaxed text-gray-300">{lead || t.lead}</p>
            <CutDownloadButton release={release} language={language} align="start" />
          </div>
        </div>
        <PeakLine />
        <div className="overflow-hidden rounded-b-xl border-x border-b border-white/10 bg-[#141414] shadow-2xl shadow-black/50">
          <Image src={CUT_OPENING.src} alt={CUT_OPENING.alt[language]} width={1920} height={1080} sizes="(min-width: 1152px) 1120px, 100vw" priority={opening} className="h-auto w-full" />
        </div>
      </div>

      <div className="space-y-10">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div className="space-y-6">
            <Sub className={heading}>{t.whyTitle}</Sub>
            {whyHtml ? (
              <div className="space-y-5 text-pretty text-lg leading-relaxed text-gray-200" dangerouslySetInnerHTML={{ __html: whyHtml }} />
            ) : (
              <div className="space-y-5 text-pretty text-lg leading-relaxed text-gray-200">
                {t.why.map((text) => (
                  <p key={text}>{withLinks(text, language)}</p>
                ))}
              </div>
            )}
            <p className="border-l-2 border-[#d8b26a] pl-4">
              <span className="block text-xl font-semibold text-white">Vladimir Linartas</span>
              <span className="text-gray-400">{t.signRole}</span>
            </p>
          </div>
          <div className="flex flex-col rounded-xl border border-white/10 bg-[#171614] p-6 md:p-8">
            <Sub className="text-lg font-semibold text-gray-300">{t.factsTitle}</Sub>
            <dl className="flex flex-1 flex-col divide-y divide-white/10">
              {t.facts.map(([value, text], index) => (
                <div key={value} className="flex flex-1 flex-col justify-center py-4">
                  <dt className={`font-bold tracking-tight text-[#e7c88a] ${index ? "text-2xl" : "text-6xl"}`}>{value}</dt>
                  <dd className="mt-1 text-gray-300">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="grid gap-4 border-t border-white/10 pt-6">
          <Item className="text-xl font-semibold text-white">{t.worksTitle}</Item>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CUT_OTHER_WORK.map((work) => (
              <li key={work.href}>
                <Link href={work.href} className="flex h-full items-start gap-3 rounded-lg border border-white/15 bg-white/[0.03] p-4 transition hover:border-[#d8b26a]/60 hover:bg-white/[0.07]">
                  <BrandMark logo={work.logo} size={36} />
                  <span className="min-w-0 text-sm leading-snug text-gray-300">
                    <span className="mb-0.5 block text-base font-semibold text-white">{work.name[language]}</span>
                    {work.text[language]}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="space-y-8">
        <Sub className={heading}>{t.giftsTitle}</Sub>
        <ul className="grid gap-5 md:grid-cols-6">
          {t.gifts.map(([name, text], index) => {
            const picture = CUT_DETAILS[index]
            return (
              <li key={name} className={`flex flex-col ${frame} ${index === 0 ? "md:col-span-6 lg:col-span-4" : index === 1 ? "md:col-span-6 lg:col-span-2" : "md:col-span-2"}`}>
                <Image src={picture.src} alt="" width={picture.width} height={picture.height} sizes={index === 0 ? "(min-width: 1024px) 740px, 100vw" : "(min-width: 768px) 370px, 100vw"} loading="lazy" className={`w-full border-b border-white/10 object-cover ${index < 2 ? "h-52 object-right-top sm:h-60" : "aspect-video"}`} />
                <div className="space-y-1.5 p-5">
                  <Item className="text-lg font-semibold text-white">{name}</Item>
                  <p className="text-pretty leading-relaxed text-gray-300">{text}</p>
                </div>
              </li>
            )
          })}
        </ul>
        {!opening && (
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.moreGifts.map(([name, text], index) => {
              const Icon = MORE_ICONS[index]
              return (
                <li key={name} className="flex gap-4">
                  <Icon className="mt-0.5 h-6 w-6 shrink-0 text-[#d8b26a]" aria-hidden />
                  <p className="text-gray-300">
                    <span className="block font-semibold text-white">{name}</span>
                    {text}
                  </p>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      <div className="space-y-8">
        <Sub className={heading}>{t.galleryTitle}</Sub>
        <CutGallery language={language} />
      </div>

      <div className="space-y-8">
        <div className="max-w-3xl space-y-3">
          <Sub className={heading}>{t.openTitle}</Sub>
          <p className="text-pretty text-lg leading-relaxed text-gray-300">{t.openLead}</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          {([
            [t.userTitle, t.user, later ? Check : UserRound],
            [t.devTitle, t.dev, later ? X : Code2],
          ] as const).map(([name, rows, Icon]) => (
            <div key={name} className={`flex flex-col p-6 md:p-8 ${frame}`}>
              <Item className="flex items-center gap-3 text-xl font-semibold text-white">
                <Icon className="h-6 w-6 shrink-0 text-[#d8b26a]" aria-hidden />
                {name}
              </Item>
              <dl className="mt-3 flex flex-1 flex-col divide-y divide-white/10">
                {rows.map(([label, text]) => (
                  <div key={label} className="flex flex-1 flex-col justify-center py-4 last:pb-0">
                    <dt className="font-semibold text-white">{label}</dt>
                    <dd className="mt-0.5 text-pretty leading-relaxed text-gray-300">{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
          <div className="flex flex-col gap-4 rounded-xl border border-[#d8b26a]/40 bg-[#d8b26a]/[0.07] p-6 md:p-8 lg:col-span-2 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <p className={CUT_LICENCE === "gpl" ? "text-gray-300" : "text-pretty text-lg font-medium text-white"}>{t.naming}</p>
              {CUT_LICENCE === "gpl" && (
                <p lang="en" className="font-mono text-sm leading-relaxed text-[#e7c88a] md:text-base">
                  {CUT_NAMING_LINE}
                </p>
              )}
            </div>
            {!later && (
              <div className="shrink-0">
                <SourceButton language={language} />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <div className="space-y-3">
          <Sub className={heading}>{t.helpTitle}</Sub>
          <p className="text-lg text-gray-300">{t.helpLead}</p>
        </div>
        <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {t.help.map(([name, text], index) => {
            const Icon = HELP_ICONS[index]
            return (
              <li key={name} className="flex flex-col gap-4 border-t border-white/15 pt-5">
                <div className="flex-1 space-y-2">
                  <Icon className="h-6 w-6 text-[#d8b26a]" aria-hidden />
                  <Item className="text-lg font-semibold text-white">{name}</Item>
                  <p className="text-pretty leading-relaxed text-gray-300">{text}</p>
                </div>
                {index === t.help.length - 1 && <p className="font-medium text-[#e7c88a]">{t.thanks}</p>}
                {helpActions[index] && <div>{helpActions[index]}</div>}
              </li>
            )
          })}
        </ul>
      </div>

      {!opening && (
        <div>
          <PeakLine />
          <div className="grid gap-6 rounded-b-xl border-x border-b border-white/10 bg-[#171614] p-6 md:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="space-y-3">
              <Sub className={heading}>{t.endTitle}</Sub>
              <p className="text-lg text-[#e7c88a]">{t.thanks}</p>
            </div>
            <CutDownloadButton release={release} language={language} align="start" />
          </div>
        </div>
      )}
    </div>
  )
}
