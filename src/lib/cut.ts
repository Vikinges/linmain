import { createPublicKey, verify } from "crypto"
import { readFile, stat } from "fs/promises"
import { join } from "path"
import { staticCutRelease } from "@/lib/cut-release"

/**
 * LinArt Cut (free Windows video editor) is released into CUT_DIR, a volume next to the app (/opt/linart/cut on the VPS):
 *   update.json                       the signed feed, asked by every installed program
 *   LinArtCut-<version>.zip           the whole program folder; the program reads only the parts it needs (HTTP Range)
 *   LinArtCut-<version>.files.json.gz the list of its files with checksums
 * All three are made by tools/release_cut.py of the program; format: docs/v20/update.md there. File names and format are a
 * contract with the installed programs.
 * The zip may live elsewhere (CUT_DOWNLOAD_BASE below); the two small files always stay here.
 */
export const CUT_DIR = process.env.CUT_DIR || join(process.cwd(), "cut")

/**
 * Public half of the release key of LinArt Cut (linartvoice/updater/keys.py has the same). Not a secret.
 * EMPTY until the key is made together with the owner: then nothing is trusted and the page says "coming soon".
 * CUT_PUBLIC_KEY is for local tests with a throw-away key.
 */
const RELEASE_PUBLIC_KEY = process.env.CUT_PUBLIC_KEY || ""

const httpsBase = (value: string | undefined) => (value && /^https:\/\/[^\s?#]+$/.test(value.trim()) ? value.trim().replace(/\/*$/, "/") : "")

/**
 * Where the heavy zip is fetched from, in this order; each is a folder address, the file name of the signed feed is added to it.
 *   CUT_DOWNLOAD_BASE    the owner's own server, e.g. https://downloads.example/linart-cut/
 *   CUT_DOWNLOAD_MIRROR  optional reserve for when that server is off
 * Both empty = the zip is served from CUT_DIR, as before. Name, size and SHA-256 always come from the signed feed on this
 * site, so another host cannot slip in another file: the program checks every byte, people can compare the checksum.
 */
const DOWNLOAD_BASES = [process.env.CUT_DOWNLOAD_BASE, process.env.CUT_DOWNLOAD_MIRROR].map(httpsBase).filter(Boolean)

/** Names the /cut/<file> route may serve: no sub-folders, no half uploaded files (*.up). */
export const CUT_FILE_NAME = /^[A-Za-z0-9][A-Za-z0-9._-]{0,120}\.(?:json|zip|gz|exe)$/

/** One file people can load. url: a whole https address, or /cut/<file> on this site. */
export type CutFile = { file: string; url: string; size: number; sha256: string }

export type CutRelease = {
  version: string
  published: string
  /** File name of the program inside CUT_DIR. */
  file: string
  size: number
  sha256: string
  notes: Record<string, string>
  /** Where the button leads: a whole https address, or /cut/<file> on this site. */
  url: string
  beta: boolean
  /** Archive with the source code of FFmpeg and its GPL parts; "" = none. */
  sourceUrl: string
  /** Archive with the source code of LibRaw (RAW photos, LGPL); "" = none. */
  rawSourceUrl: string
  /** false: the program does not look for updates, the pages must not promise it. */
  updatesItself: boolean
  /** true: file, url, size and sha256 are those of the installer; false: of the zip. */
  installer: boolean
  /** The zip beside the installer. */
  archive: CutFile | null
}

let cache: { at: number; release: CutRelease | null } | null = null
const CACHE_MS = 60 * 1000

/** The current release, only with a valid signature and when its file is really there. null = nothing to download. */
export async function readCutRelease(): Promise<CutRelease | null> {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.release
  const release = (await loadRelease()) ?? (await fixedRelease())
  cache = { at: Date.now(), release }
  return release
}

/** The release written down in cut-release.ts. A file that should lie on this server must really be there, whole. */
async function fixedRelease(): Promise<CutRelease | null> {
  const release = staticCutRelease()
  if (!release) return null
  for (const f of [release, release.archive]) {
    if (!f?.url.startsWith("/cut/")) continue
    const size = await stat(join(CUT_DIR, f.url.slice(5))).then((info) => info.size, () => -1)
    if (size === f.size) continue
    console.error(`cut: ${f.file} is not in the cut folder with the size written in cut-release.ts`)
    return f === release ? null : { ...release, archive: null }
  }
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
    // When the zip lives elsewhere, its size is checked there when somebody downloads (cutDownloadUrl): a server that is off for a
    // moment must not turn the page back to "coming soon".
    if (!DOWNLOAD_BASES.length && (await stat(join(CUT_DIR, m.url))).size !== m.size) {
      console.error("cut: the program file has another size than announced")
      return null
    }
    return { version: m.version, published: m.published || "", file: m.url, size: m.size, sha256: m.sha256, notes: m.notes || {}, url: `/cut/${m.url}`, beta: false, sourceUrl: "", rawSourceUrl: "", updatesItself: true, installer: false, archive: null }
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") console.error("cut: cannot read update.json", error)
    return null
  }
}

const reachable = new Map<string, { at: number; ok: boolean }>()

/** Does this address have the announced file, whole and readable in parts? Remembered for a minute. */
async function hasFile(url: string, size: number): Promise<boolean> {
  const known = reachable.get(url)
  if (known && Date.now() - known.at < CACHE_MS) return known.ok
  let ok = false
  try {
    const answer = await fetch(url, { method: "HEAD", redirect: "follow", cache: "no-store", headers: { "Accept-Encoding": "identity" }, signal: AbortSignal.timeout(4000) })
    ok = answer.ok && Number(answer.headers.get("content-length")) === size && answer.headers.get("accept-ranges") === "bytes"
    if (!ok) console.error(`cut: ${new URL(url).host} does not have the announced file (status ${answer.status})`)
  } catch {
    console.error(`cut: ${new URL(url).host} does not answer`)
  }
  if (reachable.size > 8) reachable.clear() // addresses of old versions
  reachable.set(url, { at: Date.now(), ok })
  return ok
}

/**
 * The address outside this site that has the current zip right now, the first of DOWNLOAD_BASES that answers.
 * "" = none is set, serve the file from CUT_DIR. null = set, but none answers.
 */
export async function cutDownloadUrl(release: CutRelease): Promise<string | null> {
  if (!DOWNLOAD_BASES.length) return ""
  for (const base of DOWNLOAD_BASES) if (await hasFile(base + release.file, release.size)) return base + release.file
  return null
}
