import { createPublicKey, verify } from "crypto"
import { readFile, stat } from "fs/promises"
import { join } from "path"

/**
 * LinArt Cut (free Windows video editor) is released into CUT_DIR, a volume next to the app (/opt/linart/cut on the VPS):
 *   update.json                       the signed feed, asked by every installed program
 *   LinArtCut-<version>.zip           the whole program folder; the program reads only the parts it needs (HTTP Range)
 *   LinArtCut-<version>.files.json.gz the list of its files with checksums
 * All three are made by tools/release_cut.py of the program; format: docs/v20/update.md there. File names and format are a
 * contract with the installed programs.
 */
export const CUT_DIR = process.env.CUT_DIR || join(process.cwd(), "cut")

/**
 * Public half of the release key of LinArt Cut (linartvoice/updater/keys.py has the same). Not a secret.
 * EMPTY until the key is made together with the owner: then nothing is trusted and the page says "coming soon".
 * CUT_PUBLIC_KEY is for local tests with a throw-away key.
 */
const RELEASE_PUBLIC_KEY = process.env.CUT_PUBLIC_KEY || ""

/** Names the /cut/<file> route may serve: no sub-folders, no half uploaded files (*.up). */
export const CUT_FILE_NAME = /^[A-Za-z0-9][A-Za-z0-9._-]{0,120}\.(?:json|zip|gz|exe)$/

export type CutRelease = {
  version: string
  published: string
  /** File name of the program inside CUT_DIR. */
  file: string
  size: number
  sha256: string
  notes: Record<string, string>
}

let cache: { at: number; release: CutRelease | null } | null = null
const CACHE_MS = 60 * 1000

/** The current release, only with a valid signature and when its file is really there. null = nothing to download. */
export async function readCutRelease(): Promise<CutRelease | null> {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.release
  const release = await loadRelease()
  cache = { at: Date.now(), release }
  return release
}

async function loadRelease(): Promise<CutRelease | null> {
  if (!RELEASE_PUBLIC_KEY) return null
  try {
    const envelope = JSON.parse(await readFile(join(CUT_DIR, "update.json"), "utf8")) as { manifest?: string; signature?: string }
    if (!envelope.manifest || !envelope.signature) return null
    const bytes = Buffer.from(envelope.manifest, "base64")
    const key = createPublicKey(RELEASE_PUBLIC_KEY.replace(/\\n/g, "\n"))
    // Signed as r||s (IEEE P1363), like LinArt Duet
    if (!verify("sha256", bytes, { key, dsaEncoding: "ieee-p1363" }, Buffer.from(envelope.signature, "base64"))) {
      console.error("cut: update.json signature is not valid")
      return null
    }
    const m = JSON.parse(bytes.toString("utf8")) as Partial<CutRelease> & { product?: string; url?: string }
    if (m.product !== "LinArtCut" || !m.version || !m.url || !CUT_FILE_NAME.test(m.url) || !m.size || m.sha256?.length !== 64) {
      console.error("cut: update.json does not describe a local file")
      return null
    }
    if ((await stat(join(CUT_DIR, m.url))).size !== m.size) {
      console.error("cut: the program file has another size than announced")
      return null
    }
    return { version: m.version, published: m.published || "", file: m.url, size: m.size, sha256: m.sha256, notes: m.notes || {} }
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") console.error("cut: cannot read update.json", error)
    return null
  }
}
