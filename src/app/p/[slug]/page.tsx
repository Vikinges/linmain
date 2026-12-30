import { notFound } from "next/navigation"
import { PublicPage } from "@/components/editor/public-page"
import { getPublishedPage } from "@/lib/editor/pages"
import { readCutRelease } from "@/lib/cut"
import { readSiteConfig } from "@/lib/editor/site-config"
import type { PageBlock } from "@/lib/editor/types"

export const dynamic = "force-dynamic"

export default async function PublicSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = await getPublishedPage(slug)
  if (!page?.publishedRevision) {
    notFound()
  }

  const { theme, content, styles } = await readSiteConfig()
  const blocks = (page.publishedRevision.blocks as PageBlock[]) || []

  const cutRelease = blocks.some((block) => block.type === "cutStory") ? await readCutRelease() : null

  return <PublicPage blocks={blocks} globalContent={content} theme={theme} styles={styles} cutRelease={cutRelease} />
}
