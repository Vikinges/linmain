import type { Language } from "@/lib/i18n-config"

export type LocalizedString = Record<Language, string>
export type LocalizedHtml = Record<Language, string>

export type PageBlock =
  | HeroBlock
  | RichTextBlock
  | ImageBlock
  | ImageTextBlock
  | GalleryBlock
  | VideoBlock
  | PortfolioBlock
  | ProjectBlock
  | CtaBlock
  | FaqBlock
  | ContactBlock
  | DividerBlock
  | SpacerBlock
  | SocialBlock
  | ChatBlock
  | CutStoryBlock

export type HeroHighlightIcon = "server" | "shield" | "cloud" | "cpu" | "lock" | "map" | "sparkles"

export type HeroBlock = {
  id: string
  type: "hero"
  data: {
    /** Trust strip under the buttons, e.g. "Servers in Bavaria", "GDPR by design". */
    highlights?: Array<{
      icon: HeroHighlightIcon
      label: LocalizedString
    }>
    badge: LocalizedString
    title: LocalizedString
    subtitle: LocalizedString
    description: LocalizedHtml
    primaryCta: {
      label: LocalizedString
      url: string
    }
    secondaryCta: {
      label: LocalizedString
      url: string
    }
    image: {
      url: string
      alt: LocalizedString
    }
  }
}

export type RichTextBlock = {
  id: string
  type: "richText"
  data: {
    content: LocalizedHtml
    width: "full" | "narrow"
  }
}

export type ImageBlock = {
  id: string
  type: "image"
  data: {
    url: string
    alt: LocalizedString
    caption: LocalizedString
  }
}

export type ImageTextBlock = {
  id: string
  type: "imageText"
  data: {
    image: {
      url: string
      alt: LocalizedString
    }
    content: LocalizedHtml
    align: "left" | "right"
  }
}

export type GalleryBlock = {
  id: string
  type: "gallery"
  data: {
    images: Array<{
      id: string
      url: string
      alt: LocalizedString
      caption: LocalizedString
    }>
  }
}

export type VideoBlock = {
  id: string
  type: "video"
  data: {
    url: string
    title: LocalizedString
  }
}

export type PortfolioBlock = {
  id: string
  type: "portfolio"
  data: {
    title: LocalizedString
    subtitle: LocalizedString
    items: Array<{
      id: string
      kind: "map" | "video" | "locked" | "image"
      title: LocalizedString
      description: LocalizedHtml
      embedUrl: string
      imageUrl: string
      imageWidth?: number
      imageHeight?: number
      linkLabel: LocalizedString
      linkUrl: string
      /** Product mark next to the title: a key of BRAND_KEYS (src/components/brand/brand-mark.tsx) or an image URL. */
      logo?: string
    }>
  }
}

/** Icons for ProjectBlock `features` (lucide glyphs, mapped in page-renderer). */
export type ProjectFeatureIcon = "globe" | "zap" | "shield" | "terminal" | "monitor" | "lock" | "activity" | "server"

export type ProjectBadgeTone = "live" | "pilot" | "dev" | "soon" | "free" | "none"

export type ProjectBlock = {
  id: string
  type: "project"
  data: {
    title: LocalizedString
    description: LocalizedHtml
    image: {
      url: string
      alt: LocalizedString
      width?: number
      height?: number
    }
    linkLabel: LocalizedString
    linkUrl: string
    /** Optional per-language URL for the main button (e.g. the shop in EN / DE / RU); falls back to `linkUrl`. */
    linkUrlByLang?: LocalizedString
    align: "left" | "right"
    /** Status pill above the title. Omitted = "Live" (legacy default); tone "none" hides it. */
    badge?: {
      label: LocalizedString
      tone: ProjectBadgeTone
    }
    /** Optional second button next to the main one (e.g. App Store, demo, docs). */
    secondaryLink?: {
      label: LocalizedString
      url: string
      /** Optional per-language URL (e.g. a manual in EN / DE / RU); falls back to `url`. */
      urlByLang?: LocalizedString
    }
    /**
     * "side" (default): image to the right of the text.
     * "showcase": text + numbered steps on top, the image below in a browser-window frame (for wide product screenshots).
     */
    layout?: "side" | "showcase"
    /** Address shown in the browser-window frame of the showcase layout, e.g. "host.crm-iot.com/app/rentals". */
    showcaseUrl?: string
    /** "How it works" steps shown next to the text in the showcase layout. */
    steps?: Array<{
      title: LocalizedString
      text: LocalizedString
    }>
    /** Product mark next to the badge: a key of BRAND_KEYS (src/components/brand/brand-mark.tsx) or an image URL. */
    logo?: string
    /** Capability cards under the text, e.g. the ColdART features from crm-iot.com. `accent` is "r,g,b". */
    features?: Array<{
      icon: ProjectFeatureIcon
      accent: string
      kicker: LocalizedString
      title: LocalizedString
      text: LocalizedString
    }>
  }
}

export type CtaBlock = {
  id: string
  type: "cta"
  data: {
    title: LocalizedString
    description: LocalizedString
    buttonLabel: LocalizedString
    buttonUrl: string
  }
}

export type FaqBlock = {
  id: string
  type: "faq"
  data: {
    title: LocalizedString
    items: Array<{
      id: string
      question: LocalizedString
      answer: LocalizedHtml
    }>
  }
}

export type ContactBlock = {
  id: string
  type: "contact"
  data: {
    title: LocalizedString
    description: LocalizedString
    email: string
    phone: string
    address: LocalizedString
  }
}

export type DividerBlock = {
  id: string
  type: "divider"
  data: {
    style: "line" | "space"
  }
}

export type SpacerBlock = {
  id: string
  type: "spacer"
  data: {
    size: number
  }
}

export type SocialBlock = {
  id: string
  type: "social"
  data: {
    title: LocalizedString
    links: Array<{
      id: string
      label: LocalizedString
      url: string
      icon: string
    }>
  }
}

export type ChatBlock = {
  id: string
  type: "chat"
  data: {
    title: LocalizedString
    description: LocalizedString
  }
}

/** Why LinArt Cut is free (src/components/cut/cut-story.tsx). An empty field shows the built-in text of src/lib/cut-story.ts. */
export type CutStoryBlock = {
  id: string
  type: "cutStory"
  data: {
    title: LocalizedString
    lead: LocalizedString
    why: LocalizedHtml
  }
}

export type PageDocument = {
  id: string
  slug: string
  title: string
  blocks: PageBlock[]
  updatedAt: string
  publishedAt?: string
}

export const emptyLocalizedString = (): LocalizedString => ({
  en: "",
  de: "",
  ru: "",
})

export const emptyLocalizedHtml = (): LocalizedHtml => ({
  en: "",
  de: "",
  ru: "",
})
