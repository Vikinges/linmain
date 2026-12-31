"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { PublicPage } from "@/components/editor/public-page"
import { CutNewsPost } from "@/components/cut/cut-release-sections"
import { CUT_NEWS } from "@/lib/cut-news"
import { releaseWords } from "@/lib/cut-release-words"
import { CUT_TERMS } from "@/lib/cut-licence/terms"
import type { HomepageContent, TextStyles } from "@/lib/content-config"
import type { Language } from "@/lib/i18n-config"
import type { ThemeConfig } from "@/lib/theme-config"

type Frame = { globalContent: HomepageContent; theme: ThemeConfig; styles: TextStyles }

/** linart.club/cut/news/<slug> inside the normal public page frame. */
export function CutNewsPageClient({ slug, ...frame }: Frame & { slug: string }) {
  const news = CUT_NEWS.find((item) => item.slug === slug)
  return <PublicPage blocks={[]} {...frame} renderExtra={(language) => news && <CutNewsPost key={language} news={news} language={language} />} />
}

/** The text as it lies in the program folder: a heading is a numbered line without a full stop (or a line that ends in a colon), everything else a paragraph. */
function Terms({ text, lang }: { text: string; lang: string }) {
  return (
    <div lang={lang} className="space-y-4 leading-relaxed text-gray-300">
      {text
        .trim()
        .split("\n")
        .filter(Boolean)
        .slice(1) // the first line is the title of the page
        .map((line, index) =>
          line.length < 120 && (/^\d\. .*[^.]$/.test(line) || /:$/.test(line)) ? (
            <h2 key={index} className="pt-4 text-xl font-semibold text-white">
              {line}
            </h2>
          ) : (
            <p key={index} className={/^(\d\.|-) /.test(line) ? "pl-5 -indent-5" : ""}>
              {line}
            </p>
          ),
        )}
    </div>
  )
}

function Licence({ language }: { language: Language }) {
  const t = releaseWords(language)
  return (
    <article className="mx-auto max-w-3xl space-y-8 px-4">
      <Link href="/cut" className="inline-flex items-center gap-2 text-sm font-semibold text-[#e7c88a] hover:text-white">
        <ArrowLeft className="h-4 w-4" aria-hidden />
        {t.back}
      </Link>
      <h1 className="text-4xl font-bold tracking-tight text-white">{t.licenceTitle}</h1>
      {t.licencePrevails && <p className="text-sm text-gray-400">{t.licencePrevails}</p>}
      <Terms text={CUT_TERMS[language]} lang={language} />
      {t.licenceFull && (
        <details className="rounded-xl border border-white/10 bg-gray-900/60 p-6">
          <summary className="cursor-pointer font-semibold text-white">{t.licenceFull}</summary>
          <div className="pt-6">
            <Terms text={CUT_TERMS.de} lang="de" />
          </div>
        </details>
      )}
    </article>
  )
}

/** linart.club/cut/licence */
export function CutLicencePageClient(frame: Frame) {
  return <PublicPage blocks={[]} {...frame} renderExtra={(language) => <Licence key={language} language={language} />} />
}
