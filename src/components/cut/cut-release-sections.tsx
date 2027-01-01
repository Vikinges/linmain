"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Bug, Gift } from "lucide-react"
import { CUT_NEWS, newsParts, type CutNews } from "@/lib/cut-news"
import { CUT_RELEASE } from "@/lib/cut-release"
import { releaseWords } from "@/lib/cut-release-words"
import type { Language } from "@/lib/i18n-config"

const LOCALES: Record<Language, string> = { en: "en-GB", de: "de-DE", ru: "ru-RU" }
const day = (iso: string, language: Language) => new Intl.DateTimeFormat(LOCALES[language], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso))
const heading = "text-3xl font-bold text-white md:text-4xl"
const quiet = "inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold text-gray-100 transition hover:border-[#d8b26a] hover:bg-[#d8b26a]/10"

/** The New Year's gift, above everything else while there is a download. */
export function CutGift({ language }: { language: Language }) {
  const t = releaseWords(language)
  return (
    <aside data-testid="cut-gift" className="mb-12 flex flex-col gap-4 rounded-xl border border-[#d8b26a]/60 bg-[#d8b26a]/10 p-6 sm:flex-row sm:items-center">
      <Gift className="h-12 w-12 shrink-0 text-[#d8b26a]" aria-hidden />
      <div className="flex-1 space-y-1.5">
        <p className="text-balance text-2xl font-bold leading-snug tracking-tight text-[#e7c88a] md:text-3xl">{t.giftMark}</p>
        <p className="text-pretty text-lg leading-relaxed text-white">{t.gift}</p>
      </div>
      <Link href={`/cut/news/${CUT_NEWS[0].slug}`} className="inline-flex shrink-0 items-center gap-2 font-semibold text-[#e7c88a] underline decoration-transparent underline-offset-4 transition hover:decoration-[#d8b26a]">
        {t.giftLink}
        <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </aside>
  )
}

export function CutLimits({ language }: { language: Language }) {
  const t = releaseWords(language)
  return (
    <section id="limits" className="scroll-mt-28 space-y-4">
      <h2 className={heading}>{t.limitsTitle}</h2>
      <p className="max-w-3xl leading-relaxed text-gray-300">{t.limitsLead}</p>
      <dl className="divide-y divide-white/10">
        {t.limits.map(([label, value]) => (
          <div key={label} className="grid gap-1 py-4 md:grid-cols-[17rem_1fr] md:gap-6">
            <dt className="font-semibold text-white">{label}</dt>
            <dd className="leading-relaxed text-gray-300">{value}</dd>
          </div>
        ))}
      </dl>
      <a href={`mailto:vladimir@linart.club?subject=LinArt%20Cut%20${CUT_RELEASE.version}`} className={quiet}>
        <Bug className="h-4 w-4 text-[#d8b26a]" aria-hidden />
        {t.report}
      </a>
    </section>
  )
}

export function CutNewsList({ language }: { language: Language }) {
  const t = releaseWords(language)
  return (
    <section id="news" className="scroll-mt-28 space-y-6">
      <h2 className={heading}>{t.newsTitle}</h2>
      {CUT_NEWS.map((news) => (
        <Link key={news.slug} href={`/cut/news/${news.slug}`} className="grid overflow-hidden rounded-xl border border-white/10 bg-[#141414] transition hover:border-[#d8b26a]/60 md:grid-cols-2">
          <Image src={news.picture.src} alt="" width={news.picture.width} height={news.picture.height} sizes="(min-width: 768px) 560px, 100vw" className="h-full w-full object-cover" />
          <span className="flex flex-col justify-center gap-3 p-6 md:p-8">
            <span className="text-sm text-gray-400">{day(news.date, language)}</span>
            <span className="text-balance text-2xl font-bold leading-snug text-white">{news.words[language].title}</span>
            <span className="leading-relaxed text-gray-300">{news.words[language].short}</span>
            <span className="inline-flex items-center gap-2 font-semibold text-[#e7c88a]">
              {t.readMore}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </span>
          </span>
        </Link>
      ))}
    </section>
  )
}

/** /cut/news/<slug> */
export function CutNewsPost({ news, language }: { news: CutNews; language: Language }) {
  const t = releaseWords(language)
  return (
    <article className="mx-auto max-w-3xl space-y-8 px-4">
      <header className="space-y-4">
        <p className="text-sm text-gray-400">{day(news.date, language)}</p>
        <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl">{news.words[language].title}</h1>
      </header>
      {news.gift && <p className="text-pretty text-xl font-medium leading-relaxed text-[#e7c88a]">{t.gift}</p>}
      <figure className="space-y-2">
        <Image src={news.picture.src} alt={news.picture.alt[language]} width={news.picture.width} height={news.picture.height} sizes="(min-width: 768px) 736px, 100vw" priority className="h-auto w-full rounded-xl border border-white/10" />
        <figcaption className="text-sm text-gray-400">{news.note?.[language] ?? t.pictureNote}</figcaption>
      </figure>
      <div className="space-y-6 text-pretty text-lg leading-relaxed text-gray-200">
        {newsParts(news, language).map((part, index) => (
          <section key={index} className="space-y-2">
            {part.title && <h2 className="text-xl font-semibold text-white">{part.title}</h2>}
            {part.text && <p>{part.text}</p>}
            {part.list && (
              <ul className="list-disc space-y-2 pl-5 marker:text-[#d8b26a]">
                {part.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <p className="text-base text-gray-300">
          {t.asIs}{" "}
          <Link href="/cut/licence" className="font-semibold text-[#e7c88a] underline underline-offset-4 hover:text-white">
            {t.licenceWord}
          </Link>
        </p>
        <p className="border-l-2 border-[#d8b26a] pl-4">
          <span className="block font-semibold text-white">{language === "ru" ? "Владимир Линартас" : "Vladimir Linartas"}</span>
          <span className="text-base text-gray-400">LinArt Labs</span>
        </p>
      </div>
      <Link href="/cut" className="inline-flex items-center gap-3 rounded-xl bg-[#d8b26a] px-7 py-4 text-lg font-semibold text-[#1a1409] transition hover:bg-[#e7c88a]">
        {t.download}
        <ArrowRight className="h-5 w-5" aria-hidden />
      </Link>
    </article>
  )
}
