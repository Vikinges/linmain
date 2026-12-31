import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { CutLicencePageClient } from "@/components/cut/cut-text-pages"
import { readCutRelease } from "@/lib/cut"
import { readSiteConfig } from "@/lib/editor/site-config"

export const dynamic = "force-dynamic"

export const metadata: Metadata = { title: "LinArt Cut: licence", alternates: { canonical: "/cut/licence" } }

/** The licence appears together with the program it belongs to. */
export default async function CutLicencePage() {
  if (!(await readCutRelease())) notFound()
  const { theme, content, styles } = await readSiteConfig()
  return <CutLicencePageClient globalContent={content} theme={theme} styles={styles} />
}
