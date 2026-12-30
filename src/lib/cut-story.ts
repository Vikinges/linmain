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

/** The English window with drawn footage only (tools/site_films of the program); "ask" is a frame of guide_en.mp4. "agent" was taken while a script really worked through the agent connector; steady.mp4 is a drawn shaky recording before and after the stabilisation of the program. */
const full = (src: string, caption: Text): CutPicture => ({ src, width: 1920, height: 1080, alt: caption, caption })

/** The large picture at the top: the one general view. The gallery shows other things. */
export const CUT_OPENING: CutPicture = full("/assets/cut/still_edit_en.jpg", {
  en: "The editor: picture on top, timeline with sound and music below",
  de: "Der Editor: oben das Bild, unten die Zeitleiste mit Ton und Musik",
  ru: "Редактор: сверху картинка, внизу таймлайн со звуком и музыкой",
})

export const CUT_GALLERY: CutPicture[] = [
  full("/assets/cut/story/planet.jpg", {
    en: "360°: the whole lake rolled up into a small planet",
    de: "360°: der ganze See, zum kleinen Planeten gerollt",
    ru: "360°: всё озеро, свёрнутое в маленькую планету",
  }),
  full("/assets/cut/story/assistant.jpg", {
    en: "“Make this clip warmer”: done, and Undo is right there",
    de: "„Mach diesen Clip wärmer“: erledigt, Rückgängig steht gleich daneben",
    ru: "«Сделай этот клип теплее»: готово, и отмена тут же рядом",
  }),
  full("/assets/cut/story/title.jpg", {
    en: "A title lies on the picture, its look is set on the right",
    de: "Der Titel liegt auf dem Bild, sein Aussehen stellen Sie rechts ein",
    ru: "Титр лежит прямо на картинке, а его вид настраивается справа",
  }),
  full("/assets/cut/story/subtitles.jpg", {
    en: "Subtitles: the text on the left, the result in the picture",
    de: "Untertitel: links der Text, im Bild das Ergebnis",
    ru: "Субтитры: слева текст, на картинке результат",
  }),
  full("/assets/cut/story/colour.jpg", {
    en: "Colour: ready-made looks, here black and white",
    de: "Farbe: fertige Looks, hier Schwarzweiß",
    ru: "Цвет: готовые стили, здесь чёрно-белый",
  }),
  full("/assets/cut/story/sound.jpg", {
    en: "Sound: voice and music have sliders of their own",
    de: "Ton: Stimme und Musik haben eigene Regler",
    ru: "Звук: у голоса и музыки свои ползунки",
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

/** Enlarged details for the six main features: the text is in `gifts` of the same index. `video`: a silent loop, the picture is its poster. */
export const CUT_DETAILS: Array<{ src: string; width: number; height: number; video?: string }> = [
  { src: "/assets/cut/story/steady.jpg", width: 1280, height: 720, video: "/assets/cut/story/steady.mp4" },
  { src: "/assets/cut/story/t_planet.jpg", width: 912, height: 512 },
  { src: "/assets/cut/story/t_timeline.jpg", width: 1040, height: 344 },
  { src: "/assets/cut/story/t_subtitles.jpg", width: 1290, height: 725 },
  { src: "/assets/cut/story/t_dubbing.jpg", width: 1180, height: 664 },
  { src: "/assets/cut/story/t_assistant.jpg", width: 872, height: 400 },
]

/** The timeline while an agent works in it: the red parts are pauses it has just cut out. */
export const CUT_AGENT_PICTURE = { src: "/assets/cut/story/t_agent.jpg", width: 1920, height: 458 }

/**
 * A measured saving of tokens, shown in the token box with the footnote "how we measured". null = nothing is shown.
 * Only a figure that was really measured: { saving: { en, de, ru }, how: { en, de, ru } }.
 */
export const CUT_TOKENS_MEASURED = null as { saving: Text; how: Text } | null

/** Targets of the [words](key) in `why`. Own products only; home page sections open in the same tab. */
export const CUT_LINKS: Record<string, (language: Language) => string> = {
  cloud: () => "/#cloud-services",
  devices: () => "/#projects", // the "hardware" block is the first product, so the renderer gives it this anchor
  sensors: (language) => `https://shop.linart.club/${language}/products/mini-display-hub-v2`,
  shop: (language) => `https://shop.linart.club/${language}`,
  consultant: () => "https://ai.crm-iot.com/", // only when the chat of this site is not loaded: normally the click opens the chat
}

/**
 * The other work of LinArt Labs, as links to its places on the home page. Names and descriptions are shortened from the texts there
 * (SHOWCASE_COPY / SALES_COPY in editor/migrations.ts, portfolio.cloud in translations): change them together, promise nothing new.
 */
export const CUT_OTHER_WORK: Array<{ logo: string; href: string; name: Text; text: Text }> = [
  {
    logo: "iot-cloud",
    href: "/#iot-server",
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
    title: string
    text: string
    steps: readonly string[]
    connects: string
    tokensTitle: string
    tokens: string
    /** Must stay beside every word about saving tokens. */
    depends: string
    local: string
    howMeasured: string
    note: string
    picture: string
  }
  before: string
  after: string
  catchTitle: string
  catchText: string
  needs: string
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
  giftsTitle: string
  gifts: readonly Pair[]
  moreGifts: readonly Pair[]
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
const STORY: Record<Language, Omit<Story, keyof LicenceWords[Language]>> = {
  en: {
    title: "I made a big video editor. Take it, it’s free.",
    lead: "It started with subtitles. Then came translation, 360° and stabilisation, and it outgrew being a personal tool. Now it is for everyone, from an ordinary laptop to a workstation.",
    many: {
      title: "Filmed a lot, but no time to edit?",
      text: "You know how it is: hours of video sit on the disk, and there is neither the time nor the patience to sit down and edit. Connect your own language model and tell it the main idea: what the film is about, what mood, how long. It can do the rough work right in the editor: cut the pauses out of speech, put the clips in order, cut shots to the music, add subtitles. What’s left for you is to watch and correct.",
      steps: ["Connect a model", "Tell it the main idea", "Watch and correct"],
      connects: "Works with models on your own computer through LM Studio, and with Claude Desktop.",
      tokensTitle: "And it takes fewer tokens",
      tokens: "The editor finds speech, pauses and rhythm itself, on your computer. The model reads finished text and hints instead of hours of video.",
      depends: "How much you save depends on the task, the length of the video and the model.",
      local: "With a local model there are no tokens to pay for at all.",
      howMeasured: "How we measured",
      note: "A cloud model that you connect receives project texts, file names and, if it asks, single frames; before pictures or speech go out, the program asks you. With a local model everything stays on your computer.",
      picture: "The timeline of LinArt Cut while an AI agent works in it: five pauses are cut out, the status line names the last step and has buttons to pause and stop the agent",
    },
    before: "before",
    after: "after",
    catchTitle: "What’s the catch? There isn’t one.",
    catchText: "No subscription, no account, no watermark. All tools, and saving films up to 4K, are open from the start. If the program has helped you, support me: your support means a lot to me.",
    needs: "Needs Windows 10 or 11, 4 processor cores with AVX2 and 16 GB of memory.",
    needsMore: "What your computer needs",
    toPage: "Everything about LinArt Cut",
    source: "Source code",
    sourceSoon: "Source code: coming soon",
    whyTitle: "Why I’m sharing it",
    why: [
      "At some point I realised that this was already more than a tool of my own. And I wanted more and more to share it with others.",
      "For myself I could have stopped there. I work on my own hardware, and a console is enough for me. But I decided to make the editor for everyone, so a lot of my effort now goes into making it all clear without a manual. Inside, it is noticeably more complex than an ordinary video editor, and I don’t want to bury you in buttons.",
      "Development has already cost me a tidy sum. The editor is free all the same{code}. If you like it, support me with whatever you wish. Your support means a lot to me: it helps me keep working on the editor. Every function is open without it, too.",
      "My main work at LinArt Labs is actually something else: I build [our own clouds](cloud) and work on modern protection for the [embedded and IoT devices](devices) we make ourselves. You can see our [sensors](sensors) [in the shop](shop), and [our consultant](consultant) answers questions: it is a language model on our own server. LinArt Cut grew up alongside all that, with the same approach: your data stays with you.",
      "There is still a lot of work to do. If you like LinArt Cut, I will keep working on it and making it better.",
    ],
    signRole: "Engineer and founder of LinArt Labs, Bavaria",
    worksTitle: "What else LinArt Labs does",
    facts: [
      ["€0", "for the whole editor"],
      ["No account", "download it, unpack it, start it"],
      ["No watermark", "your film shows only what you put in"],
      ["On your computer", "the program itself sends your videos nowhere"],
    ],
    giftsTitle: "What you get",
    gifts: [
      ["Your hands shook. The video doesn’t have to.", "Stabilisation reduces the shake: by the camera’s gyro data where the file has it, otherwise by the picture itself."],
      ["Film first. Decide later where to look.", "For recordings of supported 360° cameras. You can even roll the lake up into a planet."],
      ["Put in a song. The program finds the beat.", "It suggests where to cut to the music. You decide which cuts stay."],
      ["You talk, the subtitles write themselves.", "The program writes down the speech on your computer, and you correct the text right on the timeline."],
      ["Your video can speak another language.", "It translates the speech and speaks it in another language, in the colour of your own voice if you want."],
      ["Say “make it warmer”. It understands.", "The assistant takes plain words. Don’t like it? One undo takes it back."],
    ],
    moreGifts: [
      ["Cutting", "split, trim, move; your original files are not changed"],
      ["Titles and transitions", "visible while the film plays"],
      ["Colour", "looks and camera LUTs, for one clip or all"],
      ["Sound", "less noise, and music that steps back under speech"],
      ["Shorts", "upright, and the frame can follow a face"],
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
    title: "Ich habe einen großen Videoeditor gemacht. Holen Sie ihn sich kostenlos.",
    lead: "Angefangen hat es mit Untertiteln. Dann kamen Übersetzung, 360° und Stabilisierung dazu, und aus dem persönlichen Werkzeug wurde mehr. Jetzt ist es für alle da, vom gewöhnlichen Laptop bis zur Workstation.",
    many: {
      title: "Viel gefilmt, aber keine Zeit zum Schneiden?",
      text: "Das kennt man: Stundenlang Video liegt auf der Platte, und zum Schneiden fehlen Zeit und Geduld. Verbinden Sie Ihr eigenes Sprachmodell und sagen Sie ihm den Grundgedanken: worum es geht, welche Stimmung, welche Länge. Die grobe Arbeit kann es direkt im Editor erledigen: Pausen aus der Sprache schneiden, Clips ordnen, Bilder zur Musik schneiden, Untertitel hinzufügen. Ihnen bleibt das Ansehen und Korrigieren.",
      steps: ["Modell verbinden", "Den Grundgedanken sagen", "Ansehen und korrigieren"],
      connects: "Läuft mit Modellen auf Ihrem Computer über LM Studio und mit Claude Desktop.",
      tokensTitle: "Und es braucht weniger Tokens",
      tokens: "Sprache, Pausen und Rhythmus findet der Editor selbst, auf Ihrem Computer. Das Modell liest fertigen Text und Hinweise statt stundenlanger Videos.",
      depends: "Wie viel genau, hängt von der Aufgabe, der Länge des Videos und dem Modell ab.",
      local: "Mit einem lokalen Modell zahlen Sie für Tokens gar nichts.",
      howMeasured: "So haben wir gemessen",
      note: "Ein Cloud-Modell, das Sie verbinden, bekommt Projekttexte, Dateinamen und auf Anfrage einzelne Bilder; bevor Bilder oder Sprache hinausgehen, fragt das Programm Sie. Mit einem lokalen Modell bleibt alles auf Ihrem Computer.",
      picture: "Die Zeitleiste von LinArt Cut, während ein KI-Agent darin arbeitet: Fünf Pausen sind herausgeschnitten, die Statuszeile nennt den letzten Schritt und hat Knöpfe zum Anhalten und Stoppen des Agenten",
    },
    before: "vorher",
    after: "nachher",
    catchTitle: "Wo ist der Haken? Es gibt keinen.",
    catchText: "Kein Abo, kein Konto, kein Wasserzeichen. Alle Werkzeuge und das Speichern bis 4K sind von Anfang an offen. Wenn Ihnen das Programm geholfen hat, unterstützen Sie mich: Ihre Unterstützung ist mir sehr wichtig.",
    needs: "Braucht Windows 10 oder 11, 4 Prozessorkerne mit AVX2 und 16 GB Arbeitsspeicher.",
    needsMore: "Was Ihr Computer braucht",
    toPage: "Alles über LinArt Cut",
    source: "Quellcode",
    sourceSoon: "Quellcode: in Kürze",
    whyTitle: "Warum ich ihn teile",
    why: [
      "Irgendwann habe ich gemerkt: Das ist längst mehr als mein persönliches Werkzeug. Und ich wollte es immer lieber mit anderen teilen.",
      "Für mich allein hätte ich da aufhören können. Ich arbeite auf eigener Hardware, mir reicht die Konsole. Aber ich habe beschlossen, den Editor für alle zu machen. Deshalb geht jetzt viel Arbeit dahin, dass man alles auch ohne Anleitung versteht. Innen ist er deutlich komplexer als ein gewöhnlicher Videoeditor, und mit Knöpfen überhäufen möchte ich Sie nicht.",
      "Die Entwicklung hat mich schon eine ordentliche Summe gekostet. Der Editor ist trotzdem kostenlos{code}. Wenn er Ihnen gefällt, unterstützen Sie mich, mit so viel Sie möchten. Ihre Unterstützung ist mir sehr wichtig: Sie hilft mir, weiter am Editor zu arbeiten. Alle Funktionen sind auch ohne sie offen.",
      "Eigentlich ist meine Hauptarbeit bei LinArt Labs eine andere: Ich baue [unsere eigenen Clouds](cloud) und kümmere mich um den zeitgemäßen Schutz der [Embedded- und IoT-Geräte](devices), die wir selbst herstellen. Unsere [Sensoren](sensors) finden Sie [im Shop](shop), und Fragen beantwortet [unser Berater](consultant): ein Sprachmodell auf unserem eigenen Server. LinArt Cut ist nebenher gewachsen, mit demselben Ansatz: Ihre Daten bleiben bei Ihnen.",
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
    giftsTitle: "Was Sie bekommen",
    gifts: [
      ["Die Hände haben gewackelt. Das Video muss es nicht.", "Die Stabilisierung mindert das Wackeln: nach den Gyrodaten der Kamera, wenn die Datei sie enthält, sonst nach dem Bild selbst."],
      ["Erst filmen. Wohin man schaut, entscheiden Sie später.", "Für Aufnahmen unterstützter 360°-Kameras. Sogar der See lässt sich zu einem Planeten rollen."],
      ["Legen Sie ein Lied ein. Den Takt findet das Programm.", "Es schlägt Schnitte zur Musik vor. Welche bleiben, entscheiden Sie."],
      ["Sie sprechen, die Untertitel schreiben sich.", "Das Programm schreibt die Sprache auf Ihrem Computer mit, Sie korrigieren den Text direkt auf der Zeitleiste."],
      ["Ihr Video spricht eine andere Sprache.", "Übersetzt, was gesagt wird, und spricht es in einer anderen Sprache, auf Wunsch mit Ihrer Klangfarbe."],
      ["Sagen Sie „mach es wärmer“. Er versteht das.", "Der Assistent nimmt einfache Worte. Gefällt es nicht, nimmt einmal Rückgängig alles zurück."],
    ],
    moreGifts: [
      ["Schneiden", "teilen, kürzen, verschieben; Ihre Originaldateien bleiben unverändert"],
      ["Titel und Übergänge", "sichtbar, während der Film läuft"],
      ["Farbe", "Looks und Kamera-LUTs, für einen Clip oder alle"],
      ["Ton", "weniger Rauschen, und die Musik tritt unter Sprache zurück"],
      ["Shorts", "im Hochformat, der Ausschnitt kann einem Gesicht folgen"],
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
    title: "Я сделал большой видеоредактор. Заберите его бесплатно.",
    lead: "Начиналось с субтитров. Потом добавились перевод, 360° и стабилизация, и он вырос из личного инструмента. Теперь он для всех: от обычного ноутбука до рабочей станции.",
    many: {
      title: "Отсняли много, а монтировать некогда?",
      text: "Знакомо: часы видео лежат на диске, а сесть за монтаж не хватает ни времени, ни терпения. Подключите свою языковую модель и скажите главную мысль: о чём фильм, какое настроение, какая длина. Черновую работу она может сделать прямо в редакторе: уберёт паузы в речи, расставит клипы, нарежет кадры под музыку, добавит субтитры. Вам останется посмотреть и поправить.",
      steps: ["Подключить модель", "Сказать главную мысль", "Посмотреть и поправить"],
      connects: "Подключаются модели на вашем компьютере через LM Studio и Claude Desktop.",
      tokensTitle: "И токенов уходит меньше",
      tokens: "Речь, паузы и ритм редактор находит сам, на вашем компьютере. Модель читает готовый текст и подсказки, а не часы видео.",
      depends: "Сколько именно, зависит от задачи, длины видео и модели.",
      local: "С локальной моделью за токены платить вообще не нужно.",
      howMeasured: "Как мы измеряли",
      note: "Облачная модель, которую вы подключили, получает тексты проекта, названия файлов и по запросу отдельные кадры. Прежде чем отдать картинки или речь, программа спросит вас. С локальной моделью всё остаётся на компьютере.",
      picture: "Таймлайн LinArt Cut, пока в нём работает ИИ-агент: вырезаны пять пауз, строка состояния называет последний шаг, рядом кнопки «пауза» и «стоп» для агента",
    },
    before: "до",
    after: "после",
    catchTitle: "Где подвох? Его нет.",
    catchText: "Без подписки, без регистрации, без водяного знака. Все инструменты и сохранение до 4K открыты сразу. Если программа вам помогла, поддержите меня: ваша поддержка для меня очень важна.",
    needs: "Нужны Windows 10 или 11, 4 ядра процессора с AVX2 и 16 ГБ памяти.",
    needsMore: "Что нужно компьютеру",
    toPage: "Всё о LinArt Cut",
    source: "Исходный код",
    sourceSoon: "Исходный код: скоро",
    whyTitle: "Почему я им делюсь",
    why: [
      "В какой-то момент я понял, что это уже больше, чем мой личный инструмент. И мне всё больше хотелось поделиться им с другими.",
      "Для себя я мог бы на этом остановиться. Я работаю на своём железе, и мне хватает консоли. Но я решил сделать редактор для всех, поэтому сейчас много сил уходит на то, чтобы в нём всё было понятно без инструкции. Внутри он заметно сложнее обычного видеоредактора, а перегружать вас кнопками не хочется.",
      "Разработка уже обошлась мне в круглую сумму. Редактор всё равно бесплатный{code}. Если он вам понравится, поддержите меня, сколько захотите. Ваша поддержка для меня очень важна: она помогает мне работать над редактором дальше. Все функции открыты и без неё.",
      "Вообще-то моя основная работа в LinArt Labs другая: я строю [наши собственные облака](cloud) и занимаюсь современной защитой [embedded- и IoT-устройств](devices), которые мы сами производим. Наши [датчики](sensors) можно посмотреть [в магазине](shop), а на вопросы отвечает [наш консультант](consultant): это языковая модель на нашем собственном сервере. LinArt Cut вырос рядом с этим, и подход у него тот же: ваши данные остаются у вас.",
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
    giftsTitle: "Что вы получаете",
    gifts: [
      ["Руки дрожали, а видео нет.", "Стабилизация уменьшает тряску: по данным гироскопа камеры, если они есть в файле, иначе по самой картинке."],
      ["Сначала снимайте. Куда смотреть, решите потом.", "Для записей поддерживаемых камер 360°. Можно даже свернуть озеро в планету."],
      ["Поставьте песню. Ритм программа найдёт сама.", "Она предложит, где резать под музыку. Что оставить, решаете вы."],
      ["Вы говорите, субтитры пишутся.", "Программа записывает речь на вашем компьютере, а вы поправляете текст прямо на таймлайне."],
      ["Ваше видео заговорит на другом языке.", "Программа переводит речь и произносит её на другом языке, при желании тембром вашего голоса."],
      ["Скажите «сделай теплее». Он поймёт.", "Ассистент понимает обычные слова. Не понравилось, одна отмена всё вернёт."],
    ],
    moreGifts: [
      ["Монтаж", "резать, подрезать, переставлять; исходные файлы не меняются"],
      ["Титры и переходы", "видны, пока идёт фильм"],
      ["Цвет", "готовые стили и LUT камер, на один клип или на все"],
      ["Звук", "меньше шума, а музыка стихает под речью"],
      ["Shorts", "вертикально, и кадр может следовать за лицом"],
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
  return { ...base, ...words, why: base.why.map((text) => text.replace("{code}", words.code)), facts: [...base.facts, words.lastFact] }
}
