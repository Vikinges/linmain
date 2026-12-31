"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import type { MouseEvent } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, Bug, Check, ChevronDown, CircleHelp, Code2, Copy, Heart, Mail, Megaphone, Palette, Play, Scissors, Smartphone, Type, UserRound, Waves, X, Youtube } from "lucide-react"
import { BrandMark } from "@/components/brand/brand-mark"
import { CutDownloadButton } from "@/components/cut/cut-download-button"
import { CutFilm } from "@/components/cut/cut-film"
import { CutGallery } from "@/components/cut/cut-gallery"
import { CutLockup } from "@/components/cut/cut-lockup"
import { CutOwnerVideo } from "@/components/cut/cut-owner-video"
import { CutGift } from "@/components/cut/cut-release-sections"
import { firstVersion } from "@/lib/cut-first-version"
import { cutSoon } from "@/lib/cut-soon"
import { releaseWords } from "@/lib/cut-release-words"
import { setupWords } from "@/lib/cut-setup-words"
import { LICENCE } from "@/lib/cut-licence"
import { CHANNEL_URL, filmLink, REPO_URL, SUPPORT_URL } from "@/lib/cut-links"
import { CUT_AGENT_LOOP, CUT_DETAILS, CUT_LINKS, CUT_OPENING, CUT_OTHER_WORK, cutStory } from "@/lib/cut-story"
import type { CutRelease } from "@/lib/cut"
import type { Language } from "@/lib/i18n-config"

const MORE_ICONS = [Scissors, Type, Palette, Waves, Smartphone, CircleHelp] as const
const HELP_ICONS = [Play, Bug, Megaphone, Heart] as const
const PAGE_URL = "https://linart.club/cut"

const frame = "overflow-hidden rounded-xl border border-white/10 bg-[#141414]"
const quiet = "inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold text-gray-100 transition hover:border-[#d8b26a] hover:bg-[#d8b26a]/10"
/** Says above a section whether the program itself or a connected model does the work. */
const doneBy = "inline-block rounded-full border border-[#d8b26a]/60 px-3 py-1 text-sm font-semibold text-[#e7c88a]"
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

const filmLinkStyle = "inline-flex items-center gap-2 font-semibold text-gray-100 underline decoration-transparent underline-offset-4 transition hover:decoration-[#d8b26a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d8b26a]"

/** Link to a published film on YouTube, with a note when it is in Russian for a visitor who reads another language. Nothing without a film. */
export function FilmLink({ id, language, label, className = "" }: { id?: string; language: Language; label?: string; className?: string }) {
  const t = cutStory(language)
  const film = filmLink(id, language)
  if (!film) return null
  return (
    <a href={film.url} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className={`${filmLinkStyle} ${className || "text-sm"}`}>
      <Youtube className="h-4 w-4 shrink-0 text-[#d8b26a]" aria-hidden />
      <span>
        {label ?? t.watch}
        {film.russian && <span className="font-normal text-gray-400"> ({t.inRussian})</span>}
      </span>
    </a>
  )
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
  const first = release ? firstVersion(language) : null
  /** Words while nothing can be downloaded. */
  const soon = release ? null : cutSoon(language)
  const facts = release && !release.updatesItself ? [...t.facts.slice(0, -1), releaseWords(language).noUpdateFact] : t.facts
  const help = soon ? [...soon.help, ...t.help.slice(soon.help.length)] : t.help
  const Title = opening ? "h1" : "h2"
  const Sub = opening ? "h2" : "h3"
  const Item = opening ? "h3" : "h4"
  const helpActions = [
    opening ? (
      soon && (
        <a key="channel" href={CHANNEL_URL} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className={quiet}>
          <Youtube className="h-4 w-4 text-[#d8b26a]" aria-hidden />
          {t.channel}
        </a>
      )
    ) : (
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
        {release && <CutGift language={language} />}
        <div className="grid gap-x-12 gap-y-7 lg:grid-cols-[1.35fr_1fr] lg:items-start">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <CutLockup className="h-auto w-56 md:w-72" />
              {release?.beta && <span className="rounded-full border border-[#d8b26a] px-3 py-1 text-sm font-semibold text-[#e7c88a]">{releaseWords(language).beta}</span>}
            </div>
            <Title className="text-balance text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-5xl">{title || (soon ? soon.title : t.title)}</Title>
            <p className="text-sm font-medium text-[#e7c88a]">{t.badge}</p>
            <p className="text-pretty text-lg leading-relaxed text-gray-300">{lead || (soon ? soon.lead : t.lead)}</p>
            <CutOwnerVideo language={language} />
          </div>
          <div className="space-y-6">
            <CutDownloadButton release={release} language={language} align="start" />
            <FilmLink id="minute" language={language} label={t.watchMinute} className="text-base" />
            <div className="space-y-1.5 text-sm leading-relaxed text-gray-300">
              <p className="text-pretty">
                <Link href={opening ? "#needs" : "/cut#needs"} className="text-white underline decoration-[#d8b26a] underline-offset-4 hover:text-[#e7c88a]">
                  {t.needsMore}
                </Link>
                : {t.needs.join(" · ")}
              </p>
              <ul className="space-y-1">
                {t.processors.map((name) => (
                  <li key={name} className="flex gap-2">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#d8b26a]" aria-hidden />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <PeakLine />
        <div className="overflow-hidden rounded-b-xl border-x border-b border-white/10 bg-[#141414] shadow-2xl shadow-black/50">
          <Image src={CUT_OPENING.src} alt={CUT_OPENING.alt[language]} width={CUT_OPENING.width} height={CUT_OPENING.height} sizes="(min-width: 1152px) 1120px, 100vw" priority={opening} className="h-auto w-full" />
        </div>
      </div>

      <section className="space-y-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div className="space-y-6">
            <div className="space-y-3">
              <p className={doneBy}>{t.many.by}</p>
              <Sub className={heading}>{t.many.title}</Sub>
            </div>
            <ol className="space-y-3">
              {t.many.steps.map((step, index) => (
                <li key={step} className="flex items-center gap-4 text-lg font-semibold text-white">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#d8b26a] text-base text-[#e7c88a]">{index + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-4">
            <p className="text-pretty text-lg leading-relaxed text-gray-200">{t.many.text}</p>
            <p className="text-gray-300">{t.many.connects}</p>
          </div>
        </div>
        <figure className="space-y-3">
          <div className={frame}>
            <CutFilm src={CUT_AGENT_LOOP.video} poster={CUT_AGENT_LOOP.src} label={t.many.picture} width={CUT_AGENT_LOOP.width} height={CUT_AGENT_LOOP.height} />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-sm text-gray-400">
            {t.many.recorded}
            <FilmLink id="agent" language={language} />
          </figcaption>
        </figure>
        <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          <div className="space-y-2 rounded-xl border border-[#d8b26a]/40 bg-[#d8b26a]/[0.07] p-6">
            <Item className="text-xl font-semibold text-[#e7c88a]">{t.many.tokensTitle}</Item>
            <p className="text-pretty leading-relaxed text-gray-200">{t.many.tokens}</p>
            <details className="group text-sm text-gray-300">
              <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-sm py-1 font-semibold text-gray-100 underline decoration-[#d8b26a] underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8b26a] [&::-webkit-details-marker]:hidden">
                {t.many.howMeasured}
                <ChevronDown className="h-4 w-4 text-[#d8b26a] transition group-open:rotate-180 motion-reduce:transition-none" aria-hidden />
              </summary>
              <p className="pt-2 text-pretty leading-relaxed">{t.many.measured}</p>
            </details>
          </div>
          <p className="flex items-center text-pretty text-sm leading-relaxed text-gray-300">{t.many.note}</p>
        </div>
      </section>

      <section className="space-y-8">
        <div className="grid gap-x-16 gap-y-4 lg:grid-cols-[1fr_1.35fr] lg:items-end">
          <div className="space-y-3">
            <p className={doneBy}>{t.giftsBy}</p>
            <Sub className={heading}>{t.giftsTitle}</Sub>
          </div>
          <p className="text-pretty text-lg leading-relaxed text-gray-300">{t.giftsLead}</p>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.gifts.map(([name, text], index) => {
            const picture = CUT_DETAILS[index]
            return (
              <li key={name} className={`relative flex flex-col ${frame} ${picture.film ? "transition hover:border-[#d8b26a]/60" : ""}`}>
                {picture.video ? (
                  <div className="relative border-b border-white/10 motion-reduce:z-10">
                    <CutFilm src={picture.video} poster={picture.src} label={picture.compare ? `${name} ${t.before} / ${t.after}` : name} width={picture.width} height={picture.height} />
                    {picture.compare && (
                      <>
                        <span aria-hidden className="absolute left-3 top-3 rounded-md bg-black/70 px-2 py-1 text-sm font-semibold text-white">{t.before}</span>
                        <span aria-hidden className="absolute right-3 top-3 rounded-md bg-black/70 px-2 py-1 text-sm font-semibold text-[#e7c88a]">{t.after}</span>
                      </>
                    )}
                  </div>
                ) : (
                  <Image src={picture.src} alt="" width={picture.width} height={picture.height} sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw" loading="lazy" className="aspect-video w-full border-b border-white/10 object-cover object-right-top" />
                )}
                <div className="flex flex-1 flex-col gap-1.5 p-5">
                  <Item className="text-balance text-xl font-semibold leading-snug text-white">{name}</Item>
                  <p className="text-pretty leading-relaxed text-gray-300">{text}</p>
                  {/* the link covers the whole card */}
                  <FilmLink id={picture.film} language={language} className="mt-auto pt-2 text-sm after:absolute after:inset-0 after:content-['']" />
                </div>
              </li>
            )
          })}
        </ul>
        <p className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-400">
          {t.moreFilms}
          <FilmLink id="say" language={language} label={t.filmSay} />
          <FilmLink id="dissolve" language={language} label={t.filmSound} />
          <a href={CHANNEL_URL} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className={`${filmLinkStyle} text-sm`}>
            <Youtube className="h-4 w-4 shrink-0 text-[#d8b26a]" aria-hidden />
            {t.channel}
          </a>
        </p>
        {!opening && (
          <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.bigExport && (
              <li className="flex flex-wrap items-baseline gap-x-5 gap-y-1 rounded-xl border border-[#d8b26a]/40 bg-[#d8b26a]/[0.07] px-6 py-5 sm:col-span-full">
                <span className="text-4xl font-bold tracking-tight text-[#e7c88a]">{t.bigExport[0]}</span>
                <span className="text-lg text-gray-100">{t.bigExport[1]}</span>
                <span className="w-full text-pretty text-sm leading-relaxed text-gray-300">{t.bigExport[2]}</span>
              </li>
            )}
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
      </section>

      <section className="space-y-8 rounded-xl border border-white/10 bg-[#171614] p-6 md:p-10">
        <div className="grid gap-4 lg:grid-cols-[1fr_1.35fr] lg:items-center lg:gap-16">
          <Sub className={heading}>{t.catchTitle}</Sub>
          <p className="text-pretty text-lg leading-relaxed text-gray-200">{t.catchText}</p>
        </div>
        <dl className="grid gap-x-8 gap-y-6 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-5">
          {facts.map(([value, text], index) => (
            <div key={value} className={index ? "" : "sm:col-span-2 lg:col-span-1"}>
              <dt className={`flex items-end font-bold leading-tight tracking-tight text-[#e7c88a] lg:min-h-14 ${index ? "text-xl" : "text-5xl"}`}>{value}</dt>
              <dd className="mt-1.5 text-gray-300">{index !== 1 ? text : soon ? soon.noAccount : release?.installer ? setupWords(language).noAccount : text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="space-y-6">
        <Sub className={heading}>{t.whyTitle}</Sub>
        <div className="gap-14 space-y-5 text-pretty text-lg leading-relaxed text-gray-200 lg:columns-2 [&>*]:break-inside-avoid">
          {whyHtml ? <div className="space-y-5" dangerouslySetInnerHTML={{ __html: whyHtml }} /> : t.why.map((text) => <p key={text}>{withLinks(text, language)}</p>)}
          <p className="border-l-2 border-[#d8b26a] pl-4">
            <span className="block text-xl font-semibold text-white">Vladimir Linartas</span>
            <span className="text-base text-gray-400">{t.signRole}</span>
          </p>
        </div>
      </section>

      <div className="space-y-8">
        <Sub className={heading}>{t.galleryTitle}</Sub>
        <CutGallery language={language} />
      </div>

      {/* what is allowed: together with the program and its licence */}
      {release && (
        <div className="space-y-8">
          <div className="max-w-3xl space-y-3">
            <Sub className={heading}>{t.openTitle}</Sub>
            <p className="text-pretty text-lg leading-relaxed text-gray-300">{t.openLead}</p>
            <Link href="/cut/licence" className={quiet}>
              {releaseWords(language).licence}
              <ArrowRight className="h-4 w-4 text-[#d8b26a]" aria-hidden />
            </Link>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {([
              [t.userTitle, t.user, LICENCE.rules ? Check : UserRound],
              [t.devTitle, t.dev, LICENCE.rules ? X : Code2],
            ] as const).map(([name, rows, Icon]) => (
              <div key={name} className={`flex flex-col p-6 md:p-8 ${frame}`}>
                <Item className="flex items-center gap-3 text-xl font-semibold text-white">
                  <Icon className="h-6 w-6 shrink-0 text-[#d8b26a]" aria-hidden />
                  {name}
                </Item>
                <dl className="mt-3 grid flex-1 auto-rows-fr divide-y divide-white/10">
                  {rows.map(([label, text]) => (
                    <div key={label} className="flex flex-col justify-center py-4">
                      <dt className="font-semibold text-white">{label}</dt>
                      <dd className="mt-0.5 text-pretty leading-relaxed text-gray-300">{text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
            {LICENCE.showsSource && (
              <div className="flex flex-col gap-4 rounded-xl border border-[#d8b26a]/40 bg-[#d8b26a]/[0.07] p-6 md:p-8 lg:col-span-2 lg:flex-row lg:items-center lg:justify-between">
                <div className="space-y-2">
                  <p className="text-pretty text-lg text-white">{t.naming}</p>
                  {LICENCE.namingLine && (
                    <p lang="en" className="font-mono text-sm leading-relaxed text-[#e7c88a] md:text-base">
                      {LICENCE.namingLine}
                    </p>
                  )}
                </div>
                <div className="shrink-0">
                  <SourceButton language={language} />
                </div>
              </div>
            )}
          </div>
          {!LICENCE.showsSource && <p className="-mt-3 text-sm text-gray-400">{t.naming}</p>}
        </div>
      )}

      {first && (
        <section className="grid gap-x-16 gap-y-6 border-l-2 border-[#d8b26a] pl-5 md:pl-8 lg:grid-cols-[1fr_1.35fr]">
          <div className="space-y-5">
            <Sub className="text-balance text-2xl font-bold tracking-tight text-white md:text-3xl">{first.title}</Sub>
            <p className="text-pretty leading-relaxed text-gray-200">{first.ask}</p>
            <a href="mailto:vladimir@linart.club?subject=LinArt%20Cut" className={quiet}>
              <Bug className="h-4 w-4 text-[#d8b26a]" aria-hidden />
              {first.report}
            </a>
          </div>
          <div className="space-y-4 text-pretty leading-relaxed text-gray-200">
            <p>{first.state}</p>
            <p>{first.legal}</p>
          </div>
        </section>
      )}

      <section className="space-y-6">
        <Sub className="text-2xl font-bold tracking-tight text-white">{t.worksTitle}</Sub>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CUT_OTHER_WORK.map((work) => (
            <li key={work.href}>
              <Link href={work.href} {...(work.href.startsWith("/") ? {} : { target: "_blank", rel: "noopener" })} className="flex h-full items-start gap-3 rounded-lg border border-white/15 bg-white/[0.03] p-4 transition hover:border-[#d8b26a]/60 hover:bg-white/[0.07]">
                <BrandMark logo={work.logo} size={36} />
                <span className="min-w-0 text-sm leading-snug text-gray-300">
                  <span className="mb-0.5 block text-base font-semibold text-white">{work.name[language]}</span>
                  {work.text[language]}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="space-y-8">
        <div className="space-y-3">
          <Sub className={heading}>{t.helpTitle}</Sub>
          <p className="text-lg text-gray-300">{t.helpLead}</p>
        </div>
        <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {help.map(([name, text], index) => {
            const Icon = soon && index === 1 ? Mail : HELP_ICONS[index]
            return (
              <li key={name} className="flex flex-col gap-4 border-t border-white/15 pt-5">
                <div className="flex-1 space-y-2">
                  <Icon className="h-6 w-6 text-[#d8b26a]" aria-hidden />
                  <Item className="text-lg font-semibold text-white">{name}</Item>
                  <p className="text-pretty leading-relaxed text-gray-300">{text}</p>
                </div>
                {index === help.length - 1 && <p className="font-medium text-[#e7c88a]">{t.thanks}</p>}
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
              <Sub className={heading}>{soon ? soon.endTitle : t.endTitle}</Sub>
              <p className="text-lg text-[#e7c88a]">{t.thanks}</p>
            </div>
            <CutDownloadButton release={release} language={language} align="start" />
          </div>
        </div>
      )}
    </div>
  )
}
