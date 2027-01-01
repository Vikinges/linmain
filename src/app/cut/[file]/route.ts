import { after } from "next/server"
import { stat } from "fs/promises"
import { extname, join } from "path"
import { CUT_DIR, CUT_FILE_NAME, cutDownloadUrl, readCutRelease } from "@/lib/cut"
import { noteCutDownloads } from "@/lib/cut-downloads"
import { cutNotice } from "@/lib/cut-release"
import { fileResponse } from "@/lib/file-response"

/**
 * linart.club/cut/<file> — the LinArt Cut update folder (CUT_DIR volume, see src/lib/cut.ts).
 *   update.json   asked by every installed program once a day: never cached
 *                 no signed file in CUT_DIR: a plain notice, number of the version and three lines (cut-release.ts); the program loads nothing because of it
 *   *.zip         the program; people load it whole, the program reads the parts it needs with Range
 *   *.gz          the list of files of a version, sent as it is (its checksum is in the signed feed)
 *                 with CUT_DOWNLOAD_BASE set: 302 to the server that has it; browsers and the updater keep their Range
 *   download      302 to the current version, for links that should not change
 */
const CONTENT_TYPES: Record<string, string> = {
  ".json": "application/json; charset=utf-8",
  ".zip": "application/zip",
  ".gz": "application/gzip",
  ".exe": "application/vnd.microsoft.portable-executable",
}

/** What programs without a release key read. null while there is no complete release: then the answer stays 404, "nothing published". */
async function notice(request: Request): Promise<Response | null> {
  const release = await readCutRelease()
  if (!release || release.updatesItself) return null
  const body = JSON.stringify(cutNotice())
  return new Response(request.method === "HEAD" ? null : body, { headers: { "Content-Type": CONTENT_TYPES[".json"], "Cache-Control": "no-cache, no-transform" } })
}

async function serve(request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  let unreachable = false

  if (file === "download") {
    after(noteCutDownloads)
    const release = await readCutRelease()
    return new Response(null, { status: 302, headers: { Location: release?.url ?? "/cut", "Cache-Control": "no-store" } })
  }

  if (!CUT_FILE_NAME.test(file)) return new Response("Not found", { status: 404 })

  // A file that is still here is served from here as the last resort, when no other server answers.
  if (file.endsWith(".zip")) {
    const release = await readCutRelease()
    const elsewhere = release?.file === file ? await cutDownloadUrl(release) : ""
    if (elsewhere) return new Response(null, { status: 302, headers: { Location: elsewhere, "Cache-Control": "no-store" } })
    unreachable = elsewhere === null
  }

  const filePath = join(CUT_DIR, file)
  let size: number
  try {
    const info = await stat(filePath)
    if (!info.isFile()) return new Response("Not found", { status: 404 })
    size = info.size
  } catch {
    if (file === "update.json") return (await notice(request)) ?? new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } })
    if (unreachable) return new Response("The download server does not answer right now. Please try again in a few minutes.", { status: 503, headers: { "Retry-After": "300", "Cache-Control": "no-store" } })
    return new Response("Not found", { status: 404 })
  }

  const ext = extname(file).toLowerCase()
  const headers = new Headers({ "Content-Type": CONTENT_TYPES[ext] || "application/octet-stream" })
  // no-transform: a proxy must not pack or change the bytes, their checksums are signed
  headers.set("Cache-Control", file === "update.json" ? "no-cache, no-transform" : "public, max-age=86400, no-transform")
  if (ext === ".zip" || ext === ".exe") headers.set("Content-Disposition", `attachment; filename="${file}"`)
  return fileResponse(request, filePath, size, headers)
}

export const GET = serve
export const HEAD = serve
