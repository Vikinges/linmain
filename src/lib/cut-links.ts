import type { Language } from "@/lib/i18n-config"

/**
 * Addresses of LinArt Cut that the page shows. The same two stand in linartvoice/version.py of the program (SUPPORT_URL, REPO_URL).
 */

/** PayPal's own support page, a plain link: no script, no tracking, nothing about the visitor is attached. */
export const SUPPORT_URL = "https://www.paypal.com/donate/?hosted_button_id=ZP6RJAUQEQR9G"

/** The public repository. Empty = the page shows no link. */
export const REPO_URL: string = ""

/** The channel with all films. */
export const CHANNEL_URL = "https://www.youtube.com/@LinArt"

/**
 * Films about LinArt Cut that are public on the channel, one address per language: a missing one falls back to Russian, and the link says so.
 * Plain links in a new tab, no player in the page: nothing is asked from YouTube before the click. A film that is not published has no entry.
 */
const FILMS = {
  /** the main film: everything in a minute */
  minute: { ru: "https://www.youtube.com/watch?v=ttVM4Nh8c7s" },
  music: { ru: "https://www.youtube.com/watch?v=ttVM4Nh8c7s&t=36s" },
  shake: { ru: "https://www.youtube.com/watch?v=1LVfFtBp0zI" },
  say: { ru: "https://www.youtube.com/watch?v=MApvjcuNzhg" },
  assistant: { ru: "https://www.youtube.com/watch?v=Q7PzDu5HU64" },
  dissolve: { ru: "https://www.youtube.com/watch?v=n8ta3BmeVH8" },
  agent: { ru: "https://www.youtube.com/watch?v=33ne9jze3l8" },
  look360: { ru: "https://www.youtube.com/watch?v=oxjMRn33ugY" },
} satisfies Record<string, Partial<Record<Language, string>>>

export type CutFilmId = keyof typeof FILMS

/** Address of a film for a visitor, and whether it is in Russian although the visitor reads another language. null = not published. */
export function filmLink(id: string | undefined, language: Language): { url: string; russian: boolean } | null {
  const film: Partial<Record<Language, string>> | undefined = id && id in FILMS ? FILMS[id as CutFilmId] : undefined
  const url = film?.[language] || film?.ru
  return url ? { url, russian: language !== "ru" && !film?.[language] } : null
}
