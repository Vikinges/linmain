/**
 * Android versions of the apps on the home page, found by the App Store id in the card's link.
 * `live: true` only after Google has published the app: before that the Play page answers 404.
 */
const ANDROID_APPS: Record<string, { pkg: string; live: boolean }> = {
  "6782025663": { pkg: "club.linart.app", live: false }, // LinArt Smart Home IoT
  "6783413456": { pkg: "club.linart.lscled", live: false }, // LSC LED Doc
  "6785651800": { pkg: "club.linart.qr3d", live: false }, // QR 3D
  "6812634571": { pkg: "club.linart.proav", live: false }, // ProAV Control
  "6799751631": { pkg: "club.linart.consultant", live: false }, // LinArt Ai Operator
  "6834845586": { pkg: "club.linart.linet", live: false }, // LiNet Gefahr-Mesh
}

export function androidAppFor(...urls: string[]): { url: string; live: boolean } | null {
  for (const url of urls) {
    const id = url.match(/apps\.apple\.com\/.*\bid(\d+)/)?.[1]
    const app = id ? ANDROID_APPS[id] : undefined
    if (app) return { url: `https://play.google.com/store/apps/details?id=${app.pkg}`, live: app.live }
  }
  return null
}

export const ANDROID_LABEL = {
  live: { en: "Get it on Google Play", de: "Bei Google Play laden", ru: "Скачать в Google Play" },
  soon: { en: "Android: coming soon to Google Play", de: "Android: bald bei Google Play", ru: "Android: скоро в Google Play" },
}
