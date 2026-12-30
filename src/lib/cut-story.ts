import { EXPORT_WORDS } from "@/lib/cut-8k"
import type { CutFilmId } from "@/lib/cut-links"
import { LICENCE } from "@/lib/cut-licence"
import type { LicenceWords } from "@/lib/cut-licence/types"
import type { Language } from "@/lib/i18n-config"

/**
 * Words and pictures of the story of LinArt Cut (block "cutStory" on the home page, opening of /cut).
 * Vladimir speaks here in the first person: the story follows his own words of 30 December 2026, each language written on its own, not translated.
 * What the program does and what goes over the internet must say the same as cut-landing.tsx.
 */
type Text = Record<Language, string>
type Pair = readonly [title: string, text: string]

export type CutPicture = { src: string; width: number; height: number; alt: Text; caption: Text }

/**
 * The English window of the program. hero and film_*: from the finished films on the channel (drone flights in Norway), see FILMS in cut-links.ts.
 * The others show drawn footage (tools/site_films of the program).
 */
const full = (src: string, caption: Text): CutPicture => ({ src, width: 1920, height: 1080, alt: caption, caption })

/** The large picture at the top: the one general view. The gallery shows other things. */
export const CUT_OPENING: CutPicture = {
  ...full("/assets/cut/story/hero.jpg", {
    en: "The editor: picture on top, timeline with speech and a transition below",
    de: "Der Editor: oben das Bild, unten die Zeitleiste mit Sprache und einem Übergang",
    ru: "Редактор: сверху картинка, внизу таймлайн с речью и переходом",
  }),
  width: 2240,
  height: 1260,
}

export const CUT_GALLERY: CutPicture[] = [
  full("/assets/cut/story/film_assistant.jpg", {
    en: "A wish in plain words: warmer picture and dissolves, done, with Undo right there",
    de: "Ein Wunsch in einfachen Worten: wärmeres Bild und Überblendungen, erledigt, Rückgängig steht daneben",
    ru: "Просьба обычными словами: картинка теплее и растворения. Готово, и отмена тут же рядом",
  }),
  full("/assets/cut/story/film_colour.jpg", {
    en: "Everything in black and white with one sentence, the title stays editable on the right",
    de: "Alles in Schwarzweiß mit einem Satz, der Titel bleibt rechts einstellbar",
    ru: "Всё чёрно-белое одной фразой, а титр по-прежнему настраивается справа",
  }),
  full("/assets/cut/story/film_say.jpg", {
    en: "“Cut that out,” said during filming: the program looks for such places, you decide what goes",
    de: "„Schneid das raus“, beim Dreh gesagt: Das Programm sucht solche Stellen, Sie entscheiden, was wegkommt",
    ru: "«Вырежи», сказанное при съёмке: программа ищет такие места, а вы решаете, что вырезать",
  }),
  full("/assets/cut/story/film_sound.jpg", {
    en: "Music with “Quieter under speech”: it steps back when someone talks",
    de: "Musik mit „Leiser unter Sprache“: Sie tritt zurück, wenn jemand spricht",
    ru: "Музыка с галочкой «Тише, когда говорят»: она уступает голосу",
  }),
  full("/assets/cut/story/subtitles.jpg", {
    en: "Subtitles: the text on the left, the result in the picture",
    de: "Untertitel: links der Text, im Bild das Ergebnis",
    ru: "Субтитры: слева текст, на картинке результат",
  }),
  full("/assets/cut/story/planet.jpg", {
    en: "360°: a whole lake rolled up into a small planet",
    de: "360°: ein ganzer See, zum kleinen Planeten gerollt",
    ru: "360°: целое озеро, свёрнутое в маленькую планету",
  }),
  full("/assets/cut/story/ask.jpg", {
    en: "Drag the question mark onto something and the program tells you what it is",
    de: "Das Fragezeichen auf etwas ziehen, und das Programm sagt, was es ist",
    ru: "Перетащите вопросительный знак на что угодно, и программа скажет, что это",
  }),
  full("/assets/cut/story/dubbing.jpg", {
    en: "Dubbing: choose the language the video should speak",
    de: "Vertonung: die Sprache wählen, in der das Video sprechen soll",
    ru: "Переозвучка: выберите, на каком языке заговорит видео",
  }),
]

/**
 * Pictures of the six main features: the text is in `gifts` of the same index. `video`: a silent loop, the picture is its poster.
 * `film`: the whole film on YouTube (cut-links.ts). The loops are cut from exactly these published films.
 */
export const CUT_DETAILS: Array<{ src: string; width: number; height: number; video?: string; film?: CutFilmId; compare?: boolean }> = [
  { src: "/assets/cut/story/steady.jpg", width: 960, height: 540, video: "/assets/cut/story/steady.mp4", film: "shake", compare: true },
  { src: "/assets/cut/story/planet_loop.jpg", width: 960, height: 540, video: "/assets/cut/story/planet_loop.mp4", film: "look360" },
  { src: "/assets/cut/story/music_loop.jpg", width: 960, height: 540, video: "/assets/cut/story/music_loop.mp4", film: "music" },
  { src: "/assets/cut/story/t_subtitles.jpg", width: 1290, height: 725 },
  { src: "/assets/cut/story/t_dubbing.jpg", width: 1180, height: 664 },
  { src: "/assets/cut/story/assistant_loop.jpg", width: 1066, height: 600, video: "/assets/cut/story/assistant_loop.mp4", film: "assistant" },
]

/** A language model on the same computer works in the editor through the connector: a recording from the film "agent". */
export const CUT_AGENT_LOOP = { src: "/assets/cut/story/agent_loop.jpg", video: "/assets/cut/story/agent_loop.mp4", width: 1504, height: 760 }

/** The own IoT cloud of LinArt Labs. */
const CLOUD_URL = "https://host.crm-iot.com/"

/** Targets of the [words](key) in `why`. Own products only; home page sections open in the same tab, other addresses in a new one. */
export const CUT_LINKS: Record<string, (language: Language) => string> = {
  cloud: () => CLOUD_URL,
  devices: () => "/#projects", // the "hardware" block is the first product, so the renderer gives it this anchor
  sensors: (language) => `https://shop.linart.club/${language}/products/mini-display-hub-v2`,
  shop: (language) => `https://shop.linart.club/${language}`,
  consultant: () => "https://ai.crm-iot.com/", // only when the chat of this site is not loaded: normally the click opens the chat
}

/**
 * The other work of LinArt Labs, as links to its places on the home page (the IoT cloud: to its own server). Names and descriptions are shortened from the texts there
 * (SHOWCASE_COPY / SALES_COPY in editor/migrations.ts, portfolio.cloud in translations): change them together, promise nothing new.
 */
export const CUT_OTHER_WORK: Array<{ logo: string; href: string; name: Text; text: Text }> = [
  {
    logo: "iot-cloud",
    href: CLOUD_URL,
    name: { en: "Linart IoT Cloud", de: "Linart IoT Cloud", ru: "Linart IoT Cloud" },
    text: { en: "Your devices, your data, our server in Bavaria.", de: "Ihre Geräte, Ihre Daten, unser Server in Bayern.", ru: "Ваши устройства, ваши данные, наш сервер в Баварии." },
  },
  {
    logo: "private-cloud",
    href: "/#cloud-services",
    name: { en: "Private Cloud", de: "Private Cloud", ru: "Приватное облако" },
    text: { en: "Your data on our server in Bavaria, not in an American data center.", de: "Ihre Daten auf unserem Server in Bayern, nicht in einem amerikanischen Rechenzentrum.", ru: "Ваши данные на нашем сервере в Баварии, а не в американском датацентре." },
  },
  {
    logo: "coldart",
    href: "/#coldart",
    name: { en: "ColdART", de: "ColdART", ru: "ColdART" },
    text: { en: "Secure remote access to devices, sites and servers, without opening ports.", de: "Sicherer Fernzugriff auf Geräte, Standorte und Server, ohne offene Ports.", ru: "Безопасный удалённый доступ к устройствам, объектам и серверам, без открытых портов." },
  },
  {
    logo: "smart-hub",
    href: "/#projects",
    name: { en: "Mini Display Hub v2", de: "Mini Display Hub v2", ru: "Mini Display Hub v2" },
    text: { en: "Air and noise at a glance, hand-built in Bavaria.", de: "Luft und Lärm auf einen Blick, von Hand gebaut in Bayern.", ru: "Воздух и шум с одного взгляда, собран вручную в Баварии." },
  },
]

type Story = LicenceWords[Language] & {
  title: string
  lead: string
  many: {
    /** Who does this work: the connected model. Its counterpart is `giftsBy`. */
    by: string
    title: string
    text: string
    steps: readonly string[]
    connects: string
    tokensTitle: string
    /** From a measurement of 30 December 2026. Never shorten it to a saving without what it was compared with and what it depends on. */
    tokens: string
    howMeasured: string
    measured: string
    note: string
    picture: string
    recorded: string
  }
  watchMinute: string
  watch: string
  inRussian: string
  moreFilms: string
  filmSay: string
  filmSound: string
  channel: string
  before: string
  after: string
  catchTitle: string
  catchText: string
  needs: readonly string[]
  processors: readonly string[]
  needsMore: string
  toPage: string
  source: string
  sourceSoon: string
  whyTitle: string
  /** Paragraphs; [words](key) is a link, see CUT_LINKS. */
  why: readonly string[]
  signRole: string
  thanks: string
  worksTitle: string
  facts: readonly Pair[]
  /** Who does this work: the program itself, with the mouse. Never put work of an agent below it. */
  giftsBy: string
  giftsTitle: string
  giftsLead: string
  gifts: readonly Pair[]
  moreGifts: readonly Pair[]
  /** 8K export, on top of the small list; null = not in the program yet (cut-8k.ts). */
  bigExport: readonly [title: string, text: string, note: string] | null
  galleryTitle: string
  gallery: { label: string; previous: string; next: string; enlarge: string; close: string; show: (n: number) => string; of: (n: number, all: number) => string }
  helpTitle: string
  helpLead: string
  help: readonly Pair[]
  mail: string
  copy: string
  copied: string
  donate: string
}

/** All words that do not depend on the licence; cutStory() adds the others. */
const STORY: Record<Language, Omit<Story, keyof LicenceWords[Language] | "title" | "bigExport">> = {
  en: {
    lead: "It started with subtitles. Then came translation, 360° and stabilisation, and it outgrew being a personal tool. Now it is for everyone, from an ordinary laptop to a workstation.",
    many: {
      by: "Done by a model you connect",
      title: "Filmed a lot, but no time to edit?",
      text: "You know how it is: hours of video sit on the disk, and there is neither the time nor the patience to sit down and edit. Connect your own language model and tell it the main idea: what the film is about, what mood, how long. It can make a first draft right in the editor: cut the pauses out of speech, put the clips in order, cut shots to the music, add subtitles. The connected model does this, not the program alone: LinArt Cut gives it the tools. How good the draft is depends on the model, and usually it needs correcting. That part stays with you.",
      steps: ["Connect a model", "Tell it the main idea", "Watch and correct"],
      connects: "Works with models on your own computer through LM Studio, and with Claude Desktop.",
      tokensTitle: "With long recordings it takes fewer tokens",
      tokens: "You don’t have to make a transcript separately: the program recognises the speech on your computer; the model reads the text and the timeline and gives the commands. In our measurement with 30 and 60 minutes of footage this took roughly 2 to 9 times fewer tokens than giving the model the whole video once. On some projects and with some models it can be more, on short clips less. It all depends on the particular project. With a local model there are no tokens to pay for.",
      howMeasured: "How we measured",
      measured: "LinArt Cut 2.6.3, December 2026, artificial recordings of 30 and 60 minutes, two tasks (talk cut to 3 minutes, footage cut to music), one run each. Video at Google’s documented rate for Gemini 3 (1 frame per second, 70 tokens per frame, 32 per second of sound), text with the o200k tokenizer, re-read text as cache at 1/10. The lower bound is calculated for a model that makes one call per step. With short videos, without caching, with selective viewing or with a ready transcript there may be no saving.",
      note: "A cloud model that you connect receives project texts, file names and, if it asks, single frames; before pictures or speech go out, the program asks you. If the model runs on the same computer, it gets all this there and not over the internet.",
      picture: "A language model on this computer reads the wish on the left and carries it out in LinArt Cut: dissolves, warmer colour, a title",
      recorded: "A recording with a model on the same computer. The waiting is sped up, and the picture says so.",
    },
    watchMinute: "See it in a minute",
    watch: "Watch the film on YouTube",
    inRussian: "in Russian",
    moreFilms: "More films:",
    filmSay: "Say “cut that out”",
    filmSound: "Transition and music under the voice",
    channel: "All on the LINART channel",
    before: "before",
    after: "after",
    catchTitle: "What’s the catch? There isn’t one.",
    catchText: "No subscription, no account, no watermark. All tools, and saving films up to {limit}, are open from the start. If the program has helped you, support me: your support means a lot to me.",
    needs: ["Windows 10 or 11", "16 GB of memory", "a processor with 4 cores:"],
    processors: ["Intel Core from about 2013 (4th generation or newer)", "AMD Ryzen, any"],
    needsMore: "What your computer needs",
    toPage: "Everything about LinArt Cut",
    source: "Source code",
    sourceSoon: "Source code: coming soon",
    whyTitle: "Why I’m sharing it",
    why: [
      "At some point I realised that this was already more than a tool of my own. And I wanted more and more to share it with others.",
      "For myself I could have stopped there. I work on my own hardware, and a console is enough for me. But I decided to make the editor for everyone, so a lot of my effort now goes into making it all clear without a manual. Inside, it is noticeably more complex than an ordinary video editor, and I don’t want to bury you in buttons.",
      "Development has already cost me a tidy sum. The editor is free all the same{code}. If you like it, support me with whatever you wish. Your support means a lot to me: it helps me keep working on the editor. Every function is open without it, too.",
      "My main work at LinArt Labs is actually something else: I build [our own clouds](cloud) and work on modern protection for the [embedded and IoT devices](devices) we make ourselves. You can see our [sensors](sensors) [in the shop](shop), and [our consultant](consultant) answers questions: it is a language model on our own server. LinArt Cut grew up alongside all that, with a similar approach: it works on your computer and does not itself send your videos, photos and voice recordings anywhere.",
      "There is still a lot of work to do. If you like LinArt Cut, I will keep working on it and making it better.",
    ],
    signRole: "Engineer and founder of LinArt Labs, Bavaria",
    worksTitle: "What else LinArt Labs does",
    facts: [
      ["€0", "for the whole editor"],
      ["No account", "download it, unpack it, start it"],
      ["No watermark", "your film shows only what you put in"],
      ["On your computer", "the program itself does not send your videos anywhere"],
    ],
    giftsBy: "Done by the program itself",
    giftsTitle: "What you get",
    giftsLead: "You click, the program does its part. No agent is needed for this. Only the translation and free wording for the assistant need a language model in the free program LM Studio.",
    gifts: [
      ["Your hands shook. The video doesn’t have to.", "Stabilisation reduces the shake: by the camera’s gyro data where the file has it, otherwise by the picture itself."],
      ["Film first. Decide later where to look.", "You turn the view with the mouse, in recordings of supported 360° cameras. You can even roll a beach up into a planet."],
      ["Put in a song. The program finds the beat.", "It suggests where to cut to the music. You decide which cuts stay."],
      ["You talk, the subtitles write themselves.", "The program writes down the speech on your computer, and you correct the text right on the timeline."],
      ["Your video can speak another language.", "It translates the speech and speaks it in another language, in the colour of your own voice if you want."],
      ["Write “make it warmer”. It understands.", "The assistant carries out single wishes like this one; it does not make a whole film. Don’t like it? One undo takes it back."],
    ],
    moreGifts: [
      ["Cutting", "split, trim, move; your original files are not changed"],
      ["Titles and transitions", "visible while the film plays"],
      ["Colour", "looks for a clip, a LUT for everything from one camera at once"],
      ["Sound", "less noise, and music that steps back under speech"],
      ["Shorts", "upright films for the phone"],
      ["A question mark that answers", "drag it onto a clip or a button"],
    ],
    galleryTitle: "Have a look around",
    gallery: { label: "Pictures of LinArt Cut", previous: "Previous picture", next: "Next picture", enlarge: "Full screen", close: "Close", show: (n) => `Show picture ${n}`, of: (n, all) => `Picture ${n} of ${all}` },
    helpTitle: "If you’d like to give something back",
    helpLead: "Every function works without paying.",
    help: [
      ["Try it", "Cut something of your own: a holiday, a lesson, a flight."],
      ["Tell me what’s wrong", "A fault, a confusing button, something missing. Your mail comes to me."],
      ["Tell someone else", "Someone who could use an editor like this."],
      ["Chip in", "Once, monthly or yearly, any amount."],
    ],
    mail: "Write an e-mail",
    copy: "Copy the link",
    copied: "Copied",
    thanks: "Your support means a lot to me.",
    donate: "Support with PayPal",
  },
  de: {
    lead: "Angefangen hat es mit Untertiteln. Dann kamen Übersetzung, 360° und Stabilisierung dazu, und aus dem persönlichen Werkzeug wurde mehr. Jetzt ist es für alle da, vom gewöhnlichen Laptop bis zur Workstation.",
    many: {
      by: "Das macht ein Modell, das Sie verbinden",
      title: "Viel gefilmt, aber keine Zeit zum Schneiden?",
      text: "Das kennt man: Stundenlang Video liegt auf der Platte, und zum Schneiden fehlen Zeit und Geduld. Verbinden Sie Ihr eigenes Sprachmodell und sagen Sie ihm den Grundgedanken: worum es geht, welche Stimmung, welche Länge. Einen ersten Entwurf kann es direkt im Editor machen: Pausen aus der Sprache schneiden, Clips ordnen, Bilder zur Musik schneiden, Untertitel hinzufügen. Das macht das verbundene Modell, nicht das Programm allein: LinArt Cut gibt ihm die Werkzeuge. Wie gut der Entwurf wird, hängt vom Modell ab, und meist muss man ihn nachbessern. Das bleibt bei Ihnen.",
      steps: ["Modell verbinden", "Den Grundgedanken sagen", "Ansehen und korrigieren"],
      connects: "Läuft mit Modellen auf Ihrem Computer über LM Studio und mit Claude Desktop.",
      tokensTitle: "Bei langen Aufnahmen braucht es weniger Tokens",
      tokens: "Ein Transkript müssen Sie nicht extra anfertigen: Die Sprache erkennt das Programm auf Ihrem Computer, das Modell liest Text und Zeitleiste und gibt die Befehle. In unserer Messung mit 30 und 60 Minuten Material brauchte das etwa 2- bis 9-mal weniger Tokens, als dem Modell einmal das ganze Video zu geben. Bei manchen Projekten und mit manchen Modellen kann es auch mehr sein, bei kurzen Videos weniger. Alles hängt vom konkreten Projekt ab. Mit einem lokalen Modell zahlen Sie für Tokens nichts.",
      howMeasured: "So haben wir gemessen",
      measured: "LinArt Cut 2.6.3, Dezember 2026, künstliche Aufnahmen von 30 und 60 Minuten, zwei Aufgaben (Vortrag auf 3 Minuten, Schnitt auf Musik), je ein Durchlauf. Video nach der Google-Dokumentation für Gemini 3 (1 Bild pro Sekunde, 70 Tokens pro Bild, 32 pro Sekunde Ton), Text mit dem Tokenizer o200k, erneut Gelesenes als Cache zu 1/10. Die untere Grenze ist für ein Modell berechnet, das pro Schritt nur einen Aufruf macht. Bei kurzen Videos, ohne Cache, bei auszugsweisem Ansehen oder mit fertigem Transkript kann die Ersparnis ausbleiben.",
      note: "Ein Cloud-Modell, das Sie verbinden, bekommt Projekttexte, Dateinamen und auf Anfrage einzelne Bilder; bevor Bilder oder Sprache hinausgehen, fragt das Programm Sie. Läuft das Modell auf demselben Computer, bekommt es das alles dort und nicht über das Internet.",
      picture: "Ein Sprachmodell auf diesem Computer liest links den Wunsch und führt ihn in LinArt Cut aus: Überblendungen, wärmere Farbe, ein Titel",
      recorded: "Eine Aufnahme mit einem Modell auf demselben Computer. Das Warten läuft schneller, das steht auch im Bild.",
    },
    watchMinute: "In einer Minute ansehen",
    watch: "Den Film auf YouTube ansehen",
    inRussian: "auf Russisch",
    moreFilms: "Weitere Filme:",
    filmSay: "Sag „Schneid das raus“",
    filmSound: "Übergang und Musik unter der Stimme",
    channel: "Alle auf dem Kanal LINART",
    before: "vorher",
    after: "nachher",
    catchTitle: "Wo ist der Haken? Es gibt keinen.",
    catchText: "Kein Abo, kein Konto, kein Wasserzeichen. Alle Werkzeuge und das Speichern bis {limit} sind von Anfang an offen. Wenn Ihnen das Programm geholfen hat, unterstützen Sie mich: Ihre Unterstützung ist mir sehr wichtig.",
    needs: ["Windows 10 oder 11", "16 GB Arbeitsspeicher", "Prozessor mit 4 Kernen:"],
    processors: ["Intel Core etwa ab 2013 (4. Generation oder neuer)", "AMD Ryzen, jeder"],
    needsMore: "Was Ihr Computer braucht",
    toPage: "Alles über LinArt Cut",
    source: "Quellcode",
    sourceSoon: "Quellcode: in Kürze",
    whyTitle: "Warum ich ihn teile",
    why: [
      "Irgendwann habe ich gemerkt: Das ist längst mehr als mein persönliches Werkzeug. Und ich wollte es immer lieber mit anderen teilen.",
      "Für mich allein hätte ich da aufhören können. Ich arbeite auf eigener Hardware, mir reicht die Konsole. Aber ich habe beschlossen, den Editor für alle zu machen. Deshalb geht jetzt viel Arbeit dahin, dass man alles auch ohne Anleitung versteht. Innen ist er deutlich komplexer als ein gewöhnlicher Videoeditor, und mit Knöpfen überhäufen möchte ich Sie nicht.",
      "Die Entwicklung hat mich schon eine ordentliche Summe gekostet. Der Editor ist trotzdem kostenlos{code}. Wenn er Ihnen gefällt, unterstützen Sie mich, mit so viel Sie möchten. Ihre Unterstützung ist mir sehr wichtig: Sie hilft mir, weiter am Editor zu arbeiten. Alle Funktionen sind auch ohne sie offen.",
      "Eigentlich ist meine Hauptarbeit bei LinArt Labs eine andere: Ich baue [unsere eigenen Clouds](cloud) und kümmere mich um den zeitgemäßen Schutz der [Embedded- und IoT-Geräte](devices), die wir selbst herstellen. Unsere [Sensoren](sensors) finden Sie [im Shop](shop), und Fragen beantwortet [unser Berater](consultant): ein Sprachmodell auf unserem eigenen Server. LinArt Cut ist nebenher gewachsen, mit einem ähnlichen Ansatz: Er arbeitet auf Ihrem Computer und sendet Ihre Videos, Fotos und Stimmaufnahmen selbst nirgendwohin.",
      "Es gibt noch viel zu tun. Wenn Ihnen LinArt Cut gefällt, arbeite ich weiter daran und mache ihn besser.",
    ],
    signRole: "Ingenieur und Gründer von LinArt Labs, Bayern",
    worksTitle: "Was LinArt Labs sonst macht",
    facts: [
      ["0 €", "für den ganzen Editor"],
      ["Kein Konto", "herunterladen, entpacken, starten"],
      ["Kein Wasserzeichen", "im Film ist nur, was Sie hineinlegen"],
      ["Auf Ihrem Computer", "das Programm selbst schickt Ihre Videos nirgendwohin"],
    ],
    giftsBy: "Das macht das Programm selbst",
    giftsTitle: "Was Sie bekommen",
    giftsLead: "Sie klicken, das Programm erledigt seinen Teil. Ein Agent ist dafür nicht nötig. Nur die Übersetzung und freie Formulierungen für den Assistenten brauchen ein Sprachmodell im kostenlosen Programm LM Studio.",
    gifts: [
      ["Die Hände haben gewackelt. Das Video muss es nicht.", "Die Stabilisierung mindert das Wackeln: nach den Gyrodaten der Kamera, wenn die Datei sie enthält, sonst nach dem Bild selbst."],
      ["Erst filmen. Wohin man schaut, entscheiden Sie später.", "Sie drehen den Blick mit der Maus, in Aufnahmen unterstützter 360°-Kameras. Sogar ein Strand lässt sich zu einem Planeten rollen."],
      ["Legen Sie ein Lied ein. Den Takt findet das Programm.", "Es schlägt Schnitte zur Musik vor. Welche bleiben, entscheiden Sie."],
      ["Sie sprechen, die Untertitel schreiben sich.", "Das Programm schreibt die Sprache auf Ihrem Computer mit, Sie korrigieren den Text direkt auf der Zeitleiste."],
      ["Ihr Video spricht eine andere Sprache.", "Übersetzt, was gesagt wird, und spricht es in einer anderen Sprache, auf Wunsch mit Ihrer Klangfarbe."],
      ["Schreiben Sie „mach es wärmer“. Er versteht das.", "Der Assistent erfüllt einzelne Wünsche wie diesen, einen ganzen Film macht er nicht. Gefällt es nicht, nimmt einmal Rückgängig alles zurück."],
    ],
    moreGifts: [
      ["Schneiden", "teilen, kürzen, verschieben; Ihre Originaldateien bleiben unverändert"],
      ["Titel und Übergänge", "sichtbar, während der Film läuft"],
      ["Farbe", "Looks für einen Clip, ein LUT für alles von einer Kamera auf einmal"],
      ["Ton", "weniger Rauschen, und die Musik tritt unter Sprache zurück"],
      ["Shorts", "Filme im Hochformat für das Handy"],
      ["Ein Fragezeichen, das antwortet", "ziehen Sie es auf einen Clip oder Knopf"],
    ],
    galleryTitle: "Sehen Sie sich um",
    gallery: { label: "Bilder von LinArt Cut", previous: "Voriges Bild", next: "Nächstes Bild", enlarge: "Vollbild", close: "Schließen", show: (n) => `Bild ${n} zeigen`, of: (n, all) => `Bild ${n} von ${all}` },
    helpTitle: "Wenn Sie etwas zurückgeben möchten",
    helpLead: "Alle Funktionen arbeiten auch ohne Bezahlung.",
    help: [
      ["Ausprobieren", "Schneiden Sie etwas Eigenes: einen Urlaub, eine Unterrichtsstunde, einen Flug."],
      ["Sagen, was nicht stimmt", "Ein Fehler, ein rätselhafter Knopf, etwas fehlt. Ihre Mail kommt bei mir an."],
      ["Weitersagen", "Jemandem, der so einen Editor brauchen kann."],
      ["Etwas beisteuern", "Einmal, monatlich oder jährlich, beliebiger Betrag."],
    ],
    mail: "E-Mail schreiben",
    copy: "Link kopieren",
    copied: "Kopiert",
    thanks: "Ihre Unterstützung ist mir sehr wichtig.",
    donate: "Mit PayPal unterstützen",
  },
  ru: {
    lead: "Начиналось с субтитров. Потом добавились перевод, 360° и стабилизация, и он вырос из личного инструмента. Теперь он для всех: от обычного ноутбука до рабочей станции.",
    many: {
      by: "Это делает модель, которую вы подключите",
      title: "Отсняли много, а монтировать некогда?",
      text: "Знакомо: часы видео лежат на диске, а сесть за монтаж не хватает ни времени, ни терпения. Подключите свою языковую модель и скажите главную мысль: о чём фильм, какое настроение, какая длина. Черновик она может сделать прямо в редакторе: уберёт паузы в речи, расставит клипы, нарежет кадры под музыку, добавит субтитры. Это делает подключённая модель, а не сама программа: LinArt Cut даёт ей инструменты. Насколько хорош черновик, зависит от модели, и обычно его приходится править. Это уже за вами.",
      steps: ["Подключить модель", "Сказать главную мысль", "Посмотреть и поправить"],
      connects: "Подключаются модели на вашем компьютере через LM Studio и Claude Desktop.",
      tokensTitle: "На длинных записях токенов уходит меньше",
      tokens: "Расшифровку делать отдельно не нужно: речь распознаёт программа на вашем компьютере, а модель читает текст и таймлайн и отдаёт команды. В нашем замере на записях 30 и 60 минут ушло примерно в 2–9 раз меньше токенов, чем если один раз дать модели само видео целиком. На некоторых проектах и с некоторыми моделями может быть и больше, на коротких роликах меньше. Всё зависит от конкретного проекта. С локальной моделью за токены платить не нужно.",
      howMeasured: "Как мы измеряли",
      measured: "LinArt Cut 2.6.3, декабрь 2026, искусственные записи 30 и 60 минут, две задачи (речь до 3 минут, нарезка под музыку), по одному прогону. Видео посчитано по документации Google для Gemini 3 (1 кадр в секунду, 70 токенов за кадр, 32 за секунду звука), текст — токенизатором o200k, повторно прочитанное — как кеш, 1/10. Нижняя граница — расчёт для модели, которая делает по одному вызову за ход. На коротких роликах, без кеша, при выборочном просмотре видео или с готовой расшифровкой экономии может не быть.",
      note: "Облачная модель, которую вы подключили, получает тексты проекта, названия файлов и по запросу отдельные кадры. Прежде чем отдать картинки или речь, программа спросит вас. Если модель работает на этом же компьютере, она получает всё это там, а не через интернет.",
      picture: "Языковая модель на этом компьютере читает просьбу слева и выполняет её в LinArt Cut: растворения, тёплый цвет, титр",
      recorded: "Запись с моделью на том же компьютере. Ожидание ускорено, это подписано в кадре.",
    },
    watchMinute: "Посмотреть за минуту",
    watch: "Смотреть ролик на YouTube",
    inRussian: "на русском",
    moreFilms: "Ещё ролики:",
    filmSay: "Скажи «вырежи»",
    filmSound: "Переход и музыка под голос",
    channel: "Все на канале LINART",
    before: "до",
    after: "после",
    catchTitle: "Где подвох? Его нет.",
    catchText: "Без подписки, без регистрации, без водяного знака. Все инструменты и сохранение до {limit} открыты сразу. Если программа вам помогла, поддержите меня: ваша поддержка для меня очень важна.",
    needs: ["Windows 10 или 11", "16 ГБ памяти", "процессор с\u00a04\u00a0ядрами:"],
    processors: ["Intel Core примерно с 2013 года (4-е поколение и новее)", "AMD Ryzen, любой"],
    needsMore: "Что нужно компьютеру",
    toPage: "Всё о LinArt Cut",
    source: "Исходный код",
    sourceSoon: "Исходный код: скоро",
    whyTitle: "Почему я им делюсь",
    why: [
      "В какой-то момент я понял, что это уже больше, чем мой личный инструмент. И мне всё больше хотелось поделиться им с другими.",
      "Для себя я мог бы на этом остановиться. Я работаю на своём железе, и мне хватает консоли. Но я решил сделать редактор для всех, поэтому сейчас много сил уходит на то, чтобы в нём всё было понятно без инструкции. Внутри он заметно сложнее обычного видеоредактора, а перегружать вас кнопками не хочется.",
      "Разработка уже обошлась мне в круглую сумму. Редактор всё равно бесплатный{code}. Если он вам понравится, поддержите меня, сколько захотите. Ваша поддержка для меня очень важна: она помогает мне работать над редактором дальше. Все функции открыты и без неё.",
      "Вообще-то моя основная работа в LinArt Labs другая: я строю [наши собственные облака](cloud) и занимаюсь современной защитой [embedded- и IoT-устройств](devices), которые мы сами производим. Наши [датчики](sensors) можно посмотреть [в магазине](shop), а на вопросы отвечает [наш консультант](consultant): это языковая модель на нашем собственном сервере. LinArt Cut вырос рядом с этим, и подход у него похожий: он работает на вашем компьютере и сам никуда не отправляет ваши видео, фото и записи голоса.",
      "Работы ещё много. Если LinArt Cut вам понравится, я буду и дальше над ним работать и улучшать его.",
    ],
    signRole: "Инженер и основатель LinArt Labs, Бавария",
    worksTitle: "Чем ещё занимается LinArt Labs",
    facts: [
      ["0 €", "за весь редактор"],
      ["Без регистрации", "скачали, распаковали, запустили"],
      ["Без водяного знака", "в фильме только то, что положили вы"],
      ["На вашем компьютере", "сама программа никуда не отправляет ваши видео"],
    ],
    giftsBy: "Это делает сама программа",
    giftsTitle: "Что вы получаете",
    giftsLead: "Вы щёлкаете мышью, своё делает программа. Агент для этого не нужен. Только для перевода и свободных фраз ассистенту нужна языковая модель в бесплатной программе LM Studio.",
    gifts: [
      ["Руки дрожали, а видео нет.", "Стабилизация уменьшает тряску: по данным гироскопа камеры, если они есть в файле, иначе по самой картинке."],
      ["Сначала снимайте. Куда смотреть, решите потом.", "Взгляд вы поворачиваете мышью, в записях поддерживаемых камер 360°. Можно даже свернуть берег моря в планету."],
      ["Поставьте песню. Ритм программа найдёт сама.", "Она предложит, где резать под музыку. Что оставить, решаете вы."],
      ["Вы говорите, субтитры пишутся.", "Программа записывает речь на вашем компьютере, а вы поправляете текст прямо на таймлайне."],
      ["Ваше видео заговорит на другом языке.", "Программа переводит речь и произносит её на другом языке, при желании тембром вашего голоса."],
      ["Напишите «сделай теплее». Он поймёт.", "Ассистент выполняет отдельные просьбы вроде этой, целый фильм он не соберёт. Не понравилось, одна отмена всё вернёт."],
    ],
    moreGifts: [
      ["Монтаж", "резать, подрезать, переставлять; исходные файлы не меняются"],
      ["Титры и переходы", "видны, пока идёт фильм"],
      ["Цвет", "готовые стили для клипа, LUT сразу для всей камеры"],
      ["Звук", "меньше шума, а музыка стихает под речью"],
      ["Shorts", "вертикальные ролики для телефона"],
      ["Вопросительный знак, который отвечает", "перетащите его на клип или кнопку"],
    ],
    galleryTitle: "Осмотритесь",
    gallery: { label: "Картинки LinArt Cut", previous: "Предыдущая картинка", next: "Следующая картинка", enlarge: "На весь экран", close: "Закрыть", show: (n) => `Показать картинку ${n}`, of: (n, all) => `Картинка ${n} из ${all}` },
    helpTitle: "Если захочется ответить добром",
    helpLead: "Все функции работают и без оплаты.",
    help: [
      ["Попробуйте", "Смонтируйте что-нибудь своё: отпуск, урок, полёт."],
      ["Напишите, что не так", "Ошибка, непонятная кнопка, чего-то не хватает. Письмо придёт мне."],
      ["Расскажите другому", "Тому, кому пригодится такой редактор."],
      ["Поддержите деньгами", "Один раз, раз в месяц или раз в год, любая сумма."],
    ],
    mail: "Написать письмо",
    copy: "Скопировать ссылку",
    copied: "Скопировано",
    thanks: "Ваша поддержка для меня очень важна.",
    donate: "Поддержать через PayPal",
  },
}

/** The words of the page in one language, with those of the licence chosen in cut-licence/index.ts. */
export function cutStory(language: Language): Story {
  const known = STORY[language] ? language : "en"
  const base = STORY[known]
  const words = LICENCE.words[known]
  const big = EXPORT_WORDS[known]
  return {
    ...base,
    ...words,
    title: big.title,
    bigExport: big.feature,
    catchText: base.catchText.replace("{limit}", big.limit),
    why: base.why.map((text) => text.replace("{code}", words.code)),
    facts: [...base.facts, words.lastFact],
  }
}
