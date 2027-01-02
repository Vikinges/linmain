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
export const CUT_RELEASE = {
  version: "2.7.1",
  beta: true,
  published: "2027-01-02",
  setup: { file: "LinArtCut-2.7.1-setup.exe", url: "https://github.com/Vikinges/linart-cut/releases/download/v2.7.1-beta/LinArtCut-2.7.1-setup.exe", size: 451279378, sha256: "cddc103b46bfcb8420c2fb1ea36aafe312d725fc5013b2aa7398afaba73b7c71" },
  archive: { file: "LinArtCut-2.7.1.zip", url: "https://github.com/Vikinges/linart-cut/releases/download/v2.7.1-beta/LinArtCut-2.7.1.zip", size: 587073595, sha256: "e2faa319ec562c6608b144383b97246d1d326cbc0f6e7ca802ad1f1d25759489" },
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

/**
 * "What's new, with pictures" lies on GitHub, not on this server (Vladimir, 2 January 2027): whats-new/<version>/ in the repository of the downloads,
 * for every version in three languages. It has to be there before the site with that version goes live.
 */
export const whatsNewUrl = (language: Language, version: string = CUT_RELEASE.version) => `https://github.com/Vikinges/linart-cut/blob/main/whats-new/${version}/README${language === "en" ? "" : `.${language}`}.md`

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
