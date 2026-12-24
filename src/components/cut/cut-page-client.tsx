"use client"

import { PublicPage } from "@/components/editor/public-page"
import { CutLanding } from "@/components/cut/cut-landing"
import type { HomepageContent, TextStyles } from "@/lib/content-config"
import type { CutRelease } from "@/lib/cut"
import type { ThemeConfig } from "@/lib/theme-config"

type Props = {
  globalContent: HomepageContent
  theme: ThemeConfig
  styles: TextStyles
  release: CutRelease | null
  films: string[]
}

/** linart.club/cut inside the normal public page frame. */
export function CutPageClient({ globalContent, theme, styles, release, films }: Props) {
  return (
    <PublicPage
      blocks={[]}
      globalContent={globalContent}
      theme={theme}
      styles={styles}
      // key: rebuilt on a language switch, see the PageRenderer note in PublicPage (browser page translation)
      renderExtra={(language) => <CutLanding key={language} language={language} release={release} films={films} />}
    />
  )
}
