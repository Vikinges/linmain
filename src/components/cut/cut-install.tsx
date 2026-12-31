"use client"

import type { ReactNode } from "react"
import { ArrowDown, Check, ChevronDown, Film, MousePointer2 } from "lucide-react"
import { MODEL_GUIDE } from "@/lib/cut-release"
import { releaseWords } from "@/lib/cut-release-words"
import { setupWords } from "@/lib/cut-setup-words"
import type { CutFile, CutRelease } from "@/lib/cut"
import type { Language } from "@/lib/i18n-config"

const code = "mt-2 block select-all break-all rounded-lg bg-black/40 px-3 py-2 font-mono text-xs leading-relaxed text-gray-200"
/** All pictures are drawn here with plain boxes: no screenshots, no foreign signs. */
const stage = "relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-t-xl border-b border-white/10 bg-[#0f0f0f] p-5"
const pressed = "rounded-md ring-2 ring-[#d8b26a] ring-offset-2"

const Pointer = ({ className }: { className: string }) => <MousePointer2 className={`absolute h-7 w-7 fill-white text-black ${className}`} strokeWidth={1.5} />

/** The mark of LinArt Cut, in small: a pencil point. */
const Mark = ({ className }: { className: string }) => (
  <svg viewBox="0 0 48 60" className={className}>
    <path d="M4 8q10-8 20-6v28H4z" fill="#f2f2f2" />
    <path d="M24 2q12-2 20 6v22H24z" fill="#8d8d8d" />
    <path d="M6 34h36L24 58z" fill="#d8b26a" />
  </svg>
)

function PictureDownload({ button, file }: { button: string; file: string }) {
  return (
    <div className={stage} aria-hidden>
      <div className="flex w-full flex-col items-center gap-3">
        <span className="relative rounded-xl bg-[#d8b26a] px-5 py-3 text-center text-sm font-semibold text-[#1a1409]">
          {button}
          <Pointer className="-bottom-4 -right-2" />
        </span>
        <ArrowDown className="h-7 w-7 text-[#d8b26a]" />
        <span className="flex max-w-full items-center gap-3 rounded-lg border border-white/15 bg-[#1f1f1f] px-4 py-3">
          <Mark className="h-8 w-7 shrink-0" />
          <span className="min-w-0 break-all font-mono text-xs text-gray-200">{file}</span>
        </span>
      </div>
    </div>
  )
}

function PictureBlue({ title, more, run }: { title: string; more: string; run: string }) {
  const number = "absolute -left-3 -top-3 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#d8b26a] text-xs font-bold text-[#1a1409]"
  return (
    <div className={stage} aria-hidden>
      <div className="flex h-full w-full flex-col justify-between rounded-md bg-[#1c5aa6] p-4 text-white">
        <div className="space-y-3">
          <p className="text-sm font-semibold leading-snug">{title}</p>
          <span className="block h-1.5 w-4/5 rounded bg-white/25" />
          <span className="block h-1.5 w-3/5 rounded bg-white/25" />
          <span className={`relative ml-3 inline-block px-2 py-1 text-xs underline ring-offset-[#1c5aa6] ${pressed}`}>
            <span className={number}>1</span>
            {more}
          </span>
        </div>
        <span className={`relative self-end border border-white bg-[#1c5aa6] px-3 py-1.5 text-xs font-semibold ring-offset-[#1c5aa6] ${pressed}`}>
          <span className={number}>2</span>
          {run}
        </span>
      </div>
    </div>
  )
}

function PictureStart({ drop }: { drop: string }) {
  return (
    <div className={stage} aria-hidden>
      <div className="flex w-full items-center gap-4">
        <span className="flex shrink-0 flex-col items-center gap-1.5 text-xs text-gray-200">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl border border-white/15 bg-[#1f1f1f]">
            <Mark className="h-9 w-8" />
          </span>
          LinArt Cut
        </span>
        <span className="relative flex-1 overflow-hidden rounded-lg border border-white/20 bg-[#1a1a1a]">
          <span className="flex gap-1.5 border-b border-white/10 px-3 py-2">
            <span className="h-2 w-10 rounded bg-white/25" />
            <span className="h-2 w-6 rounded bg-white/15" />
            <span className="ml-auto h-2 w-8 rounded bg-[#d8b26a]" />
          </span>
          <span className="m-3 flex flex-col items-center gap-2 rounded-lg border-2 border-dashed border-[#d8b26a]/70 px-3 py-5 text-center text-xs font-semibold text-gray-100">
            <Film className="h-7 w-7 text-[#d8b26a]" />
            {drop}
          </span>
          <Pointer className="bottom-1 right-8" />
        </span>
      </div>
    </div>
  )
}

function Fold({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group rounded-xl border border-white/10 bg-gray-900/60">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl p-5 font-semibold text-white focus-visible:outline-2 focus-visible:outline-[#d8b26a] [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown className="h-5 w-5 shrink-0 text-[#d8b26a] transition group-open:rotate-180 motion-reduce:transition-none" aria-hidden />
      </summary>
      <div className="space-y-4 border-t border-white/10 p-5 leading-relaxed text-gray-300">{children}</div>
    </details>
  )
}

/** Three steps with pictures for people who have never done this; everything else is folded. */
export function CutInstall({ release, language, title }: { release: CutRelease; language: Language; title: string }) {
  const t = releaseWords(language), s = setupWords(language)
  const steps = release.installer ? s.setupSteps : s.zipSteps
  const pictures = [
    <PictureDownload key="1" button={s.button} file={release.file} />,
    <PictureBlue key="2" title={s.blue} more={s.more} run={s.run} />,
    <PictureStart key="3" drop={s.drop} />,
  ]
  const files: CutFile[] = release.archive ? [release, release.archive] : [release]
  return (
    <section id="install" className="scroll-mt-28 space-y-8">
      <h2 className="text-3xl font-bold text-white md:text-4xl">{title}</h2>
      <ol className="grid gap-5 lg:grid-cols-3">
        {steps.map(([name, text], index) => (
          <li key={name} className="flex flex-col rounded-xl border border-white/10 bg-[#171614]">
            {pictures[index]}
            <div className="space-y-2 p-5">
              <p className="flex items-center gap-3 text-xl font-semibold text-white">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#d8b26a] text-base text-[#e7c88a]">{index + 1}</span>
                {name}
              </p>
              <p className="text-pretty leading-relaxed text-gray-300">{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="flex gap-3 text-pretty leading-relaxed text-gray-200">
        <Check className="mt-1 h-5 w-5 shrink-0 text-[#d8b26a]" aria-hidden />
        {s.updates}
      </p>
      {/* a block of its own: MODEL_GUIDE in cut-release.ts takes it out */}
      {MODEL_GUIDE && (
        <div className="space-y-2 border-l-2 border-[#d8b26a] pl-5" data-testid="cut-guide">
          <h3 className="text-xl font-semibold text-white">{t.guideTitle}</h3>
          <p className="max-w-3xl leading-relaxed text-gray-300">{t.guide}</p>
        </div>
      )}
      <div className="space-y-3">
        <Fold title={s.whyBlue}>
          <p>{t.screenLead}</p>
          <p>{t.screenOnly}</p>
          <p>{t.screenBlocked}</p>
        </Fold>
        <Fold title={s.checkTitle}>
          <p>{t.checkLead}</p>
          <p>{t.checkSteps[0]}</p>
          <p>{t.checkSteps[1]}</p>
          {files.map((file) => (
            <div key={file.file}>
              {files.length > 1 && <p className="font-semibold text-white">{file.file}</p>}
              <code className={code}>{`Get-FileHash "$HOME\\Downloads\\${file.file}"`}</code>
            </div>
          ))}
          <p>{t.checkSteps[2]}</p>
          {files.map((file) => (
            <div key={file.file}>
              {files.length > 1 && <p className="font-semibold text-white">{file.file}</p>}
              <code className={code} data-testid="cut-sha">
                {file.sha256}
              </code>
            </div>
          ))}
          <p>{t.checkWrong}</p>
        </Fold>
        {release.archive && (
          <Fold title={s.archive}>
            <p>{s.archiveText}</p>
            <a href={release.archive.url} className="inline-block font-semibold text-[#e7c88a] underline underline-offset-4 hover:text-white">
              {release.archive.file}
            </a>
          </Fold>
        )}
      </div>
    </section>
  )
}
