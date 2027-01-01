/**
 * Do version, file names, addresses, news and the notice for the program belong together?
 *   npx tsx scripts/check-cut-release.ts            the release must be complete
 *   npx tsx scripts/check-cut-release.ts --draft    sizes and checksums may still be missing
 *   ... https://linart.club                         also reads <address>/cut/update.json and compares
 */
import { CUT_NEWS } from "../src/lib/cut-news"
import { CUT_RELEASE as r, cutNotice, staticCutRelease } from "../src/lib/cut-release"

const faults: string[] = []
const check = (ok: boolean, what: string) => { if (!ok) faults.push(what) }
const LANGUAGES = ["en", "de", "ru"] as const

function notice(n: { version?: unknown; published?: unknown; notes?: Record<string, string> }, where: string) {
  check(n.version === r.version, `${where}: version ${n.version} instead of ${r.version}`)
  check(n.published === r.published, `${where}: published`)
  check(!("manifest" in n) && !("signature" in n), `${where}: looks like a signed feed`)
  for (const language of LANGUAGES) {
    const lines = (n.notes?.[language] ?? "").split("\n")
    check(lines.length === 3 && lines.every((line) => line.trim() && line.length <= 200), `${where}: ${language} needs three lines of up to 200 characters`)
    check(!/:\/\/|www\./.test(lines.join()), `${where}: ${language} holds an address`)
  }
}

async function main() {
  const args = process.argv.slice(2), site = args.find((x) => x.startsWith("http"))
  check(/^\d+\.\d+\.\d+$/.test(r.version) && /^\d{4}-\d\d-\d\d$/.test(r.published), "version or date")
  for (const [f, name] of [[r.setup, `LinArtCut-${r.version}-setup.exe`], [r.archive, `LinArtCut-${r.version}.zip`]] as const) {
    check(f.file === name, `file name ${f.file} instead of ${name}`)
    check(f.url.endsWith(`/v${r.version}-beta/${name}`), `address of ${name}`)
  }
  check(CUT_NEWS[0].slug === r.version.replaceAll(".", "-") && CUT_NEWS[0].date === r.published, "the newest post belongs to another version")
  notice(cutNotice(), "cut-release.ts")
  if (!args.includes("--draft")) check(Boolean(staticCutRelease()?.installer && staticCutRelease()?.archive), "size or sha256 is still missing: no button on the site")
  if (site) {
    const answer = await fetch(new URL("/cut/update.json", site), { redirect: "manual" })
    check(answer.status === 200, `${site}: status ${answer.status}`)
    check(answer.headers.get("content-type") === "application/json; charset=utf-8", `${site}: content type`)
    check(/no-cache/.test(answer.headers.get("cache-control") ?? ""), `${site}: cache`)
    check(!answer.headers.has("set-cookie"), `${site}: sets a cookie`)
    if (answer.status === 200) notice(await answer.json(), site)
    const head = await fetch(new URL("/cut/update.json", site), { method: "HEAD", redirect: "manual" })
    check(head.status === 200 && (await head.text()) === "", `${site}: HEAD`)
  }
  console.log(faults.length ? "WRONG\n  " + faults.join("\n  ") : `OK ${r.version}${site ? " and " + site : ""}`)
  process.exitCode = faults.length ? 1 : 0
}
void main()
