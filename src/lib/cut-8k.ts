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
  /** `note`: where real 8K comes from. A 16:9 view out of a 360° recording never has 8K: about 2300 real pixels in width at 90° (Osmo 360, measured December 2026). */
  feature: readonly [title: string, text: string, note: string] | null
  needs: readonly [title: string, text: string] | null
  /** Title of /cut for search engines. */
  searchTitle: string
}

const UP_TO_8K: Record<Language, Words> = {
  en: {
    title: "I built a big video editor with 8K\u00a0export. Use it for free.",
    limit: "8K",
    feature: ["8K", "saves films up to 7680\u00a0×\u00a04320", "Real 8K detail comes from 8K video, high-resolution photos and titles. A view cut out of a 360° recording does not hold that much; for it, 4K is plenty."],
    needs: ["Saving in 8K", "Saving takes 12 to 16 GB of memory, so better have 32 GB in the computer, and a modern graphics card. How long it takes depends on the computer. Long films in 4K and 8K are little tested so far: save a short piece first. A normal 16:9 view out of a 360° recording does not become real 8K: with an Osmo 360 it holds about 2300 real pixels in width, so 4K is plenty."],
    searchTitle: "LinArt Cut — free video editor for Windows with 8K export",
  },
  de: {
    title: "Ich habe einen großen Videoeditor mit 8K\u2011Export gebaut. Nutzen Sie ihn kostenlos.",
    limit: "8K",
    feature: ["8K", "speichert Filme bis 7680\u00a0×\u00a04320", "Echte 8K-Details kommen aus 8K-Videos, hochauflösenden Fotos und Titeln. Ein Ausschnitt aus einer 360°-Aufnahme enthält nicht so viele; für ihn reicht 4K."],
    needs: ["Speichern in 8K", "Das Speichern belegt 12 bis 16 GB Arbeitsspeicher, besser sind also 32 GB im Computer und eine moderne Grafikkarte. Wie lange es dauert, hängt vom Computer ab. Lange Filme in 4K und 8K sind noch wenig erprobt: Speichern Sie zuerst ein kurzes Stück. Ein normaler 16:9-Ausschnitt aus einer 360°-Aufnahme wird nicht zu echtem 8K: Bei einer Osmo 360 enthält er rund 2300 echte Pixel in der Breite, dafür reicht 4K."],
    searchTitle: "LinArt Cut — kostenloser Videoeditor für Windows mit 8K-Export",
  },
  ru: {
    title: "Я сделал большой видеоредактор с\u00a0экспортом в\u00a08K. Пользуйтесь бесплатно.",
    limit: "8K",
    feature: ["8K", "сохранение до 7680\u00a0×\u00a04320", "Настоящая детализация 8K бывает у видео 8K, больших фотографий и титров. В кадре, вырезанном из записи 360°, столько деталей нет: для него хватает 4K."],
    needs: ["Сохранение в 8K", "Само сохранение занимает 12–16 ГБ памяти, поэтому лучше иметь в компьютере 32 ГБ и современную видеокарту. Сколько это займёт, зависит от компьютера. Длинные фильмы в 4K и 8K пока мало проверены: сначала сохраните короткий кусок. Обычный кадр 16:9 из записи 360° настоящим 8K не станет: у Osmo 360 в нём около 2300 настоящих пикселей по ширине, для него хватает 4K."],
    searchTitle: "LinArt Cut — бесплатный видеоредактор для Windows с экспортом в 8K",
  },
}

const UP_TO_4K: Record<Language, Words> = {
  en: { title: "I built a big video editor. Use it for free.", limit: "4K", feature: null, needs: null, searchTitle: "LinArt Cut — free video editor for Windows" },
  de: { title: "Ich habe einen großen Videoeditor gebaut. Nutzen Sie ihn kostenlos.", limit: "4K", feature: null, needs: null, searchTitle: "LinArt Cut — kostenloser Videoeditor für Windows" },
  ru: { title: "Я сделал большой видеоредактор. Пользуйтесь бесплатно.", limit: "4K", feature: null, needs: null, searchTitle: "LinArt Cut — бесплатный видеоредактор для Windows" },
}

export const EXPORT_WORDS = MAX_8K ? UP_TO_8K : UP_TO_4K
