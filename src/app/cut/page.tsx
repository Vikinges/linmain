import type { Metadata } from "next"
import { existsSync } from "fs"
import { join } from "path"
import { CutPageClient } from "@/components/cut/cut-page-client"
import { CUT_FILMS } from "@/components/cut/cut-films"
import { readCutRelease, type CutRelease } from "@/lib/cut"
import { readSiteConfig } from "@/lib/editor/site-config"
import type { Language } from "@/lib/i18n-config"

export const dynamic = "force-dynamic"

const SITE = "https://linart.club"
const PICTURE = { url: "/assets/cut/still_edit_en.jpg", width: 1920, height: 1080 }

/** The page is one address in three languages; ?lang= picks one, and search engines get each as a version of its own. */
const META: Record<Language, { path: string; locale: string; title: string; description: string; picture: string }> = {
  en: {
    path: "/cut",
    locale: "en_US",
    title: "LinArt Cut — free video editor for Windows",
    description:
      "Free video editor for Windows 10 and 11: cutting, titles, subtitles, colour, sound, stabilisation, 360° footage and dubbing. It works on your own computer. No account, no watermark. Made by LinArt Labs in Bavaria.",
    picture: "The LinArt Cut editor: picture on top, timeline below",
  },
  de: {
    path: "/cut?lang=de",
    locale: "de_DE",
    title: "LinArt Cut — kostenloser Videoeditor für Windows",
    description:
      "Kostenloser Videoeditor für Windows 10 und 11: Schnitt, Titel, Untertitel, Farbe, Ton, Stabilisierung, 360°-Aufnahmen und Vertonung. Er arbeitet auf Ihrem eigenen Computer. Ohne Konto, ohne Wasserzeichen. Von LinArt Labs aus Bayern.",
    picture: "Der Editor LinArt Cut: oben das Bild, unten die Zeitleiste",
  },
  ru: {
    path: "/cut?lang=ru",
    locale: "ru_RU",
    title: "LinArt Cut — бесплатный видеоредактор для Windows",
    description:
      "Бесплатный видеоредактор для Windows 10 и 11: монтаж, титры, субтитры, цвет, звук, стабилизация, видео 360° и переозвучка. Работает на вашем компьютере. Без регистрации и водяных знаков. Делает LinArt Labs в Баварии.",
    picture: "Редактор LinArt Cut: сверху картинка, внизу таймлайн",
  },
}

type Props = { searchParams: Promise<{ lang?: string | string[] }> }

async function chosen(searchParams: Props["searchParams"]): Promise<Language> {
  const { lang } = await searchParams
  return lang === "de" || lang === "ru" ? lang : "en"
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const m = META[await chosen(searchParams)]
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: m.path, languages: { en: META.en.path, de: META.de.path, ru: META.ru.path, "x-default": META.en.path } },
    openGraph: {
      type: "website",
      siteName: "LinArt Labs",
      url: m.path,
      title: m.title,
      description: m.description,
      locale: m.locale,
      alternateLocale: Object.values(META).map((x) => x.locale).filter((x) => x !== m.locale),
      images: [{ ...PICTURE, alt: m.picture }],
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: [PICTURE.url] },
  }
}

/** schema.org for search engines: only what is true. Version, date and download appear with the first release; no ratings, there are none. */
function structuredData(language: Language, release: CutRelease | null) {
  const m = META[language]
  const maker = { "@type": "Organization", name: "LinArt Labs", url: SITE, founder: { "@type": "Person", name: "Vladimir Linartas" } }
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "LinArt Cut",
    url: SITE + m.path,
    description: m.description,
    image: SITE + PICTURE.url,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Windows 10, Windows 11",
    inLanguage: ["en", "de", "ru"],
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" },
    author: maker,
    publisher: maker,
    ...(release && { softwareVersion: release.version, datePublished: release.published, downloadUrl: `${SITE}/cut/download` }),
  }
}

export default async function CutPage({ searchParams }: Props) {
  const language = await chosen(searchParams)
  const [{ theme, content, styles }, release] = await Promise.all([readSiteConfig(), readCutRelease()])
  // A film that is not made yet is left out instead of showing an empty frame.
  const films = CUT_FILMS.filter((f) => existsSync(join(process.cwd(), "public", "assets", "cut", `${f.id}_en.mp4`))).map((f) => f.id)
  return (
    <>
      {/* "<" is escaped, so no text can close the script */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(language, release)).replace(/</g, "\\u003c") }} />
      <CutPageClient globalContent={content} theme={theme} styles={styles} release={release} films={films} />
    </>
  )
}
