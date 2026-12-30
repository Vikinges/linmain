"use client"

import { Download } from "lucide-react"
import { CutDownload, CutSupportButton, cutSupportLabel } from "@/components/cut/cut-download"
import type { CutRelease } from "@/lib/cut"
import type { Language } from "@/lib/i18n-config"

const T = {
  en: {
    soon: "Coming soon",
    soonText: "The first public version is being prepared.",
    meta: (v: string, size: string, date: string) => `Version ${v} · ${size} · ${date}`,
    steps: [
      ["Download and unpack", "One zip file. Unpack it into a folder of your own, for example in Documents. No administrator rights."],
      ["Start LinArtVoice.exe", "Windows may say “Windows protected your PC”, because the program is new and not signed for Windows yet. Click “More info”, then “Run anyway”."],
      ["It updates itself, on your click", "Only what is new is loaded. The program checks the signature of LinArt Labs first, saves your project and keeps the old version until the new one has started."],
    ],
  },
  de: {
    soon: "In Kürze",
    soonText: "Die erste öffentliche Version wird vorbereitet.",
    meta: (v: string, size: string, date: string) => `Version ${v} · ${size} · ${date}`,
    steps: [
      ["Herunterladen und entpacken", "Eine Zip-Datei. Entpacken Sie sie in einen eigenen Ordner, zum Beispiel in Dokumente. Ohne Administratorrechte."],
      ["LinArtVoice.exe starten", "Windows meldet eventuell „Der Computer wurde durch Windows geschützt“, weil das Programm neu und für Windows noch nicht signiert ist. Klicken Sie auf „Weitere Informationen“, dann auf „Trotzdem ausführen“."],
      ["Aktualisiert sich auf Ihren Klick", "Geladen wird nur, was neu ist. Das Programm prüft zuerst die Signatur von LinArt Labs, speichert Ihr Projekt und behält die alte Version, bis die neue gestartet ist."],
    ],
  },
  ru: {
    soon: "Скоро",
    soonText: "Первая публичная версия готовится.",
    meta: (v: string, size: string, date: string) => `Версия ${v} · ${size} · ${date}`,
    steps: [
      ["Скачайте и распакуйте", "Один zip-файл. Распакуйте его в свою папку, например в «Документы». Права администратора не нужны."],
      ["Запустите LinArtVoice.exe", "Windows может написать «Система Windows защитила ваш компьютер»: программа новая и ещё не подписана для Windows. Нажмите «Подробнее», затем «Выполнить в любом случае»."],
      ["Обновляется по вашей кнопке", "Загружается только новое. Программа сначала проверяет подпись LinArt Labs, сохраняет ваш проект и держит старую версию, пока не запустится новая."],
    ],
  },
} as const

const LOCALES: Record<Language, string> = { en: "en-GB", de: "de-DE", ru: "ru-RU" }

const formatSize = (bytes: number, language: Language) => {
  const gb = bytes / 1e9
  const unit = language === "ru" ? ["ГБ", "МБ"] : ["GB", "MB"]
  return gb >= 1 ? `${new Intl.NumberFormat(LOCALES[language], { maximumFractionDigits: 1 }).format(gb)} ${unit[0]}` : `${Math.round(bytes / 1e6)} ${unit[1]}`
}
const formatDate = (iso: string, language: Language) => {
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat(LOCALES[language], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date)
}

/** "Install" in three steps, shown on /cut and after the start of a download. */
export const cutSteps = (language: Language) => (T[language] ?? T.en).steps

/** The download of the current version, or "coming soon" while none is published. Used on /cut and in the story on the home page. */
export function CutDownloadButton({ release, language, align = "center" }: { release: CutRelease | null; language: Language; align?: "center" | "start" }) {
  const t = T[language] ?? T.en
  if (release) return <CutDownload release={release} language={language} align={align} meta={t.meta(release.version, formatSize(release.size, language), formatDate(release.published, language))} steps={t.steps} />
  return (
    <div className={`flex flex-col gap-3 ${align === "start" ? "items-start" : "items-center"}`} data-testid="cut-soon">
      <div className={`flex flex-wrap items-center gap-3 ${align === "start" ? "" : "justify-center"}`}>
        <span className="inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-7 py-4 text-lg font-semibold text-gray-300">
          <Download className="h-5 w-5" aria-hidden />
          {t.soon}
        </span>
        <CutSupportButton label={cutSupportLabel(language)} />
      </div>
      <span className="text-sm text-gray-400">{t.soonText}</span>
    </div>
  )
}
