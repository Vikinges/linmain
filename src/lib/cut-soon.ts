import type { Language } from "@/lib/i18n-config"
import { MAX_8K } from "@/lib/cut-8k"

/**
 * The page while nothing can be downloaded: words that differ from the page with a release. Nobody has to switch anything:
 * without a valid signed update.json (readCutRelease() = null) these are shown, and the install steps, the licence part and the
 * note on the first version are left out.
 */
type Words = {
  title: string
  lead: string
  line: string
  channel: string
  endTitle: string
  /** Replace the first two entries of `help`: nothing can be tried yet. */
  help: readonly (readonly [string, string])[]
  /** Replaces the text of the second fact ("no account"), which speaks of downloading. */
  noAccount: string
  /** Stands before the description for search engines. */
  search: string
}

const WORDS: Record<Language, Words> = {
  en: {
    title: "I built a big video editor. Soon I’ll put it here for free.",
    lead: "It started with subtitles. Then came translation, 360° and stabilisation, and it outgrew being a personal tool. Now I’m getting it ready for everyone, from an ordinary laptop to a workstation.",
    line: "The program is almost ready. I’ll put the first version here very soon.",
    channel: "The LINART channel on YouTube",
    endTitle: "The first version is coming soon. What do you miss in a video editor?",
    help: [
      ["Have a look", "Short films show how it all works."],
      ["Tell me what you need", "What do you miss in a video editor? Your mail comes to me."],
    ],
    noAccount: "the program does not ask you to sign up",
    search: "Coming soon.",
  },
  de: {
    title: "Ich habe einen großen Videoeditor gebaut. Bald gibt es ihn hier kostenlos.",
    lead: "Angefangen hat es mit Untertiteln. Dann kamen Übersetzung, 360° und Stabilisierung dazu, und aus dem persönlichen Werkzeug wurde mehr. Jetzt mache ich es für alle fertig, vom gewöhnlichen Laptop bis zur Workstation.",
    line: "Das Programm ist fast fertig. Die erste Version stelle ich ganz bald hier bereit.",
    channel: "Der Kanal LINART auf YouTube",
    endTitle: "Die erste Version kommt bald. Was fehlt Ihnen bei einem Videoeditor?",
    help: [
      ["Ansehen", "Kurze Filme zeigen, wie alles funktioniert."],
      ["Schreiben, was Sie brauchen", "Was fehlt Ihnen bei einem Videoeditor? Ihre Mail kommt bei mir an."],
    ],
    noAccount: "das Programm verlangt keine Anmeldung",
    search: "Kommt bald.",
  },
  ru: {
    title: "Я сделал большой видеоредактор. Скоро выложу его здесь бесплатно.",
    lead: "Начиналось с субтитров. Потом добавились перевод, 360° и стабилизация, и он вырос из личного инструмента. Теперь готовлю его для всех: от обычного ноутбука до рабочей станции.",
    line: "Программа почти готова, первую версию выложу здесь совсем скоро.",
    channel: "Канал LINART на YouTube",
    endTitle: "Первая версия уже скоро. Чего вам не хватает в видеоредакторе?",
    help: [
      ["Посмотрите", "Короткие ролики показывают, как всё работает."],
      ["Напишите, что нужно вам", "Чего вам не хватает в видеоредакторе? Письмо придёт мне."],
    ],
    noAccount: "программа не просит регистрироваться",
    search: "Скоро.",
  },
}

const WITH_8K: Record<Language, string> = {
  en: "I built a big video editor with 8K\u00a0export. Soon I’ll put it here for free.",
  de: "Ich habe einen großen Videoeditor mit 8K\u2011Export gebaut. Bald gibt es ihn hier kostenlos.",
  ru: "Я сделал большой видеоредактор с\u00a0экспортом в\u00a08K. Скоро выложу его здесь бесплатно.",
}

export function cutSoon(language: Language): Words {
  const known = WORDS[language] ? language : "en"
  return { ...WORDS[known], title: MAX_8K ? WITH_8K[known] : WORDS[known].title }
}
