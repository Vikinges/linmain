import { MODEL_GUIDE } from "@/lib/cut-release"
import type { Language } from "@/lib/i18n-config"

/** News about LinArt Cut: listed on /cut, each with its own address /cut/news/<slug>. Vladimir speaks in the first person; each language is written on its own. */
type Part = { title?: string; text?: string; list?: readonly string[] }
type Words = { title: string; short: string; parts: readonly Part[]; model: string }
export type CutNews = { slug: string; date: string; picture: { src: string; width: number; height: number; alt: Record<Language, string> }; words: Record<Language, Words> }

export const CUT_NEWS: readonly CutNews[] = [
  {
    slug: "2-6-8",
    date: "2026-12-31",
    picture: {
      src: "/assets/cut/story/tool360.jpg",
      width: 1920,
      height: 1093,
      alt: {
        en: "The tool for 360° footage with drawn people: one large in the middle, three in windows of their own, the navigator at the top right",
        de: "Das Werkzeug für 360°-Aufnahmen mit gezeichneten Personen: eine groß in der Mitte, drei in eigenen Fenstern, oben rechts der Navigator",
        ru: "Инструмент для съёмки 360° с нарисованными людьми: один крупно в центре, трое в своих окнах, справа вверху навигатор",
      },
    },
    words: {
      en: {
        title: "LinArt Cut 2.6.8: a New Year’s gift",
        short: "My video editor for Windows is here for everyone, free of charge, for work too. This is a beta.",
        parts: [
          { text: "Happy New Year! Today I’m releasing my video editor for Windows. It is free of charge, for work too. This is the first version for everyone. It is a beta." },
          { title: "What it does by itself", text: "It finds the pauses in speech and the beat of a song and suggests where to cut. It takes out shake. It writes speech down as subtitles. In 360° footage it looks for the people around the camera. The last word is always yours." },
          { title: "Who it is for", text: "For anyone who films family, trips, lessons or YouTube videos and wants to edit them on their own computer." },
          {
            title: "What’s new in 2.6.8",
            list: [
              "360° footage now has one tool. The program finds people and shows them in a list, and you can give each a name. Drag somebody onto the picture and they get a window of their own. The navigator always shows where the camera is looking.",
              "At the lower right you can see what the computer is doing and how busy it is.",
              "360° footage is prepared for saving faster than in the trial versions.",
              "The assistant carries out simple wishes, such as “cut here” or “undo”, at once and without a language model.",
            ],
          },
          { title: "Everything runs on your own computer", text: "The program itself does not send your videos, photos or voice recordings anywhere. No account, no watermark. Subtitles and dubbing need models that you download once; translation also needs the free program LM Studio." },
          { title: "Honestly, about the first version", text: "I tested it mostly on one laptop, so something may not work. In difficult 360° scenes the program sometimes loses a person. Windows may show a warning at the first start, because the program is not signed yet. The page explains how to check the file." },
          { text: "If LinArt Cut is useful to you, you can support me with any amount. That is voluntary; every function is open without it. And if something doesn’t work, write to me: vladimir@linart.club." },
        ],
        model: "You can connect a language model of your own: the folder has a guide for you and one for the model.",
      },
      de: {
        title: "LinArt Cut 2.6.8: ein Geschenk zum neuen Jahr",
        short: "Mein Videoeditor für Windows ist für alle da, kostenlos, auch für die Arbeit. Das ist eine Beta.",
        parts: [
          { text: "Einen guten Rutsch! Heute veröffentliche ich meinen Videoeditor für Windows. Er ist kostenlos, auch für die Arbeit. Das ist die erste Version für alle. Es ist eine Beta." },
          { title: "Was er selbst macht", text: "Er findet die Pausen in der Sprache und den Takt eines Liedes und schlägt vor, wo geschnitten wird. Er nimmt Verwacklungen heraus. Er schreibt Sprache als Untertitel mit. In 360°-Aufnahmen sucht er die Personen rund um die Kamera. Das letzte Wort haben immer Sie." },
          { title: "Für wen", text: "Für alle, die Familie, Reisen, Unterricht oder YouTube-Videos filmen und das auf dem eigenen Computer schneiden möchten." },
          {
            title: "Neu in 2.6.8",
            list: [
              "Für 360°-Aufnahmen gibt es jetzt ein einziges Werkzeug. Das Programm findet Personen und zeigt sie in einer Liste, jeder können Sie einen Namen geben. Ziehen Sie jemanden ins Bild, und die Person bekommt ein eigenes Fenster. Der Navigator zeigt immer, wohin die Kamera schaut.",
              "Unten rechts sehen Sie, was der Computer gerade tut und wie stark er ausgelastet ist.",
              "360°-Aufnahmen werden schneller zum Speichern vorbereitet als in den Testversionen.",
              "Einfache Wünsche wie „hier schneiden“ oder „rückgängig“ erledigt der Assistent sofort, ohne Sprachmodell.",
            ],
          },
          { title: "Alles läuft auf Ihrem Computer", text: "Das Programm selbst schickt Ihre Videos, Fotos und Stimmaufnahmen nirgendwohin. Kein Konto, kein Wasserzeichen. Für Untertitel und Vertonung laden Sie einmal Modelle herunter, für die Übersetzung brauchen Sie zusätzlich das kostenlose Programm LM Studio." },
          { title: "Ehrlich zur ersten Version", text: "Geprüft habe ich sie vor allem auf einem Laptop, deshalb kann es sein, dass etwas nicht funktioniert. In schwierigen 360°-Szenen verliert das Programm manchmal eine Person. Windows zeigt beim ersten Start eventuell eine Warnung, weil das Programm noch nicht signiert ist. Wie Sie die Datei prüfen, steht auf der Seite." },
          { text: "Wenn Ihnen LinArt Cut nützt, können Sie mich mit einem beliebigen Betrag unterstützen. Das ist freiwillig, alle Funktionen sind auch ohne offen. Und wenn etwas nicht funktioniert, schreiben Sie mir: vladimir@linart.club." },
        ],
        model: "Sie können Ihr eigenes Sprachmodell verbinden: Im Ordner liegt eine Anleitung für Sie und eine für das Modell.",
      },
      ru: {
        title: "LinArt Cut 2.6.8: подарок к Новому году",
        short: "Мой видеоредактор для Windows теперь для всех, бесплатно, для работы тоже. Это бета.",
        parts: [
          { text: "С наступающим Новым годом! Сегодня я выкладываю свой видеоредактор для Windows. Он бесплатный, для работы тоже. Это первая версия для всех. Это бета." },
          { title: "Что он делает сам", text: "Находит паузы в речи и ритм песни и предлагает, где резать. Убирает тряску. Записывает речь субтитрами. В съёмке 360° ищет людей вокруг камеры. Последнее слово всегда за вами." },
          { title: "Для кого", text: "Для тех, кто снимает семью, поездки, уроки или ролики для YouTube и хочет смонтировать всё это на своём компьютере." },
          {
            title: "Что нового в 2.6.8",
            list: [
              "Для съёмки 360° теперь один инструмент. Программа находит людей и показывает их списком, каждому можно дать имя. Перетащите человека на картинку, и у него будет своё окно. Навигатор всегда показывает, куда смотрит камера.",
              "Внизу справа видно, чем занят компьютер и насколько он загружен.",
              "Съёмка 360° готовится к сохранению быстрее, чем в пробных версиях.",
              "Простые просьбы, например «разрежь здесь» или «отмени», помощник выполняет сразу, без языковой модели.",
            ],
          },
          { title: "Всё работает на вашем компьютере", text: "Сама программа никуда не отправляет ваши видео, фото и записи голоса. Регистрации и водяного знака нет. Для субтитров и переозвучки нужно один раз скачать модели, для перевода нужна ещё бесплатная программа LM Studio." },
          { title: "Честно о первой версии", text: "Проверял я её в основном на одном ноутбуке, поэтому что-то может не сработать. В сложных сценах 360° программа иногда теряет человека. Windows при первом запуске может показать предупреждение: программа пока не подписана. Как проверить файл, написано на странице." },
          { text: "Если LinArt Cut вам пригодится, можно поддержать меня любой суммой. Это добровольно, все функции открыты и так. А если что-то не работает, напишите мне: vladimir@linart.club." },
        ],
        model: "Можно подключить свою языковую модель: в папке лежит инструкция и для вас, и для неё.",
      },
    },
  },
]

/** The parts of a post in reading order; the sentence about the own model comes after "what's new", and only when MODEL_GUIDE says so. */
export function newsParts(news: CutNews, language: Language): readonly Part[] {
  const words = news.words[language] ?? news.words.en
  if (!MODEL_GUIDE) return words.parts
  const at = words.parts.findIndex((part) => part.list) + 1
  return [...words.parts.slice(0, at), { text: words.model }, ...words.parts.slice(at)]
}
