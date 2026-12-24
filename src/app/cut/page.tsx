import type { Metadata } from "next"
import { existsSync } from "fs"
import { join } from "path"
import { CutPageClient } from "@/components/cut/cut-page-client"
import { CUT_FILMS } from "@/components/cut/cut-films"
import { readCutRelease } from "@/lib/cut"
import { readSiteConfig } from "@/lib/editor/site-config"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "LinArt Cut — free video editor for Windows",
  description:
    "LinArt Cut is a free video editor for Windows 10 and 11: cutting, titles, subtitles, colour, sound, stabilisation, 360° footage and dubbing into other languages. It works on your own computer. No account, no watermark.",
  alternates: { canonical: "/cut" },
}

export default async function CutPage() {
  const [{ theme, content, styles }, release] = await Promise.all([readSiteConfig(), readCutRelease()])
  // A film that is not made yet is left out instead of showing an empty frame.
  const films = CUT_FILMS.filter((f) => existsSync(join(process.cwd(), "public", "assets", "cut", `${f.id}_en.mp4`))).map((f) => f.id)
  return <CutPageClient globalContent={content} theme={theme} styles={styles} release={release} films={films} />
}
