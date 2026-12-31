import type { Language } from "@/lib/i18n-config"

/**
 * ONE SWITCH: is the published LinArt Cut still the first public version?
 *   true   the mark beside the version at the download button and the block "honestly about the first version" are shown
 *   false  both disappear; what the licence says about warranty and liability must then stand elsewhere on /cut
 */
export const FIRST_VERSION = true as boolean

type Words = {
  mark: string
  title: string
  state: string
  /** Warranty and liability: keep in line with the licence text of the program, a lawyer reads it before the release. */
  legal: string
  ask: string
  report: string
}

const WORDS: Record<Language, Words> = {
  en: {
    mark: "First public version",
    title: "Honestly, about the first version",
    state: "This is the first version officially available, a beta. There is still a lot of work to do, and the program has to be tried on all kinds of hardware: at home I only have my own computer. So something may not work. The program does not change your original videos when you edit, but always keep a separate copy of important recordings.",
    legal: "The program is free of charge and is provided as it is, without warranty. Liability is excluded as far as the law allows; for intent and gross negligence the law applies.",
    ask: "If something doesn’t work, write to me: which computer you have and what happened. That helps a great deal.",
    report: "Report a fault",
  },
  de: {
    mark: "Erste öffentliche Version",
    title: "Ehrlich zur ersten Version",
    state: "Das ist die erste offiziell verfügbare Version, eine Beta. Es gibt noch viel zu tun, und das Programm muss auf ganz unterschiedlicher Hardware geprüft werden: Zu Hause habe ich nur meinen eigenen Computer. Deshalb kann es sein, dass etwas nicht funktioniert. Ihre Originalvideos verändert das Programm beim Schneiden nicht, bewahren Sie von wichtigen Aufnahmen aber immer eine getrennte Kopie auf.",
    legal: "Das Programm ist kostenlos und wird so bereitgestellt, wie es ist, ohne Garantie. Eine Haftung ist ausgeschlossen, soweit das Gesetz es zulässt; für Vorsatz und grobe Fahrlässigkeit gilt das Gesetz.",
    ask: "Wenn etwas nicht funktioniert, schreiben Sie mir: welchen Computer Sie haben und was passiert ist. Damit helfen Sie sehr.",
    report: "Fehler melden",
  },
  ru: {
    mark: "Первая публичная версия",
    title: "Честно о первой версии",
    state: "Это первая официально доступная версия. Это бета. Работы ещё много, и проверить программу нужно на самом разном железе: у меня дома только мой компьютер. Поэтому что-то может не сработать. Исходные видео программа при монтаже не меняет, но копию важных записей всегда держите отдельно.",
    legal: "Программа бесплатная и распространяется как есть, без гарантий. Ответственность исключена, насколько это допускает закон; за умысел и грубую неосторожность действует закон.",
    ask: "Если что-то не работает, напишите: какой у вас компьютер и что произошло. Так вы очень поможете.",
    report: "Сообщить об ошибке",
  },
}

/** null = not the first version any more. */
export const firstVersion = (language: Language): Words | null => (FIRST_VERSION ? (WORDS[language] ?? WORDS.en) : null)
