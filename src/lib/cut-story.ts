import { CUT_LICENCE, type CutLicence } from "@/lib/cut-links"
import type { Language } from "@/lib/i18n-config"

/**
 * Words and pictures of the story of LinArt Cut (block "cutStory" on the home page, opening of /cut).
 * Vladimir speaks here in the first person: the story follows his own words of 30 December 2026, each language written on its own, not translated.
 * What the program does and what goes over the internet must say the same as cut-landing.tsx.
 */
type Text = Record<Language, string>
type Pair = readonly [title: string, text: string]

export type CutPicture = { src: string; width: number; height: number; alt: Text; caption: Text }

/** The English window with drawn footage only (tools/site_films of the program); "ask" is a frame of guide_en.mp4. */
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

/** Enlarged details for "what you get": the text is in `gifts` of the same index. */
export const CUT_DETAILS = [
  { src: "/assets/cut/story/t_timeline.jpg", width: 1040, height: 344 },
  { src: "/assets/cut/story/t_assistant.jpg", width: 872, height: 400 },
  { src: "/assets/cut/story/t_planet.jpg", width: 912, height: 512 },
  { src: "/assets/cut/story/t_sound.jpg", width: 900, height: 506 },
  { src: "/assets/cut/story/t_ask.jpg", width: 900, height: 506 },
] as const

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

/** Must stay exactly like this in every language: it is the line the additional terms of the GPL version ask for. */
export const CUT_NAMING_LINE = "Based on LinArt Cut by LinArt Labs, Vladimir Linartas, linart.club"

type Story = {
  badge: string
  title: string
  lead: string
  toPage: string
  source: string
  sourceSoon: string
  whyTitle: string
  /** Paragraphs; [words](key) is a link, see CUT_LINKS. */
  why: readonly string[]
  signRole: string
  thanks: string
  worksTitle: string
  factsTitle: string
  facts: readonly Pair[]
  giftsTitle: string
  gifts: readonly Pair[]
  moreGifts: readonly Pair[]
  galleryTitle: string
  gallery: { label: string; previous: string; next: string; enlarge: string; close: string; show: (n: number) => string; of: (n: number, all: number) => string }
  openTitle: string
  openLead: string
  userTitle: string
  user: readonly Pair[]
  devTitle: string
  dev: readonly Pair[]
  /** Says what stands in the gold box; with the naming line below it only under the GPL. */
  naming: string
  helpTitle: string
  helpLead: string
  help: readonly Pair[]
  mail: string
  copy: string
  copied: string
  donate: string
  endTitle: string
}

/** The words under the GPL; cutStory() puts those of the other licence over them. */
const STORY: Record<Language, Story> = {
  en: {
    badge: "Free · open source · Windows 10 / 11",
    title: "It started with subtitles. Now it’s a video editor for everyone.",
    lead: "LinArt Cut costs nothing, and its source code is open under the GPL-\u20603.0. It works on your own computer, without an account and without a watermark.",
    toPage: "Everything about LinArt Cut",
    source: "Source code",
    sourceSoon: "Source code: coming soon",
    whyTitle: "Why I’m sharing it",
    why: [
      "At first I needed a tool for subtitles. Then I added translation. Then 360° video, then stabilisation, and on it went. At some point I realised that this was already more than a tool of my own. And I wanted more and more to share it with others.",
      "For myself I could have stopped there. I work on my own hardware, and a console is enough for me. But I decided to make the editor for everyone, so a lot of my effort now goes into making it all clear without a manual. Inside, it is noticeably more complex than an ordinary video editor, and I don’t want to bury you in buttons.",
      "Development has already cost me a tidy sum. The editor is free all the same{code}. If you like it, support me with whatever you wish. Your support means a lot to me: it helps me keep working on the editor. Every function is open without it, too.",
      "My main work at LinArt Labs is actually something else: I build [our own clouds](cloud) and work on modern protection for the [embedded and IoT devices](devices) we make ourselves. You can see our [sensors](sensors) [in the shop](shop), and [our consultant](consultant) answers questions: it is a language model on our own server. LinArt Cut grew up alongside all that, with the same approach: your data stays with you.",
      "There is still a lot of work to do. If you like LinArt Cut, I will keep working on it and making it better.",
    ],
    signRole: "Engineer and founder of LinArt Labs, Bavaria",
    worksTitle: "What else LinArt Labs does",
    factsTitle: "In short",
    facts: [
      ["€0", "for the whole editor"],
      ["No account", "download it, unpack it, start it"],
      ["No watermark", "your film shows only what you put in"],
      ["On your computer", "the program itself sends your videos nowhere"],
      ["GPL-3.0", "the licence that keeps opened code open"],
    ],
    giftsTitle: "What you get",
    gifts: [
      ["Cutting, to the music if you like", "Split, trim and move clips. The program finds the beat of a song and the pauses in speech and suggests cuts; you decide which ones stay."],
      ["An assistant that takes plain words", "Write “make this clip warmer”. One undo takes it back."],
      ["360° footage", "Film first, choose the direction later. Or roll the lake up into a planet."],
      ["Sound you can understand", "Less noise, and music that steps back when someone speaks."],
      ["A question mark that answers", "Drag it onto a clip or a button. It says what that is and offers the next step."],
    ],
    moreGifts: [
      ["Subtitles", "written from speech, corrected on the timeline"],
      ["Titles and transitions", "visible while the film plays"],
      ["Colour", "looks and camera LUTs, for one clip or all"],
      ["Steady picture", "from the camera’s gyro data, or from the picture itself"],
      ["Shorts", "upright, and the frame can follow a face"],
      ["Dubbing", "into other languages, in the colour of your voice if you want"],
    ],
    galleryTitle: "Have a look around",
    gallery: { label: "Pictures of LinArt Cut", previous: "Previous picture", next: "Next picture", enlarge: "Full screen", close: "Close", show: (n) => `Show picture ${n}`, of: (n, all) => `Picture ${n} of ${all}` },
    openTitle: "What “open source” means for you",
    openLead: "A program is written as text. Usually only the maker gets to see that text. Here everyone may read it.",
    userTitle: "If you just want to make videos",
    user: [
      ["Use it for anything", "Family, channel or work: the GPL sets no limits on that."],
      ["Your films are yours", "My name does not have to appear in them."],
      ["You needn’t take my word for it", "Anyone who reads code can check what the program does."],
      ["It doesn’t depend on me alone", "Code opened under the GPL stays open; that is how the licence works. Others may carry it on."],
    ],
    devTitle: "If you write programs",
    dev: [
      ["Look inside", "See how the gyro stabilisation, the 360° view or the dubbing is done."],
      ["Change it", "A version for your own use can stay with you; you don’t have to show it to anyone."],
      ["Pass it on", "Original or changed: under the same licence, with the source and with your changes marked."],
      ["Connect your own AI agents", "Local ones too, running on your own machine."],
    ],
    naming: "One line stays visible when you pass on LinArt Cut or your own version of it:",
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
    endTitle: "Take it, try it, look inside.",
  },
  de: {
    badge: "Kostenlos · quelloffen · Windows 10 / 11",
    title: "Angefangen hat es mit Untertiteln. Heute ist es ein Videoeditor für alle.",
    lead: "LinArt Cut kostet nichts, und der Quellcode steht offen unter der GPL-\u20603.0. Das Programm arbeitet auf Ihrem eigenen Computer, ohne Konto und ohne Wasserzeichen.",
    toPage: "Alles über LinArt Cut",
    source: "Quellcode",
    sourceSoon: "Quellcode: in Kürze",
    whyTitle: "Warum ich ihn teile",
    why: [
      "Zuerst brauchte ich ein Werkzeug für Untertitel. Dann kam die Übersetzung dazu. Dann 360°-Videos, dann die Stabilisierung, und so ging es immer weiter. Irgendwann habe ich gemerkt: Das ist längst mehr als mein persönliches Werkzeug. Und ich wollte es immer lieber mit anderen teilen.",
      "Für mich allein hätte ich da aufhören können. Ich arbeite auf eigener Hardware, mir reicht die Konsole. Aber ich habe beschlossen, den Editor für alle zu machen. Deshalb geht jetzt viel Arbeit dahin, dass man alles auch ohne Anleitung versteht. Innen ist er deutlich komplexer als ein gewöhnlicher Videoeditor, und mit Knöpfen überhäufen möchte ich Sie nicht.",
      "Die Entwicklung hat mich schon eine ordentliche Summe gekostet. Der Editor ist trotzdem kostenlos{code}. Wenn er Ihnen gefällt, unterstützen Sie mich, mit so viel Sie möchten. Ihre Unterstützung ist mir sehr wichtig: Sie hilft mir, weiter am Editor zu arbeiten. Alle Funktionen sind auch ohne sie offen.",
      "Eigentlich ist meine Hauptarbeit bei LinArt Labs eine andere: Ich baue [unsere eigenen Clouds](cloud) und kümmere mich um den zeitgemäßen Schutz der [Embedded- und IoT-Geräte](devices), die wir selbst herstellen. Unsere [Sensoren](sensors) finden Sie [im Shop](shop), und Fragen beantwortet [unser Berater](consultant): ein Sprachmodell auf unserem eigenen Server. LinArt Cut ist nebenher gewachsen, mit demselben Ansatz: Ihre Daten bleiben bei Ihnen.",
      "Es gibt noch viel zu tun. Wenn Ihnen LinArt Cut gefällt, arbeite ich weiter daran und mache ihn besser.",
    ],
    signRole: "Ingenieur und Gründer von LinArt Labs, Bayern",
    worksTitle: "Was LinArt Labs sonst macht",
    factsTitle: "Kurz gesagt",
    facts: [
      ["0 €", "für den ganzen Editor"],
      ["Kein Konto", "herunterladen, entpacken, starten"],
      ["Kein Wasserzeichen", "im Film ist nur, was Sie hineinlegen"],
      ["Auf Ihrem Computer", "das Programm selbst schickt Ihre Videos nirgendwohin"],
      ["GPL-3.0", "die Lizenz, mit der offener Code offen bleibt"],
    ],
    giftsTitle: "Was Sie bekommen",
    gifts: [
      ["Schneiden, auf Wunsch zur Musik", "Clips teilen, kürzen, verschieben. Das Programm findet den Takt eines Liedes und die Pausen beim Sprechen und schlägt Schnitte vor. Welche bleiben, entscheiden Sie."],
      ["Ein Assistent für einfache Worte", "Schreiben Sie „Mach diesen Clip wärmer“. Einmal Rückgängig, und alles ist wie vorher."],
      ["360°-Aufnahmen", "Erst filmen, dann die Blickrichtung wählen. Oder den See zu einem Planeten rollen."],
      ["Ton, den man versteht", "Weniger Rauschen, und die Musik tritt zurück, wenn jemand spricht."],
      ["Ein Fragezeichen, das antwortet", "Ziehen Sie es auf einen Clip oder Knopf. Es sagt, was das ist, und bietet den nächsten Schritt an."],
    ],
    moreGifts: [
      ["Untertitel", "aus der Sprache geschrieben, auf der Zeitleiste korrigiert"],
      ["Titel und Übergänge", "sichtbar, während der Film läuft"],
      ["Farbe", "Looks und Kamera-LUTs, für einen Clip oder alle"],
      ["Ruhiges Bild", "nach den Gyrodaten der Kamera oder nach dem Bild selbst"],
      ["Shorts", "im Hochformat, der Ausschnitt kann einem Gesicht folgen"],
      ["Vertonung", "in andere Sprachen, auf Wunsch mit Ihrer Klangfarbe"],
    ],
    galleryTitle: "Sehen Sie sich um",
    gallery: { label: "Bilder von LinArt Cut", previous: "Voriges Bild", next: "Nächstes Bild", enlarge: "Vollbild", close: "Schließen", show: (n) => `Bild ${n} zeigen`, of: (n, all) => `Bild ${n} von ${all}` },
    openTitle: "Was „quelloffen“ für Sie bedeutet",
    openLead: "Ein Programm wird als Text geschrieben. Meist bekommt ihn nur der Hersteller zu sehen. Hier dürfen ihn alle lesen.",
    userTitle: "Wenn Sie einfach Videos machen",
    user: [
      ["Nutzen Sie es, wofür Sie wollen", "Familie, Kanal oder Arbeit: Die GPL schränkt das nicht ein."],
      ["Ihre Filme gehören Ihnen", "Mein Name muss darin nicht vorkommen."],
      ["Sie müssen mir nicht einfach glauben", "Wer Code lesen kann, darf nachsehen, was das Programm tut."],
      ["Es hängt nicht nur an mir", "Was unter der GPL offen ist, bleibt offen, so funktioniert die Lizenz. Andere dürfen es weiterführen."],
    ],
    devTitle: "Wenn Sie programmieren",
    dev: [
      ["Hineinschauen", "Wie die Gyro-Stabilisierung, die 360°-Ansicht oder die Vertonung gemacht ist."],
      ["Ändern", "Eine Version für den eigenen Gebrauch dürfen Sie für sich behalten."],
      ["Weitergeben", "Im Original oder verändert: unter derselben Lizenz, mit Quellcode und gekennzeichneten Änderungen."],
      ["Eigene KI-Agenten anschließen", "Auch lokale, die auf Ihrem Rechner laufen."],
    ],
    naming: "Eine Zeile bleibt sichtbar, wenn Sie LinArt Cut oder Ihre eigene Version weitergeben:",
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
    endTitle: "Nehmen, ausprobieren, hineinschauen.",
  },
  ru: {
    badge: "Бесплатно · открытый код · Windows 10 / 11",
    title: "Начиналось с субтитров. Теперь это видеоредактор для всех.",
    lead: "LinArt Cut ничего не стоит, а его исходный код открыт по лицензии GPL-\u20603.0. Он работает на вашем компьютере, без регистрации и без водяных знаков.",
    toPage: "Всё о LinArt Cut",
    source: "Исходный код",
    sourceSoon: "Исходный код: скоро",
    whyTitle: "Почему я им делюсь",
    why: [
      "Сначала мне нужен был инструмент для субтитров. Потом я добавил перевод. Потом работу с видео 360°, потом стабилизацию, и дальше, и дальше. В какой-то момент я понял, что это уже больше, чем мой личный инструмент. И мне всё больше хотелось поделиться им с другими.",
      "Для себя я мог бы на этом остановиться. Я работаю на своём железе, и мне хватает консоли. Но я решил сделать редактор для всех, поэтому сейчас много сил уходит на то, чтобы в нём всё было понятно без инструкции. Внутри он заметно сложнее обычного видеоредактора, а перегружать вас кнопками не хочется.",
      "Разработка уже обошлась мне в круглую сумму. Редактор всё равно бесплатный{code}. Если он вам понравится, поддержите меня, сколько захотите. Ваша поддержка для меня очень важна: она помогает мне работать над редактором дальше. Все функции открыты и без неё.",
      "Вообще-то моя основная работа в LinArt Labs другая: я строю [наши собственные облака](cloud) и занимаюсь современной защитой [embedded- и IoT-устройств](devices), которые мы сами производим. Наши [датчики](sensors) можно посмотреть [в магазине](shop), а на вопросы отвечает [наш консультант](consultant): это языковая модель на нашем собственном сервере. LinArt Cut вырос рядом с этим, и подход у него тот же: ваши данные остаются у вас.",
      "Работы ещё много. Если LinArt Cut вам понравится, я буду и дальше над ним работать и улучшать его.",
    ],
    signRole: "Инженер и основатель LinArt Labs, Бавария",
    worksTitle: "Чем ещё занимается LinArt Labs",
    factsTitle: "Коротко",
    facts: [
      ["0 €", "за весь редактор"],
      ["Без регистрации", "скачали, распаковали, запустили"],
      ["Без водяного знака", "в фильме только то, что положили вы"],
      ["На вашем компьютере", "сама программа никуда не отправляет ваши видео"],
      ["GPL-3.0", "лицензия, с которой открытый код остаётся открытым"],
    ],
    giftsTitle: "Что вы получаете",
    gifts: [
      ["Монтаж, хоть под музыку", "Режьте, подрезайте, переставляйте клипы. Программа находит ритм песни и паузы в речи и предлагает, где резать. Что оставить, решаете вы."],
      ["Ассистент, который понимает обычные слова", "Напишите «сделай этот клип теплее». Не понравилось, одна отмена всё вернёт."],
      ["Съёмка 360°", "Сначала снимаете, потом выбираете, куда смотреть. Или сворачиваете озеро в планету."],
      ["Звук, в котором слышны слова", "Меньше шума, а музыка стихает, когда кто-то говорит."],
      ["Вопросительный знак, который отвечает", "Перетащите его на клип или кнопку: он скажет, что это, и предложит следующий шаг."],
    ],
    moreGifts: [
      ["Субтитры", "программа записывает речь, вы поправляете на таймлайне"],
      ["Титры и переходы", "видны, пока идёт фильм"],
      ["Цвет", "готовые стили и LUT камер, на один клип или на все"],
      ["Ровная картинка", "по данным гироскопа камеры или по самому изображению"],
      ["Shorts", "вертикально, и кадр может следовать за лицом"],
      ["Переозвучка", "на другие языки, при желании тембром вашего голоса"],
    ],
    galleryTitle: "Осмотритесь",
    gallery: { label: "Картинки LinArt Cut", previous: "Предыдущая картинка", next: "Следующая картинка", enlarge: "На весь экран", close: "Закрыть", show: (n) => `Показать картинку ${n}`, of: (n, all) => `Картинка ${n} из ${all}` },
    openTitle: "Что для вас значит «открытый код»",
    openLead: "Любая программа написана текстом. Обычно его видит только тот, кто её делает. Здесь его может прочитать каждый.",
    userTitle: "Если вы просто делаете видео",
    user: [
      ["Пользуйтесь для чего угодно", "Семья, канал, работа: GPL этого не ограничивает."],
      ["Ваши фильмы принадлежат вам", "Моё имя в них указывать не нужно."],
      ["Верить мне на слово не обязательно", "Кто умеет читать код, может проверить, что делает программа."],
      ["Всё держится не только на мне", "Код, открытый по GPL, остаётся открытым: так устроена лицензия. Другие могут развивать его дальше."],
    ],
    devTitle: "Если вы пишете программы",
    dev: [
      ["Загляните внутрь", "Как сделаны стабилизация по гироскопу, вид 360° или переозвучка."],
      ["Меняйте", "Версию для себя можно никому не показывать."],
      ["Передавайте дальше", "Как есть или со своими правками: под той же лицензией, с исходным кодом и отметкой об изменениях."],
      ["Подключайте своих ИИ-агентов", "В том числе локальных, на вашем же компьютере."],
    ],
    naming: "Одна строка остаётся на виду, если вы передаёте LinArt Cut или свою версию дальше:",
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
    endTitle: "Берите, пробуйте, заглядывайте внутрь.",
  },
}

/** "{code}" in the story. */
const CODE: Record<CutLicence, Text> = {
  gpl: { en: ", and its code is open", de: ", und sein Code ist offen", ru: ", а его код открыт" },
  "source-available": { en: ", and you can look at its code", de: ", und sein Code ist einsehbar", ru: ", а его код можно посмотреть" },
  codeLater: { en: "", de: "", ru: "" },
}

/** What another licence says instead; `lastFact` takes the place of the GPL in the side column. */
type Words = Partial<Story> & { lastFact: Pair }

const SOURCE_AVAILABLE: Record<Language, Words> = {
  en: {
    badge: "Free · source available · Windows 10 / 11",
    lead: "LinArt Cut costs nothing, and you can look at its source code. It works on your own computer, without an account and without a watermark.",
    lastFact: ["Code in plain sight", "read it and suggest a correction"],
    openTitle: "The code is there to see",
    user: [
      ["Use it free of charge", "Every function works without paying."],
      ["Your films are yours", "My name does not have to appear in them."],
      ["You needn’t take my word for it", "Anyone who reads code can check what the program does."],
    ],
    dev: [
      ["Look inside", "See how the gyro stabilisation, the 360° view or the dubbing is done."],
      ["Change it for yourself", "Adapt the program to the way you work."],
      ["Suggest a correction", "Found a fault or a better way? Send us your change."],
      ["Connect your own AI agents", "Local ones too, running on your own machine."],
    ],
    naming: "LinArt Cut, or your own version of it, may not be released under another name: the brand stays with LinArt Labs.",
  },
  de: {
    badge: "Kostenlos · Quellcode einsehbar · Windows 10 / 11",
    lead: "LinArt Cut kostet nichts, und der Quellcode ist einsehbar. Das Programm arbeitet auf Ihrem eigenen Computer, ohne Konto und ohne Wasserzeichen.",
    lastFact: ["Code zum Nachlesen", "ansehen und eine Korrektur vorschlagen"],
    openTitle: "Den Code dürfen Sie ansehen",
    user: [
      ["Kostenlos nutzen", "Alle Funktionen arbeiten auch ohne Bezahlung."],
      ["Ihre Filme gehören Ihnen", "Mein Name muss darin nicht vorkommen."],
      ["Sie müssen mir nicht einfach glauben", "Wer Code lesen kann, darf nachsehen, was das Programm tut."],
    ],
    dev: [
      ["Hineinschauen", "Wie die Gyro-Stabilisierung, die 360°-Ansicht oder die Vertonung gemacht ist."],
      ["Für sich ändern", "Passen Sie das Programm an Ihre Arbeit an."],
      ["Eine Korrektur vorschlagen", "Fehler gefunden oder eine bessere Lösung? Schicken Sie uns Ihre Änderung."],
      ["Eigene KI-Agenten anschließen", "Auch lokale, die auf Ihrem Rechner laufen."],
    ],
    naming: "LinArt Cut oder eine eigene Version davon darf nicht unter einem anderen Namen veröffentlicht werden: Die Marke bleibt bei LinArt Labs.",
  },
  ru: {
    badge: "Бесплатно · код можно посмотреть · Windows 10 / 11",
    lead: "LinArt Cut ничего не стоит, а его исходный код можно посмотреть. Программа работает на вашем компьютере, без регистрации и без водяных знаков.",
    lastFact: ["Код на виду", "можно прочитать и предложить правку"],
    openTitle: "Код на виду",
    user: [
      ["Пользуйтесь бесплатно", "Все функции работают и без оплаты."],
      ["Ваши фильмы принадлежат вам", "Моё имя в них указывать не нужно."],
      ["Верить мне на слово не обязательно", "Кто умеет читать код, может проверить, что делает программа."],
    ],
    dev: [
      ["Загляните внутрь", "Как сделаны стабилизация по гироскопу, вид 360° или переозвучка."],
      ["Меняйте для себя", "Подстройте программу под свою работу."],
      ["Предложите правку", "Нашли ошибку или решение получше? Пришлите нам своё изменение."],
      ["Подключайте своих ИИ-агентов", "В том числе локальных, на вашем же компьютере."],
    ],
    naming: "Выпускать LinArt Cut или свою версию под другим именем нельзя: бренд остаётся за LinArt Labs.",
  },
}

/** The two cards say here what is allowed and what is not, the gold box what comes later. */
const CODE_LATER: Record<Language, Words> = {
  en: {
    badge: "Free · Windows 10 / 11",
    lead: "LinArt Cut costs nothing. It works on your own computer, without an account and without a watermark.",
    lastFact: ["Updates on your click", "a new version is installed when you decide"],
    openTitle: "What you may do and what you may not",
    openLead: "In short, in everyday words. We will publish the full terms together with the first version.",
    userTitle: "You may",
    user: [
      ["Use it free of charge", "Also for videos you earn money with."],
      ["Do what you like with your films", "They are yours, and my name does not have to appear in them."],
      ["Pass the program on", "Unchanged, just as you downloaded it."],
    ],
    devTitle: "You may not",
    dev: [
      ["Release changed versions", "If something is missing, write to us."],
      ["Release our program under another name", "LinArt Cut stays LinArt Cut: the brand belongs to LinArt Labs."],
    ],
    naming: "We plan to show the source code later.",
    endTitle: "Take it, try it, tell me what’s missing.",
  },
  de: {
    badge: "Kostenlos · Windows 10 / 11",
    lead: "LinArt Cut kostet nichts. Das Programm arbeitet auf Ihrem eigenen Computer, ohne Konto und ohne Wasserzeichen.",
    lastFact: ["Updates auf Ihren Klick", "eine neue Version kommt, wenn Sie es möchten"],
    openTitle: "Was erlaubt ist und was nicht",
    openLead: "Kurz und in einfachen Worten. Die vollständigen Bedingungen veröffentlichen wir zusammen mit der ersten Version.",
    userTitle: "Erlaubt",
    user: [
      ["Kostenlos nutzen", "Auch für Videos, mit denen Sie Geld verdienen."],
      ["Mit Ihren Filmen machen, was Sie wollen", "Sie gehören Ihnen, und mein Name muss darin nicht vorkommen."],
      ["Das Programm weitergeben", "Unverändert, so wie Sie es heruntergeladen haben."],
    ],
    devTitle: "Nicht erlaubt",
    dev: [
      ["Veränderte Versionen veröffentlichen", "Fehlt Ihnen etwas? Schreiben Sie uns."],
      ["Unser Programm unter anderem Namen veröffentlichen", "LinArt Cut bleibt LinArt Cut: Die Marke gehört LinArt Labs."],
    ],
    naming: "Den Quellcode möchten wir später zeigen.",
    endTitle: "Nehmen, ausprobieren, schreiben, was fehlt.",
  },
  ru: {
    badge: "Бесплатно · Windows 10 / 11",
    lead: "LinArt Cut ничего не стоит. Программа работает на вашем компьютере, без регистрации и без водяных знаков.",
    lastFact: ["Обновления по вашей кнопке", "новая версия ставится, когда решите вы"],
    openTitle: "Что можно и что нельзя",
    openLead: "Коротко, обычными словами. Полные условия опубликуем вместе с первой версией.",
    userTitle: "Можно",
    user: [
      ["Пользоваться бесплатно", "В том числе для видео, на которых вы зарабатываете."],
      ["Делать со своими фильмами что угодно", "Они принадлежат вам, моё имя в них указывать не нужно."],
      ["Передавать программу дальше", "Без изменений, такой, какой вы её скачали."],
    ],
    devTitle: "Нельзя",
    dev: [
      ["Выпускать изменённые версии", "Если чего-то не хватает, напишите нам."],
      ["Выпускать нашу программу под другим именем", "LinArt Cut остаётся LinArt Cut: бренд принадлежит LinArt Labs."],
    ],
    naming: "Исходный код мы планируем показать позже.",
    endTitle: "Берите, пробуйте, пишите, чего не хватает.",
  },
}

/** The words of the page in one language, for the licence chosen in cut-links.ts. */
export function cutStory(language: Language): Story {
  const known = STORY[language] ? language : "en"
  const base = STORY[known]
  const why = base.why.map((text) => text.replace("{code}", CODE[CUT_LICENCE][known]))
  if (CUT_LICENCE === "gpl") return { ...base, why }
  const { lastFact, ...words } = (CUT_LICENCE === "codeLater" ? CODE_LATER : SOURCE_AVAILABLE)[known]
  return { ...base, ...words, why, facts: [...base.facts.slice(0, -1), lastFact] }
}
