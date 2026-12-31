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
  version: "2.6.8",
  beta: true,
  published: "2026-12-31",
  setup: { file: "LinArtCut-2.6.8-setup.exe", url: "https://github.com/Vikinges/linart-cut/releases/download/v2.6.8-beta/LinArtCut-2.6.8-setup.exe", size: 450285457, sha256: "3a3c2c5463a35fa4c721d993d20faa607904558bb48199f5035ffc3f29c2dbd1" },
  archive: { file: "LinArtCut-2.6.8.zip", url: "https://github.com/Vikinges/linart-cut/releases/download/v2.6.8-beta/LinArtCut-2.6.8.zip", size: 585967715, sha256: "2881a0730944742bdbe97e5611d31138d778d8ee5c5b3291a4e3fb5e0cb8b0ea" },
  /** Archive with the source code of FFmpeg and its GPL parts, offered beside the download; https or /cut/... Empty = no line about it. */
  sourceUrl: "https://github.com/Vikinges/linart-cut/releases/download/v2.6.8-beta/LinArtCut-2.6.8-ffmpeg-source.zip",
  /** Vladimir's yes to the text in cut-licence/terms.ts: 31 December 2026, 18:50. The same text must lie in the program folder. */
  licenceApproved: true,
}

/**
 * The video in which Vladimir speaks about LinArt Cut, on /cut and on the home page. Empty = nothing is shown.
 * address: /assets/... or https://....mp4 plays on the page, an address on YouTube opens in a new tab. A missing language falls back to ru and says so.
 */
export const OWNER_VIDEO: { address: Record<Language, string>; poster: string } = {
  address: { ru: "", en: "", de: "" },
  poster: "",
}

/** The paragraph about connecting a language model with the two guides in the program folder. true only when that is proven in the published build. */
export const MODEL_GUIDE = true as boolean

const ADDRESS = /^(?:https:\/\/[^\s"'<>]+|\/cut\/[A-Za-z0-9][A-Za-z0-9._-]*)$/

const complete = (f: CutFile): CutFile | null => (ADDRESS.test(f.url) && f.size > 0 && /^[0-9a-f]{64}$/i.test(f.sha256) ? { ...f, sha256: f.sha256.toLowerCase() } : null)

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
    updatesItself: false,
    notes: {},
  }
}
