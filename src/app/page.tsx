import { PublicPage } from "@/components/editor/public-page"
import { ensureDefaultPages } from "@/lib/editor/seed"
import { getPublishedPage } from "@/lib/editor/pages"
import { readCutRelease } from "@/lib/cut"
import { readSiteConfig } from "@/lib/editor/site-config"
import type { PageBlock } from "@/lib/editor/types"

export const dynamic = "force-dynamic"

export default async function HomePage() {
  await ensureDefaultPages()
  const page = await getPublishedPage("home")
  const { theme, content, styles } = await readSiteConfig()

  const blocks = (page?.publishedRevision?.blocks as PageBlock[]) || []

  const cutRelease = blocks.some((block) => block.type === "cutStory") ? await readCutRelease() : null

  // While LinArt Cut can be downloaded it stands first, wherever the editor has it. Everything else keeps its order, the stored page is not changed.
  const isCut = (block: PageBlock) => block.type === "cutStory"
  const shown = cutRelease ? [...blocks.filter(isCut), ...blocks.filter((block) => !isCut(block))] : blocks

  return <PublicPage blocks={shown} globalContent={content} theme={theme} styles={styles} cutRelease={cutRelease} />
}
