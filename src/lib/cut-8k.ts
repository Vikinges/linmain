import type { Language } from "@/lib/i18n-config"

/**
 * ONE SWITCH: does the published LinArt Cut save films up to 8K, in the free program?
 *   true   the headline, "what's the catch", the feature lists, the requirements and the search title say so
 *   false  the earlier headline and "up to 4K", nothing about 8K
 * Set it to true on the live site only together with a release that really does it.
 */
export const MAX_8K = true as boolean

type Words = {
  title: string
  /** Goes into "all tools, and saving films up to … are open from the start". */
  limit: string
  feature: readonly [title: string, text: string] | null
  needs: readonly [title: string, text: string] | null
  /** Title of /cut for search engines. */
  searchTitle: string
}

const UP_TO_8K: Record<Language, Words> = {
  en: {
    title: "I built a big video editor with 8K\u00a0export. Use it for free.",
    limit: "8K",
    feature: ["8K", "saves films up to 7680\u00a0×\u00a04320"],
    needs: ["Saving in 8K", "At least 32 GB of memory, preferably with a modern graphics card. How long it takes depends on the computer."],
    searchTitle: "LinArt Cut — free video editor for Windows with 8K export",
  },
  de: {
    title: "Ich habe einen großen Videoeditor mit 8K\u2011Export gebaut. Nutzen Sie ihn kostenlos.",
    limit: "8K",
    feature: ["8K", "speichert Filme bis 7680\u00a0×\u00a04320"],
    needs: ["Speichern in 8K", "Ab 32 GB Arbeitsspeicher, am besten mit einer modernen Grafikkarte. Wie lange es dauert, hängt vom Computer ab."],
    searchTitle: "LinArt Cut — kostenloser Videoeditor für Windows mit 8K-Export",
  },
  ru: {
    title: "Я сделал большой видеоредактор с\u00a0экспортом в\u00a08K. Пользуйтесь бесплатно.",
    limit: "8K",
    feature: ["8K", "сохранение до 7680\u00a0×\u00a04320"],
    needs: ["Сохранение в 8K", "От 32 ГБ памяти, лучше с современной видеокартой. Сколько это займёт, зависит от компьютера."],
    searchTitle: "LinArt Cut — бесплатный видеоредактор для Windows с экспортом в 8K",
  },
}

const UP_TO_4K: Record<Language, Words> = {
  en: { title: "I built a big video editor. Use it for free.", limit: "4K", feature: null, needs: null, searchTitle: "LinArt Cut — free video editor for Windows" },
  de: { title: "Ich habe einen großen Videoeditor gebaut. Nutzen Sie ihn kostenlos.", limit: "4K", feature: null, needs: null, searchTitle: "LinArt Cut — kostenloser Videoeditor für Windows" },
  ru: { title: "Я сделал большой видеоредактор. Пользуйтесь бесплатно.", limit: "4K", feature: null, needs: null, searchTitle: "LinArt Cut — бесплатный видеоредактор для Windows" },
}

export const EXPORT_WORDS = MAX_8K ? UP_TO_8K : UP_TO_4K
