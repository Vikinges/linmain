import { MODEL_GUIDE } from "@/lib/cut-release"
import type { Language } from "@/lib/i18n-config"

/** News about LinArt Cut: listed on /cut, each with its own address /cut/news/<slug>. Vladimir speaks in the first person; each language is written on its own. */
type Part = { title?: string; text?: string; list?: readonly string[] }
type Words = { title: string; short: string; parts: readonly Part[]; model: string }
export type CutNews = { slug: string; date: string; picture: { src: string; width: number; height: number; alt: Record<Language, string>; /** The same picture with the window in the language of the reader. */ own?: Record<Language, { src: string; width: number; height: number }> }; /** The post opens with the words of the gift. */ gift?: boolean; /** Line below the picture; without it that of the trial version with drawn people. */ note?: Record<Language, string>; /** whats-new/<version>/ with pictures is on GitHub. */ pictures?: boolean; words: Record<Language, Words> }

export const newsPicture = (news: CutNews, language: Language) => news.picture.own?.[language] ?? { src: news.picture.src, width: news.picture.width, height: news.picture.height }

export const CUT_NEWS: readonly CutNews[] = [
  {
    slug: "2-7-1",
    pictures: true,
    date: "2027-01-02",
    picture: {
      src: "/assets/cut/story/from_pictures_en.jpg",
      width: 1600,
      height: 706,
      own: {
        en: { src: "/assets/cut/story/from_pictures_en.jpg", width: 1600, height: 706 },
        de: { src: "/assets/cut/story/from_pictures_de.jpg", width: 1600, height: 749 },
        ru: { src: "/assets/cut/story/from_pictures_ru.jpg", width: 1600, height: 722 },
      },
      alt: {
        en: "The window “Video from pictures”: 240 photos recognised as a time lapse, with the choice of time lapse, animation or slide show",
        de: "Das Fenster „Video aus Bildern“: 240 Fotos als Zeitraffer erkannt, zur Wahl stehen Zeitraffer, Animation und Diashow",
        ru: "Окно «Видео из картинок»: 240 фото распознаны как таймлапс, можно выбрать таймлапс, анимацию или слайд-шоу",
      },
    },
    note: {
      en: "The real window; the landscape in it is drawn.",
      de: "Das echte Fenster; die Landschaft darin ist gezeichnet.",
      ru: "Настоящее окно программы, пейзаж в нём нарисован.",
    },
    words: {
      en: {
        title: "LinArt Cut 2.7.1: video from pictures",
        short: "A folder of pictures becomes a video, subtitles come in 96 languages, and photos from the phone and RAW photos open by themselves. Still a beta.",
        parts: [
          { text: "A new version of LinArt Cut is here. It is still a beta and free of charge, for work too." },
          {
            title: "What’s new",
            list: [
              "Video from pictures: drag in a folder, and the program sees by itself whether it is a time lapse, an animation made of single frames or photos for a slide show. You can save it as a video right away or go on editing it.",
              "A transparent background can stay: as ProRes 4444 for editing or as a small WebM file.",
              "For editing and large screens there are ProRes 422 HQ, H.265 with 10 bits and DXV.",
              "Photos from the phone (HEIC) and RAW photos such as DNG open by themselves. This is new, and I have not tested it with all cameras.",
              "Subtitles: 96 languages to choose from, Kazakh among them. If the program took the spoken language for another one, you choose it yourself.",
              "Subtitles can use any font of your computer. If it lacks letters of your language, the whole text appears in a similar font.",
              "A photo in the preview no longer stays black on a hot laptop.",
            ],
          },
          { title: "Please check the subtitles", text: "The languages are not equally good. Kazakh speech, for example, is recognised less well, and for many languages I do not know the quality yet. The program marks them in the list. Please read the text before you publish the video." },
          { title: "If you have an older version", text: "Load 2.7.1 from this site and install it over the old one. Your settings and projects stay. Version 2.6.9 tells you about it if you allowed that; 2.6.8 does not." },
          { text: "If something doesn’t work, write to me: vladimir@linart.club." },
        ],
        model: "",
      },
      de: {
        title: "LinArt Cut 2.7.1: Video aus Bildern",
        short: "Aus einem Ordner mit Bildern wird ein Video, Untertitel gibt es in 96 Sprachen, Handyfotos und RAW-Fotos öffnen sich von selbst. Weiter eine Beta.",
        parts: [
          { text: "Eine neue Version von LinArt Cut ist da. Sie ist weiter eine Beta und kostenlos, auch für die Arbeit." },
          {
            title: "Das ist neu",
            list: [
              "Video aus Bildern: Ziehen Sie einen Ordner hinein, und das Programm erkennt selbst, ob es ein Zeitraffer, eine Animation aus Einzelbildern oder Fotos für eine Diashow sind. Sie können das Ergebnis gleich als Video speichern oder weiter bearbeiten.",
              "Ein transparenter Hintergrund kann bleiben: als ProRes 4444 zum Schneiden oder als kleine WebM-Datei.",
              "Für Schnitt und große Bildschirme gibt es ProRes 422 HQ, H.265 mit 10 Bit und DXV.",
              "Fotos vom Handy (HEIC) und RAW-Fotos wie DNG öffnen sich von selbst. Das ist neu, und ich habe es nicht mit allen Kameras geprüft.",
              "Untertitel: 96 Sprachen zur Auswahl, auch Kasachisch. Hat das Programm die gesprochene Sprache verwechselt, wählen Sie sie selbst.",
              "Untertitel können jede Schrift Ihres Computers benutzen. Fehlen ihr Zeichen Ihrer Sprache, erscheint der ganze Text in einer ähnlichen Schrift.",
              "Ein Foto in der Vorschau bleibt auf einem heißen Laptop nicht mehr schwarz.",
            ],
          },
          { title: "Bitte prüfen Sie die Untertitel", text: "Nicht alle Sprachen sind gleich gut. Kasachische Sprache zum Beispiel wird schlechter erkannt, und bei vielen Sprachen kenne ich die Qualität noch nicht. Das Programm kennzeichnet sie in der Liste. Lesen Sie den Text bitte durch, bevor Sie das Video veröffentlichen." },
          { title: "Wenn Sie eine ältere Version haben", text: "Laden Sie 2.7.1 von dieser Website und installieren Sie sie über die alte. Ihre Einstellungen und Projekte bleiben. Die Version 2.6.9 meldet sie Ihnen, wenn Sie das erlaubt haben; 2.6.8 nicht." },
          { text: "Wenn etwas nicht funktioniert, schreiben Sie mir: vladimir@linart.club." },
        ],
        model: "",
      },
      ru: {
        title: "LinArt Cut 2.7.1: видео из картинок",
        short: "Папка с картинками становится видео, субтитры бывают на 96 языках, а фото с телефона и RAW открываются сами. Это по-прежнему бета.",
        parts: [
          { text: "Вышла новая версия LinArt Cut. Это по-прежнему бета, и она бесплатная, для работы тоже." },
          {
            title: "Что нового",
            list: [
              "Видео из картинок: перетащите папку, и программа сама поймёт, таймлапс это, анимация из отдельных кадров или фото для слайд-шоу. Можно сразу сохранить видео или монтировать дальше.",
              "Прозрачный фон можно оставить: ProRes 4444 для монтажа или лёгкий файл WebM.",
              "Для монтажа и больших экранов есть ProRes 422 HQ, H.265 10 бит и DXV.",
              "Фото с телефона (HEIC) и RAW, например DNG, открываются сами. Это новое, и со всеми камерами я это не проверял.",
              "Субтитры: на выбор 96 языков, есть и казахский. Если программа приняла язык речи за другой, выберите его сами.",
              "Для субтитров подходит любой шрифт компьютера. Если в нём нет букв вашего языка, весь текст показывается похожим шрифтом.",
              "Фото в просмотре больше не остаётся чёрным на горячем ноутбуке.",
            ],
          },
          { title: "Проверяйте субтитры", text: "Языки получаются по-разному. Казахская речь, например, распознаётся хуже, а для многих языков я качества пока не знаю. Программа отмечает их в списке. Прочитайте текст, прежде чем публиковать видео." },
          { title: "Если у вас более старая версия", text: "Скачайте 2.7.1 с этого сайта и установите поверх старой. Настройки и проекты останутся. Версия 2.6.9 сама сообщит о ней, если вы это разрешили, а 2.6.8 не сообщит." },
          { text: "Если что-то не работает, напишите мне: vladimir@linart.club." },
        ],
        model: "",
      },
    },
  },
  {
    slug: "2-6-9",
    date: "2027-01-01",
    picture: {
      src: "/assets/cut/story/film_sound.jpg",
      width: 1920,
      height: 1080,
      alt: {
        en: "The editor with a film from Norway: music below the speech on the timeline, “Quieter under speech” switched on at the right",
        de: "Der Editor mit einem Film aus Norwegen: Musik unter der Sprache auf der Zeitleiste, rechts ist „Leiser unter Sprache“ eingeschaltet",
        ru: "Редактор с фильмом из Норвегии: музыка под речью на таймлайне, справа включено «Тише, когда говорят»",
      },
    },
    note: {
      en: "Picture from an earlier version. The program speaks English, German and Russian.",
      de: "Bild aus einer früheren Version. Das Programm spricht Deutsch, Englisch und Russisch.",
      ru: "Картинка из более ранней версии с английским интерфейсом. Программа говорит и по-русски.",
    },
    words: {
      en: {
        title: "LinArt Cut 2.6.9: the first update",
        short: "Music can be heard under speech, and the program can tell you when there is a new version. Still a beta.",
        parts: [
          { text: "Happy New Year! The first update of LinArt Cut is here. It is still a beta and free of charge, for work too." },
          { title: "If you have 2.6.8", text: "Version 2.6.8 does not know about new versions. So please load 2.6.9 once by hand from this site and install it over the old one. Your settings and projects stay." },
          {
            title: "What’s new",
            list: [
              "The program asks once whether it may tell you about new versions. If you say yes, it reads only the version number and three lines of text from linart.club once a day. Nothing about you or your videos is sent. Without your yes it asks nothing. It shows the notice and opens the page; it does not install anything by itself yet.",
              "Music and songs can be heard clearly under speech and end together with the film. Where music is already in place, its volume stays as you set it.",
              "The film for the phone goes into the folder that the page “Export” shows. Logo and titles stay whole.",
              "“Stop” in speech recognition answers at once.",
              "Dubbing also works when nobody speaks in the first video.",
              "If the sound is shorter than the picture, the film is saved to the end.",
            ],
          },
          { text: "If something doesn’t work, write to me: vladimir@linart.club." },
        ],
        model: "",
      },
      de: {
        title: "LinArt Cut 2.6.9: das erste Update",
        short: "Musik ist unter der Sprache zu hören, und das Programm kann Bescheid geben, wenn es eine neue Version gibt. Weiter eine Beta.",
        parts: [
          { text: "Ein gutes neues Jahr! Das erste Update von LinArt Cut ist da. Es ist weiter eine Beta und kostenlos, auch für die Arbeit." },
          { title: "Wenn Sie 2.6.8 haben", text: "Die Version 2.6.8 weiß nichts von neuen Versionen. Laden Sie 2.6.9 deshalb bitte einmal selbst von dieser Website und installieren Sie sie über die alte. Ihre Einstellungen und Projekte bleiben." },
          {
            title: "Das ist neu",
            list: [
              "Das Programm fragt einmal, ob es neue Versionen melden darf. Sagen Sie Ja, liest es einmal am Tag nur die Versionsnummer und drei Zeilen Text von linart.club. Über Sie und Ihre Videos wird nichts gesendet. Ohne Ihr Ja fragt es nichts ab. Es zeigt den Hinweis und öffnet die Seite, von selbst installiert es noch nichts.",
              "Musik und Lieder sind unter der Sprache deutlich zu hören und enden zusammen mit dem Film. Wo Musik schon liegt, bleibt ihre Lautstärke, wie Sie sie eingestellt haben.",
              "Der Film für das Handy kommt in den Ordner, den die Seite „Export“ zeigt. Logo und Titel bleiben vollständig.",
              "„Stopp“ bei der Spracherkennung wirkt sofort.",
              "Die Vertonung funktioniert auch, wenn im ersten Video niemand spricht.",
              "Ist der Ton kürzer als das Bild, wird der Film trotzdem bis zum Ende gespeichert.",
            ],
          },
          { text: "Wenn etwas nicht funktioniert, schreiben Sie mir: vladimir@linart.club." },
        ],
        model: "",
      },
      ru: {
        title: "LinArt Cut 2.6.9: первое обновление",
        short: "Музыку слышно под речью, и программа может сообщить, что вышла новая версия. Это по-прежнему бета.",
        parts: [
          { text: "С Новым годом! Вышло первое обновление LinArt Cut. Это по-прежнему бета, и она бесплатная, для работы тоже." },
          { title: "Если у вас 2.6.8", text: "Версия 2.6.8 не знает о новых версиях. Поэтому скачайте 2.6.9 один раз сами с этого сайта и установите поверх старой. Настройки и проекты останутся." },
          {
            title: "Что нового",
            list: [
              "Программа один раз спросит, сообщать ли вам о новых версиях. Если вы согласитесь, раз в день она прочитает с linart.club только номер версии и три строки текста. О вас и ваших видео ничего не отправляется. Без вашего согласия она ничего не запрашивает. Она покажет сообщение и откроет страницу, а сама пока ничего не устанавливает.",
              "Музыку и песни хорошо слышно под речью, и заканчиваются они вместе с фильмом. Где музыка уже стоит, её громкость остаётся такой, как вы поставили.",
              "Фильм для телефона ложится в ту папку, которую показывает страница «Экспорт». Логотип и титры видны целиком.",
              "«Стоп» прекращает распознавание речи сразу.",
              "Переозвучка работает и тогда, когда в первом видео никто не говорит.",
              "Если звук короче картинки, фильм всё равно сохраняется до конца.",
            ],
          },
          { text: "Если что-то не работает, напишите мне: vladimir@linart.club." },
        ],
        model: "",
      },
    },
  },
  {
    slug: "2-6-8",
    gift: true,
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
  if (!MODEL_GUIDE || !words.model) return words.parts
  const at = words.parts.findIndex((part) => part.list) + 1
  return [...words.parts.slice(0, at), { text: words.model }, ...words.parts.slice(at)]
}
