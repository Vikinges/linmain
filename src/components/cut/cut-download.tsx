"use client"

import Link from "next/link"
import { useCallback, useEffect, useId, useRef, useState } from "react"
import type { MouseEvent } from "react"
import { Download, Heart, Images, X } from "lucide-react"
import { SUPPORT_URL } from "@/lib/cut-links"
import { whatsNewUrl } from "@/lib/cut-release"
import { releaseWords } from "@/lib/cut-release-words"
import { setupWords } from "@/lib/cut-setup-words"
import type { CutRelease } from "@/lib/cut"
import type { Language } from "@/lib/i18n-config"

const SECONDS = 5
/** Set after the first download: the next one starts at once, the offer stays below it. Only in this browser, never sent. */
const SEEN = "linart-cut-downloaded"

const T = {
  en: {
    support: "Support Vladimir",
    title: "LinArt Cut is free. If you like, help us to keep it that way.",
    amounts: ["5 €", "10 €", "25 €", "Any amount"],
    note: "Every button opens PayPal in a new tab. You enter the amount there: once, monthly or yearly. The download goes on here.",
    newTab: "opens PayPal in a new tab",
    starts: (n: number) => `Your download starts in ${n} s`,
    startsSpoken: "Your download starts in 5 seconds. You can also start it now.",
    now: "Download now",
    running: "The download is running",
    again: "Does it not start?",
    link: "Here is the link",
    next: "Then",
    close: "Close, without a download",
    closeDone: "Close",
  },
  de: {
    support: "Vladimir unterstützen",
    title: "LinArt Cut ist kostenlos. Wenn Sie möchten, helfen Sie uns, dass es so bleibt.",
    amounts: ["5 €", "10 €", "25 €", "Beliebiger Betrag"],
    note: "Jeder Knopf öffnet PayPal in einem neuen Tab. Den Betrag geben Sie dort ein: einmalig, monatlich oder jährlich. Der Download läuft hier weiter.",
    newTab: "öffnet PayPal in einem neuen Tab",
    starts: (n: number) => `Ihr Download beginnt in ${n} s`,
    startsSpoken: "Ihr Download beginnt in 5 Sekunden. Sie können ihn auch jetzt starten.",
    now: "Jetzt herunterladen",
    running: "Der Download läuft",
    again: "Startet er nicht?",
    link: "Hier ist der Link",
    next: "Danach",
    close: "Schließen, ohne Download",
    closeDone: "Schließen",
  },
  ru: {
    support: "Поддержать Владимира",
    title: "LinArt Cut бесплатный. Если хотите, помогите нам сохранить его таким.",
    amounts: ["5 €", "10 €", "25 €", "Любая сумма"],
    note: "Каждая кнопка открывает PayPal в новой вкладке. Сумму вы вводите там: один раз, раз в месяц или раз в год. Загрузка продолжится здесь.",
    newTab: "открывает PayPal в новой вкладке",
    starts: (n: number) => `Загрузка начнётся через ${n} с`,
    startsSpoken: "Загрузка начнётся через 5 секунд. Её можно начать и сейчас.",
    now: "Скачать сейчас",
    running: "Загрузка идёт",
    again: "Не началась?",
    link: "Вот ссылка",
    next: "Потом",
    close: "Закрыть без загрузки",
    closeDone: "Закрыть",
  },
} as const

type Phase = "closed" | "waiting" | "running"
type Props = { release: CutRelease; language: Language; meta: string; steps: readonly (readonly [string, string])[]; align?: "center" | "start"; archive?: string | null }

/**
 * The download button of /cut. The first click opens the offer to support the project, and the download starts by itself after a short countdown;
 * "Download now" is there from the first moment. Without JavaScript the button is the plain link /cut/download, which never shows the offer.
 */
export function CutDownload({ release, language, meta, steps, align = "center", archive }: Props) {
  const t = T[language] ?? T.en
  const words = releaseWords(language)
  const [phase, setPhase] = useState<Phase>("closed")
  const [left, setLeft] = useState(SECONDS)
  const started = useRef(false)
  const button = useRef<HTMLAnchorElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const title = useId()
  const file = release.url

  /** Starts the download exactly once per opened panel. The answer is an attachment, so the page stays. */
  const start = useCallback(() => {
    if (started.current) return
    started.current = true
    const a = document.createElement("a")
    a.href = file
    a.download = ""
    document.body.append(a)
    a.click()
    a.remove()
    try {
      localStorage.setItem(SEEN, "1")
    } catch {
      // private window: the countdown simply comes again next time
    }
    setPhase("running")
  }, [file])

  const open = (event: MouseEvent) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return // the browser's own way: new tab, save as
    event.preventDefault()
    if (phase !== "closed") return panel.current?.focus()
    let seen = false
    try {
      seen = localStorage.getItem(SEEN) === "1"
    } catch {
      seen = false
    }
    started.current = false
    if (seen) return start()
    setLeft(SECONDS)
    setPhase("waiting")
  }

  const close = useCallback(() => {
    setPhase("closed")
    button.current?.focus()
  }, [])

  // The end is a moment on the clock, not a number of ticks: a tab in the background ticks slowly.
  useEffect(() => {
    if (phase !== "waiting") return
    const end = Date.now() + SECONDS * 1000
    const timer = setInterval(() => {
      const rest = Math.ceil((end - Date.now()) / 1000)
      if (rest <= 0) {
        clearInterval(timer)
        start()
      } else setLeft(rest)
    }, 200)
    return () => clearInterval(timer)
  }, [phase, start])

  // The panel takes the keyboard when it opens, but no button in it: a second Enter must not decide anything.
  const visible = phase !== "closed"
  useEffect(() => {
    if (visible) panel.current?.focus()
  }, [visible])

  return (
    <div className={`flex flex-col gap-3 ${align === "start" ? "items-start" : "items-center"}`}>
      <div className={`flex flex-wrap items-center gap-3 ${align === "start" ? "" : "justify-center"}`}>
        {/* a file, not a page: next/link would try to open it inside the site */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a ref={button} href="/cut/download" onClick={open} data-testid="cut-download" className="inline-flex items-center gap-3 rounded-xl bg-[#d8b26a] px-7 py-4 text-lg font-semibold text-[#1a1409] transition hover:bg-[#e7c88a]">
          <Download className="h-5 w-5" aria-hidden />
          {setupWords(language).button}
        </a>
        <CutSupportButton label={t.support} />
      </div>
      <span className="text-sm text-gray-400">
        {release.beta && <span className="text-[#e7c88a]">{words.beta} · </span>}
        {meta}
      </span>
      <a href={whatsNewUrl(language)} target="_blank" rel="noopener noreferrer" data-testid="cut-whats-new" className="inline-flex items-center gap-2 font-semibold text-[#e7c88a] underline underline-offset-4 hover:text-white">
        <Images className="h-4 w-4" aria-hidden />
        {words.withPictures} (GitHub)
      </a>
      <p data-testid="cut-as-is" className={`max-w-xl text-pretty text-sm leading-relaxed text-gray-200 ${align === "start" ? "border-l-2 border-[#d8b26a] pl-3" : "text-center"}`}>
        {words.asIs}{" "}
        <Link href="/cut/licence" className="font-semibold text-[#e7c88a] underline underline-offset-4 hover:text-white">
          {words.licenceWord}
        </Link>
      </p>
      <span className={`flex flex-col gap-1.5 text-sm text-gray-400 ${align === "start" ? "items-start" : "items-center text-center"}`}>
        {release.archive && (
          <a href={release.archive.url} data-testid="cut-archive" className="text-gray-300 underline decoration-white/30 underline-offset-4 hover:text-white">
            {setupWords(language).archive} (zip, {archive})
          </a>
        )}
        <Link href="/cut#install" className="font-semibold text-gray-100 underline decoration-[#d8b26a] underline-offset-4 hover:text-[#e7c88a]">
          {words.howTo}
        </Link>
        {/^https:\/\/github\.com\//.test(release.url) && <span>{words.github}</span>}
      </span>

      {/* read out once when it changes, not every second */}
      <p className="sr-only" role="status" aria-live="polite">
        {phase === "waiting" ? t.startsSpoken : phase === "running" ? t.running : ""}
      </p>

      {visible && (
        <div
          ref={panel}
          tabIndex={-1}
          role="group"
          aria-labelledby={title}
          data-testid="cut-offer"
          onKeyDown={(event) => event.key === "Escape" && close()}
          className="relative mt-4 w-full max-w-2xl space-y-6 rounded-xl border border-[#d8b26a]/40 bg-[#1a1a1a] p-6 text-left shadow-2xl shadow-black/50 outline-none md:p-8"
        >
          <button type="button" onClick={close} aria-label={phase === "waiting" ? t.close : t.closeDone} title={phase === "waiting" ? t.close : t.closeDone} className="absolute right-3 top-3 rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white">
            <X className="h-5 w-5" aria-hidden />
          </button>

          {phase === "running" && (
            <div className="space-y-4 pr-8">
              <p className="text-xl font-semibold text-white">{t.running}</p>
              <p className="text-gray-300">
                {t.again}{" "}
                <a href={file} data-testid="cut-link" className="font-semibold text-[#e7c88a] underline underline-offset-4 hover:text-white">
                  {t.link}
                </a>
              </p>
              <div className="space-y-3">
                <p className="font-semibold text-white">{t.next}</p>
                <ol className="space-y-3">
                  {(release.installer ? steps.slice(1) : steps.slice(0, 2)).map(([name, text], index) => (
                    <li key={name} className="leading-relaxed text-gray-300">
                      <span className="font-semibold text-white">
                        {index + 1}. {name}.
                      </span>{" "}
                      {text}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}

          <div className={phase === "running" ? "space-y-4 border-t border-white/10 pt-6" : "space-y-4"}>
            <p id={title} className={phase === "running" ? "text-lg font-semibold text-white" : "pr-8 text-xl font-semibold text-white"}>
              {t.title}
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {t.amounts.map((amount) => (
                <a key={amount} href={SUPPORT_URL} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" aria-label={`${amount}, ${t.newTab}`} className="flex items-center justify-center rounded-lg border border-white/20 px-3 py-3 text-center font-semibold text-gray-100 transition hover:border-[#d8b26a] hover:bg-[#d8b26a]/10">
                  {amount}
                </a>
              ))}
            </div>
            <p className="text-sm leading-relaxed text-gray-400">{t.note}</p>
          </div>

          {phase === "waiting" && (
            <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
              <svg viewBox="0 0 36 36" className="h-10 w-10 shrink-0 -rotate-90" aria-hidden>
                <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="3" />
                <circle cx="18" cy="18" r="15" fill="none" stroke="#d8b26a" strokeWidth="3" strokeLinecap="round" pathLength={1} strokeDasharray="1" className="motion-reduce:hidden" style={{ animation: `cut-ring ${SECONDS}s linear forwards` }} />
              </svg>
              <style>{"@keyframes cut-ring { from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 } }"}</style>
              <span className="flex-1 whitespace-nowrap tabular-nums text-gray-200" aria-hidden data-testid="cut-count">
                {t.starts(left)}
              </span>
              <button type="button" onClick={start} data-testid="cut-now" className="inline-flex items-center gap-2 rounded-xl bg-[#d8b26a] px-5 py-3 font-semibold text-[#1a1409] transition hover:bg-[#e7c88a]">
                <Download className="h-4 w-4" aria-hidden />
                {t.now}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

/** The quiet second button of the hero, also there while no version is published. */
export function CutSupportButton({ label }: { label: string }) {
  return (
    <a href={SUPPORT_URL} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-4 text-lg font-medium text-gray-200 transition hover:border-[#d8b26a]/60 hover:bg-white/5">
      <Heart className="h-5 w-5 text-[#d8b26a]" aria-hidden />
      {label}
    </a>
  )
}

export const cutSupportLabel = (language: Language) => (T[language] ?? T.en).support
