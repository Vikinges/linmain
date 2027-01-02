import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CutNewsPageClient } from "@/components/cut/cut-text-pages"
import { readCutRelease } from "@/lib/cut"
import { CUT_NEWS, newsPicture } from "@/lib/cut-news"
import { readSiteConfig } from "@/lib/editor/site-config"

export const dynamic = "force-dynamic"

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ lang?: string | string[] }> }

/** A post appears together with the download it speaks of. */
async function find({ params }: Props) {
  const { slug } = await params
  const news = CUT_NEWS.find((item) => item.slug === slug)
  return news && (await readCutRelease()) ? news : null
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const news = await find(props)
  if (!news) return {}
  const { lang } = await props.searchParams
  const language = lang === "de" || lang === "ru" ? lang : "en"
  const { title, short: description } = news.words[language]
  const path = `/cut/news/${news.slug}`
  return {
    title,
    description,
    alternates: { canonical: language === "en" ? path : `${path}?lang=${language}`, languages: { en: path, de: `${path}?lang=de`, ru: `${path}?lang=ru`, "x-default": path } },
    openGraph: { type: "article", siteName: "LinArt Labs", url: path, title, description, publishedTime: news.date, images: [{ url: newsPicture(news, language).src, width: newsPicture(news, language).width, height: newsPicture(news, language).height, alt: news.picture.alt[language] }] },
    twitter: { card: "summary_large_image", title, description, images: [newsPicture(news, language).src] },
  }
}

export default async function CutNewsPage(props: Props) {
  const news = await find(props)
  if (!news) notFound()
  const { theme, content, styles } = await readSiteConfig()
  return <CutNewsPageClient slug={news.slug} globalContent={content} theme={theme} styles={styles} />
}
