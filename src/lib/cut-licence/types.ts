import type { Language } from "@/lib/i18n-config"

type Pair = readonly [title: string, text: string]

/** Every sentence of the LinArt Cut pages that depends on the licence. */
export type LicenceWords = Record<
  Language,
  {
    badge: string
    openTitle: string
    openLead: string
    /** The two cards. */
    userTitle: string
    user: readonly Pair[]
    devTitle: string
    dev: readonly Pair[]
    /** The line below the cards. */
    naming: string
    endTitle: string
    /** Last item of the side column. */
    lastFact: Pair
    /** Goes into the story after "the editor is free all the same". */
    code: string
    /** Licence section at the end of /cut. */
    licence: string
  }
>

export type LicenceMode = {
  /** The cards say "allowed / not allowed" instead of "for users / for programmers". */
  rules: boolean
  /** The code can be seen: button to the repository, or "coming soon" while it has no address. */
  showsSource: boolean
  /** The line the licence terms ask for, the same in every language; "" = none. */
  namingLine: string
  words: LicenceWords
}
