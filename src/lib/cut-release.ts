import type { CutFile, CutRelease } from "@/lib/cut"
import type { Language } from "@/lib/i18n-config"

/**
 * THE PUBLISHED LINART CUT, all in one place. While neither file is complete (address, size, SHA-256) or the yes to the licence is
 * missing, there is no download button anywhere and /cut stays the information page. A signed update.json (src/lib/cut.ts) goes before this.
 *
 *   setup complete              big button = installer, below it the archive when that is complete too
 *   only the archive complete   big button = archive, the steps speak of unpacking
 *
 * url: a whole https address (GitHub Releases), or "/cut/<file>" when the file lies in the cut folder of this server.
 * size: exact size in bytes.   sha256: 64 characters, Get-FileHash <file>
 */
// TODO 2.7.1: size and sha256 of both files are empty until the build is finished; until then there is no button and no notice for the program.
//            node C:\Code\LinArtCut\drafts\release_268\finalize_271.mjs <setup.exe> <zip> <program folder> fills them in from the real files.
export const CUT_RELEASE = {
  version: "2.7.1",
  beta: true,
  published: "2027-01-02",
  setup: { file: "LinArtCut-2.7.1-setup.exe", url: "https://github.com/Vikinges/linart-cut/releases/download/v2.7.1-beta/LinArtCut-2.7.1-setup.exe", size: 0, sha256: "" },
  archive: { file: "LinArtCut-2.7.1.zip", url: "https://github.com/Vikinges/linart-cut/releases/download/v2.7.1-beta/LinArtCut-2.7.1.zip", size: 0, sha256: "" },
  /** Archive with the source code of FFmpeg and its GPL parts, offered beside the download; https or /cut/... Empty = no line about it. 2.7.1 has the same FFmpeg as 2.6.8 (finalize_271.mjs compares), so the archive of that release stays. */
  sourceUrl: "https://github.com/Vikinges/linart-cut/releases/download/v2.6.8-beta/LinArtCut-2.6.8-ffmpeg-source.zip",
  /** LibRaw 0.22.2 opens RAW photos (LGPL-2.1): its source code as published on libraw.org, offered beside the download. */
  rawSourceUrl: "https://github.com/Vikinges/linart-cut/releases/download/v2.7.1-beta/LibRaw-0.22.2.tar.gz",
  /**
   * What the program itself reads at /cut/update.json once a day, when its owner has allowed that: three lines for each language, each up to 200
   * characters, no addresses. Change them together with the version; scripts/check-cut-release.ts looks after that.
   */
  notes: {
    en: ["Video from pictures: time lapse, animation or slide show from one folder.", "Subtitles in 96 languages and with any font of your computer.", "Photos from the phone (HEIC) and RAW photos open by themselves."],
    de: ["Video aus Bildern: Zeitraffer, Animation oder Diashow aus einem Ordner.", "Untertitel in 96 Sprachen und mit jeder Schrift Ihres Computers.", "Fotos vom Handy (HEIC) und RAW-Fotos öffnen sich von selbst."],
    ru: ["Видео из картинок: таймлапс, анимация или слайд-шоу из одной папки.", "Субтитры на 96 языках и любым шрифтом компьютера.", "Фото с телефона (HEIC) и RAW открываются сами."],
  } as Record<Language, readonly string[]>,
  /** Vladimir's yes to the text in cut-licence/terms.ts: 31 December 2026, 18:50. The same text must lie in the program folder. */
  licenceApproved: true,
}

/**
 * The video in which Vladimir speaks about LinArt Cut, on /cut and on the home page. Empty = nothing is shown.
 * address: on YouTube; it plays on the page after a click (youtube-nocookie.com). A language without its own film shows nothing (Vladimir, 31 December 2026).
 */
export const OWNER_VIDEO: { address: Record<Language, string>; poster: string } = {
  address: { ru: "https://www.youtube.com/watch?v=4NNeajMTtlU", en: "", de: "" },
  poster: "/assets/cut/owner_gift_ru.jpg",
}

/** The paragraph about connecting a language model with the two guides in the program folder. true only when that is proven in the published build. */
export const MODEL_GUIDE = true as boolean

const ADDRESS = /^(?:https:\/\/[^\s"'<>]+|\/cut\/[A-Za-z0-9][A-Za-z0-9._-]*)$/

const complete = (f: CutFile): CutFile | null => (ADDRESS.test(f.url) && f.size > 0 && /^[0-9a-f]{64}$/i.test(f.sha256) ? { ...f, sha256: f.sha256.toLowerCase() } : null)

/** The content of /cut/update.json while no signed one lies in the cut folder. It has no "manifest" and no "signature", so nobody can take it for a signed release. */
export const cutNotice = () => ({
  version: CUT_RELEASE.version,
  published: CUT_RELEASE.published,
  notes: Object.fromEntries(Object.entries(CUT_RELEASE.notes).map(([language, lines]) => [language, lines.join("\n")])),
})

/** The release above, or null while it is not complete. */
export function staticCutRelease(): CutRelease | null {
  const r = CUT_RELEASE
  const setup = complete(r.setup), archive = complete(r.archive)
  const main = setup ?? archive
  if (!r.licenceApproved || !main) return null
  return {
    ...main,
    installer: Boolean(setup),
    archive: setup ? archive : null,
    version: r.version,
    beta: r.beta,
    published: r.published,
    sourceUrl: ADDRESS.test(r.sourceUrl) ? r.sourceUrl : "",
    rawSourceUrl: ADDRESS.test(r.rawSourceUrl) ? r.rawSourceUrl : "",
    updatesItself: false,
    notes: {},
  }
}
