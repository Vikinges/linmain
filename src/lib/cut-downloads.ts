import { prisma } from "@/lib/db"

/**
 * How often LinArt Cut was downloaded. GitHub counts every file of a release by itself; here only these totals are read and one line per day
 * is kept in SiteConfig. Nothing about visitors is stored or sent: no address, no cookie, no name.
 */
const KEY = "cut.downloads"
const RELEASES = "https://api.github.com/repos/Vikinges/linart-cut/releases?per_page=100"
/** Not more often than this is GitHub asked by visits of /cut/download. */
const PAUSE = 60 * 60 * 1000

type Totals = { setup: number; archive: number }
type Stored = { readAt: string; days: Record<string, Totals> }
export type CutDownloads = {
  /** false: GitHub did not answer, the numbers are those of readAt */
  live: boolean
  readAt: string | null
  total: Totals
  versions: Array<{ tag: string } & Totals>
  /** newest first; the numbers are the downloads that were added on that day */
  days: Array<{ day: string } & Totals>
}

type GithubRelease = { tag_name: string; draft?: boolean; assets?: Array<{ name: string; download_count: number }> }

const today = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(new Date())

function count(release: GithubRelease): Totals {
  const sum = (test: (name: string) => boolean) => (release.assets ?? []).filter((a) => test(a.name.toLowerCase())).reduce((n, a) => n + a.download_count, 0)
  return { setup: sum((n) => n.endsWith(".exe")), archive: sum((n) => n.endsWith(".zip") && !n.includes("source")) }
}

async function stored(): Promise<Stored | null> {
  const row = await prisma.siteConfig.findUnique({ where: { key: KEY } })
  const value = row?.value as unknown as Stored | undefined
  return value?.days ? value : null
}

async function ask(): Promise<GithubRelease[] | null> {
  try {
    const answer = await fetch(RELEASES, { cache: "no-store", headers: { Accept: "application/vnd.github+json", "User-Agent": "linart.club" }, signal: AbortSignal.timeout(6000) })
    return answer.ok ? ((await answer.json()) as GithubRelease[]).filter((r) => !r.draft) : null
  } catch {
    return null
  }
}

async function keep(before: Stored | null, total: Totals): Promise<Stored> {
  const value: Stored = { readAt: new Date().toISOString(), days: { ...before?.days, [today()]: total } }
  await prisma.siteConfig.upsert({ where: { key: KEY }, update: { value }, create: { key: KEY, value } })
  return value
}

const add = (a: Totals, b: Totals): Totals => ({ setup: a.setup + b.setup, archive: a.archive + b.archive })

/** For the administrator: asks GitHub now, keeps the line of today and returns everything. */
export async function readCutDownloads(): Promise<CutDownloads> {
  const before = await stored()
  const releases = await ask()
  const versions = (releases ?? []).map((r) => ({ tag: r.tag_name, ...count(r) }))
  const now = releases ? await keep(before, versions.reduce<Totals>(add, { setup: 0, archive: 0 })) : before
  const names = Object.keys(now?.days ?? {}).sort()
  const days = names.map((day, i) => {
    const here = now!.days[day], last = i ? now!.days[names[i - 1]] : { setup: 0, archive: 0 }
    return { day, setup: Math.max(0, here.setup - last.setup), archive: Math.max(0, here.archive - last.archive) }
  })
  return { live: !!releases, readAt: now?.readAt ?? null, total: names.length ? now!.days[names[names.length - 1]] : { setup: 0, archive: 0 }, versions, days: days.reverse() }
}

/** Called when somebody uses /cut/download, so that the days fill up without a visit of the administrator. Never disturbs the download. */
export async function noteCutDownloads(): Promise<void> {
  try {
    const before = await stored()
    if (before && Date.now() - Date.parse(before.readAt) < PAUSE) return
    const releases = await ask()
    if (releases) await keep(before, releases.map(count).reduce<Totals>(add, { setup: 0, archive: 0 }))
  } catch (error) {
    console.error("[cut] download numbers not kept", error)
  }
}
