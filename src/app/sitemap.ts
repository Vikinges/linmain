import type { MetadataRoute } from "next"
import { readCutRelease } from "@/lib/cut"
import { CUT_NEWS } from "@/lib/cut-news"

// Rendered per request: at build time NEXTAUTH_URL is the local one (localhost), which ended up in the live file.
export const dynamic = "force-dynamic"

const SITE_URL = process.env.NEXTAUTH_URL?.startsWith("http") ? process.env.NEXTAUTH_URL.replace(/\/+$/, "") : "https://linart.club"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date()
  const cut = await readCutRelease()
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/tester`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/duet`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/cut`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...(cut ? [...CUT_NEWS.map((news) => ({ url: `${SITE_URL}/cut/news/${news.slug}`, lastModified: new Date(news.date), changeFrequency: "yearly" as const, priority: 0.6 })), { url: `${SITE_URL}/cut/licence`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.2 }] : []),
    { url: `${SITE_URL}/receipts/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    ...["iot", "lsc-led-doc", "qr3d", "proav", "operator", "linet"].map((app) => ({ url: `${SITE_URL}/apps/${app}/privacy`, lastModified: now, changeFrequency: "yearly" as const, priority: 0.2 })),
    { url: `${SITE_URL}/p/impressum`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/p/datenschutz`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ]
}
