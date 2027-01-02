import type { Language } from "@/lib/i18n-config"

/**
 * Words that stand on /cut only together with a download: the gift, how to start an unsigned program, how to check the file, what is known not to work.
 * The limits say the same as "Known limits" in the help of the program (linartvoice/docs/help_*.md): change them together.
 */
type Pair = readonly [title: string, text: string]

type Words = {
  beta: string
  giftMark: string
  /** Vladimir's own words of 31 December 2026: do not change. */
  gift: string
  giftLink: string
  /** Leads to whats-new/ on GitHub. */
  withPictures: string
  /** Right under the download buttons and at the end of the post. Says the same as point 7 of the licence: no full exclusion of liability. */
  asIs: string
  licenceWord: string
  howTo: string
  github: string
  newsTitle: string
  readMore: string
  back: string
  download: string
  pictureNote: string
  checkLead: string
  checkSteps: readonly string[]
  checkWrong: string
  screenLead: string
  screenOnly: string
  screenBlocked: string
  limitsTitle: string
  limitsLead: string
  limits: readonly Pair[]
  report: string
  guideTitle: string
  guide: string
  licence: string
  licenceTitle: string
  /** Above the text, when it is not the one that counts. */
  licencePrevails: string
  /** Label of the fold-out with the German text; "" = none. */
  licenceFull: string
  source: string
  rawSource: string
  /** Instead of "updates on your click": the program tells about a new version when it may, but neither loads nor installs it. */
  noUpdateFact: Pair
  noUpdatePrivacy: Pair
}

const WORDS: Record<Language, Words> = {
  en: {
    beta: "Beta",
    giftMark: "A gift from LinArt Labs for New Year 2027",
    gift: "A New Year’s gift from me to everyone: LinArt Cut. Use it free of charge, at home and at work. Yes, I’m that wonderful. And modest, too 🙂",
    asIs: "The program is free of charge and provided as is, without warranty. We are liable only where the law requires it. Keep a copy of important files.",
    licenceWord: "Licence",
    giftLink: "What’s new in 2.7.1",
    withPictures: "What’s new, with pictures",
    howTo: "How to start it and check the file",
    github: "The file comes from GitHub (USA), which sees the address of your connection.",
    newsTitle: "News",
    readMore: "Read the post",
    back: "Everything about LinArt Cut",
    download: "To the download",
    pictureNote: "Picture from a trial version with the Russian interface; the people are drawn. The program itself speaks English, German and Russian.",
    checkLead: "The program is not signed for Windows yet. You can check for yourself that the file reached you unchanged, before you start it:",
    checkSteps: ["Open the Start menu, type PowerShell and press Enter.", "Paste this line and press Enter. If you saved the file somewhere else, change the path:", "The long number under “Hash” must be the same as this one (SHA-256). Capital or small letters make no difference:"],
    checkWrong: "If it is different, do not start the program. Delete the file, download it again, and write to me if it happens twice.",
    screenLead: "Windows SmartScreen may show a blue window, “Windows protected your PC”. It appears because the program is new and has no signature that Windows knows. It does not mean that a virus was found.",
    screenOnly: "Click “Run anyway” only for a file that you loaded from this page.",
    screenBlocked: "If “Smart App Control” is on in Windows 11, it can block the program completely, without such a button. Then this version does not run on your computer. I do not advise you to switch that protection off for LinArt Cut.",
    limitsTitle: "What doesn’t work well yet",
    limitsLead: "This is a beta. These limits are known; you will probably find others.",
    limits: [
      ["Tested mostly on one laptop", "AMD Ryzen AI Max+ PRO 395 with Radeon 8060S graphics, Windows 11. I tried it only briefly on a second computer; other graphics chips have not been tested. If a graphics card is not suitable, the processor does the work, and that takes longer."],
      ["People in 360° footage", "The processor looks for them, and that takes much longer than the piece itself; you can stop it with a button. Somebody who comes back may stand in the list twice: drag one entry onto the other. While following, the program knows a person by the colours of the clothes, so somebody dressed much the same can take over. When the frame becomes dashed, check that place and show the person once more."],
      ["360° cameras", "Files of the DJI Osmo 360 (.OSV and .LRF). Insta360 files and finished 360° panoramas cannot be turned yet."],
      ["Long films in 4K and 8K", "Little tested. Save a short piece first."],
      ["10-bit colour", "A normal film is saved in 8 bits. ProRes 422 HQ and H.265 10 bit keep the 10 bits of the footage when the film has only cuts and dissolves. With titles, effects or layers the picture goes through 8 bits; the program says so beside the choice."],
      ["Files for other programs", "ProRes, WebM and DXV are new. Save a short piece first and open it in the program you need it for."],
      ["HEIC and RAW photos", "New, and not tested with the files of all phones and cameras. If a photo does not open, please write to me."],
      ["Languages of the subtitles", "Kazakh speech, for example, is recognised less well, Uzbek and Mongolian badly, Kyrgyz not at all. For many languages the quality is not known yet; the program marks them in the list. Always read the text. Thai, Khmer, Lao, Burmese and Tibetan cannot be chosen yet."],
      ["Voices for dubbing", "The voices that speak without internet cannot be downloaded yet. In this beta, dubbing speaks with the online voice of Microsoft, and only if you allow it: the text of the phrases then goes there."],
      ["Music under speech", "Where the speech has not been recognised, the music goes down by the loudness of the sound. Laughter or gusts of wind can lower it, too. The check box “Quieter under speech” switches this off."],
      ["Undo in dubbing", "The language of the original and the chosen video do not come back with Ctrl+Z. Choose them again."],
      ["Updates", "If you allow it, the program tells you about a new version. It does not install it by itself yet: you load it from this page."],
    ],
    report: "Report a fault",
    guideTitle: "Two guides are in the folder",
    guide: "One is for you, the other for a language model that you connect over MCP. It tells the model which commands the editor has and how to use them. What comes out depends on the model, so look at the result.",
    licence: "Read the full licence",
    licenceTitle: "Licence of LinArt Cut",
    licencePrevails: "This is a translation. The German text prevails.",
    licenceFull: "The full text in German",
    source: "Source code of FFmpeg and its GPL parts for this version",
    rawSource: "Source code of LibRaw 0.22.2",
    noUpdateFact: ["New versions here", "the program tells you if you allow it, and you decide when to load one"],
    noUpdatePrivacy: ["Looking for a new version", "Only if you say yes: the program asks you once. Then it reads the version number and a few lines of text from linart.club once a day. It sends nothing about you or your projects; the server sees the address of your connection, as every website does. Without your yes it asks nothing, and you can switch it off again in the settings."],
  },
  de: {
    beta: "Beta",
    giftMark: "Ein Geschenk von LinArt Labs zum neuen Jahr 2027",
    gift: "Mein Neujahrsgeschenk an alle: LinArt Cut. Kostenlos, zu Hause und bei der Arbeit. So ein wunderbarer Mensch bin ich. Und so bescheiden 🙂",
    asIs: "Das Programm ist kostenlos und wird so überlassen, wie es ist, ohne Gewährleistung. Wir haften nur, soweit das Gesetz es verlangt. Sichern Sie wichtige Dateien.",
    licenceWord: "Lizenz",
    giftLink: "Das ist neu in 2.7.1",
    withPictures: "Was ist neu, mit Bildern",
    howTo: "So starten Sie das Programm und prüfen die Datei",
    github: "Die Datei kommt von GitHub (USA). GitHub sieht dabei die Adresse Ihres Anschlusses.",
    newsTitle: "Neuigkeiten",
    readMore: "Beitrag lesen",
    back: "Alles über LinArt Cut",
    download: "Zum Download",
    pictureNote: "Bild aus einer Testversion mit russischer Oberfläche; die Personen sind gezeichnet. Das Programm selbst spricht Deutsch, Englisch und Russisch.",
    checkLead: "Das Programm ist für Windows noch nicht signiert. Ob die Datei unverändert bei Ihnen angekommen ist, können Sie vor dem Start selbst prüfen:",
    checkSteps: ["Öffnen Sie das Startmenü, tippen Sie PowerShell und drücken Sie Enter.", "Fügen Sie diese Zeile ein und drücken Sie Enter. Liegt die Datei woanders, ändern Sie den Pfad:", "Die lange Zahl unter „Hash“ muss mit dieser übereinstimmen (SHA-256). Groß- und Kleinschreibung spielt keine Rolle:"],
    checkWrong: "Ist sie anders, starten Sie das Programm nicht. Löschen Sie die Datei, laden Sie sie noch einmal, und schreiben Sie mir, wenn es wieder passiert.",
    screenLead: "Windows SmartScreen zeigt eventuell ein blaues Fenster: „Der Computer wurde durch Windows geschützt“. Es erscheint, weil das Programm neu ist und keine Signatur hat, die Windows kennt. Dass ein Virus gefunden wurde, bedeutet es nicht.",
    screenOnly: "Klicken Sie nur bei einer Datei, die Sie von dieser Seite geladen haben, auf „Trotzdem ausführen“.",
    screenBlocked: "Ist in Windows 11 die „Intelligente App-Steuerung“ eingeschaltet, kann sie das Programm ganz blockieren, ohne einen solchen Knopf. Dann läuft diese Version auf Ihrem Computer nicht. Ich rate davon ab, diesen Schutz für LinArt Cut auszuschalten.",
    limitsTitle: "Was noch nicht gut geht",
    limitsLead: "Das ist eine Beta. Diese Grenzen sind bekannt, vermutlich finden Sie noch andere.",
    limits: [
      ["Vor allem auf einem Laptop geprüft", "AMD Ryzen AI Max+ PRO 395 mit Radeon-8060S-Grafik, Windows 11. Auf einem zweiten Computer habe ich es nur kurz ausprobiert, andere Grafikchips sind nicht geprüft. Passt eine Grafikkarte nicht, rechnet der Prozessor, und das dauert länger."],
      ["Personen in 360°-Aufnahmen", "Der Prozessor sucht sie, und das dauert viel länger als das Stück selbst; mit einem Knopf können Sie die Suche anhalten. Wer wiederkommt, steht eventuell zweimal in der Liste: Ziehen Sie einen Eintrag auf den anderen. Beim Verfolgen erkennt das Programm eine Person an den Farben der Kleidung, deshalb kann jemand mit sehr ähnlicher Kleidung ihren Platz einnehmen. Wird der Rahmen gestrichelt, prüfen Sie die Stelle und zeigen Sie die Person noch einmal."],
      ["360°-Kameras", "Dateien der DJI Osmo 360 (.OSV und .LRF). Insta360-Dateien und fertige 360°-Panoramen lassen sich noch nicht drehen."],
      ["Lange Filme in 4K und 8K", "Wenig erprobt. Speichern Sie zuerst ein kurzes Stück."],
      ["Farbe mit 10 Bit", "Ein gewöhnlicher Film wird mit 8 Bit gespeichert. ProRes 422 HQ und H.265 10 Bit behalten die 10 Bit der Aufnahme, wenn der Film nur Schnitte und Überblendungen hat. Mit Titeln, Effekten oder Ebenen läuft das Bild durch 8 Bit; das steht im Programm neben der Auswahl."],
      ["Dateien für andere Programme", "ProRes, WebM und DXV sind neu. Speichern Sie zuerst ein kurzes Stück und öffnen Sie es in dem Programm, für das Sie es brauchen."],
      ["HEIC- und RAW-Fotos", "Neu und nicht mit den Dateien aller Handys und Kameras geprüft. Öffnet sich ein Foto nicht, schreiben Sie mir bitte."],
      ["Sprachen der Untertitel", "Kasachische Sprache zum Beispiel wird schlechter erkannt, Usbekisch und Mongolisch schlecht, Kirgisisch gar nicht. Bei vielen Sprachen ist die Qualität noch nicht bekannt; das Programm kennzeichnet sie in der Liste. Lesen Sie den Text immer durch. Thai, Khmer, Laotisch, Birmanisch und Tibetisch lassen sich noch nicht wählen."],
      ["Stimmen für die Vertonung", "Die Stimmen, die ohne Internet sprechen, kann man noch nicht herunterladen. In dieser Beta spricht die Vertonung mit der Online-Stimme von Microsoft, und nur, wenn Sie es erlauben: Der Text der Sätze geht dann dorthin."],
      ["Musik unter der Sprache", "Wo die Sprache nicht erkannt wurde, richtet sich die Musik nach der Lautstärke des Tons. Dann können auch Lachen oder Windböen sie leiser machen. Das Häkchen „Leiser unter Sprache“ schaltet das aus."],
      ["Rückgängig bei der Vertonung", "Die Sprache des Originals und das gewählte Video kommen mit Strg+Z nicht zurück. Wählen Sie sie neu."],
      ["Updates", "Wenn Sie es erlauben, meldet das Programm eine neue Version. Von selbst installiert es sie noch nicht: Sie laden sie von dieser Seite."],
    ],
    report: "Fehler melden",
    guideTitle: "Im Ordner liegen zwei Anleitungen",
    guide: "Eine ist für Sie, die andere für ein Sprachmodell, das Sie über MCP verbinden. Sie sagt dem Modell, welche Befehle der Editor hat und wie man sie benutzt. Was dabei herauskommt, hängt vom Modell ab, sehen Sie sich das Ergebnis also an.",
    licence: "Die ganze Lizenz lesen",
    licenceTitle: "Lizenz von LinArt Cut",
    licencePrevails: "",
    licenceFull: "",
    source: "Quellcode von FFmpeg und seinen GPL-Teilen für diese Version",
    rawSource: "Quellcode von LibRaw 0.22.2",
    noUpdateFact: ["Neue Versionen hier", "das Programm meldet sie, wenn Sie es erlauben, und Sie entscheiden, wann Sie laden"],
    noUpdatePrivacy: ["Suche nach einer neuen Version", "Nur wenn Sie Ja sagen: Das Programm fragt Sie einmal. Dann liest es einmal am Tag die Versionsnummer und einige Zeilen Text von linart.club. Über Sie und Ihre Projekte sendet es nichts; die Adresse Ihres Anschlusses sieht der Server wie jede Website. Ohne Ihr Ja fragt es nichts ab, und in den Einstellungen können Sie es wieder ausschalten."],
  },
  ru: {
    beta: "Бета",
    giftMark: "Подарок от LinArt Labs к Новому году 2027",
    gift: "Новогодний подарок всем от меня: LinArt Cut. Пользуйтесь бесплатно, и дома, и на работе. Вот такой я прекрасный человек. И скромный 🙂",
    asIs: "Программа бесплатная и распространяется как есть, без гарантий. Ответственность мы несём только там, где её требует закон. Сделайте копию важных файлов.",
    licenceWord: "Лицензия",
    giftLink: "Что нового в 2.7.1",
    withPictures: "Что нового, с картинками",
    howTo: "Как запустить и как проверить файл",
    github: "Файл загружается с GitHub (США), он видит адрес вашего подключения.",
    newsTitle: "Новости",
    readMore: "Читать пост",
    back: "Всё о LinArt Cut",
    download: "К загрузке",
    pictureNote: "Картинка из пробной версии, люди на ней нарисованы.",
    checkLead: "Программа пока не подписана для Windows. До запуска вы можете сами проверить, что файл дошёл до вас без изменений:",
    checkSteps: ["Откройте меню «Пуск», наберите PowerShell и нажмите Enter.", "Вставьте эту строку и нажмите Enter. Если файл лежит в другом месте, поменяйте путь:", "Длинное число под словом «Hash» должно совпасть с этим (SHA-256). Большие и маленькие буквы не важны:"],
    checkWrong: "Если число другое, не запускайте программу. Удалите файл и скачайте ещё раз, а если это повторится, напишите мне.",
    screenLead: "Windows SmartScreen может показать синее окно «Система Windows защитила ваш компьютер». Оно появляется, потому что программа новая и у неё нет подписи, которую знает Windows. Это не значит, что найден вирус.",
    screenOnly: "Нажимайте «Выполнить в любом случае» только для файла, скачанного с этой страницы.",
    screenBlocked: "Если в Windows 11 включено «Интеллектуальное управление приложениями», оно может заблокировать программу совсем, без такой кнопки. Тогда эта версия на вашем компьютере не запустится. Выключать эту защиту ради LinArt Cut я не советую.",
    limitsTitle: "Что пока получается не очень",
    limitsLead: "Это бета. Эти ограничения уже известны, но, скорее всего, найдутся и другие.",
    limits: [
      ["Проверено в основном на одном ноутбуке", "AMD Ryzen AI Max+ PRO 395 с графикой Radeon 8060S, Windows 11. На втором компьютере я попробовал её лишь коротко, другие видеочипы не проверены. Если видеокарта не подходит, считает процессор, это дольше."],
      ["Люди в съёмке 360°", "Их ищет процессор, и это идёт намного дольше, чем длится сам кусок; поиск можно остановить кнопкой. Кто ушёл и вернулся, может стоять в списке дважды: перетащите одну запись на другую. Когда программа ведёт человека, она узнаёт его по цветам одежды, поэтому его место может занять другой, одетый очень похоже. Если рамка стала пунктирной, проверьте это место и покажите человека ещё раз."],
      ["Камеры 360°", "Файлы DJI Osmo 360 (.OSV и .LRF). Файлы Insta360 и готовые панорамы 360° поворачивать пока нельзя."],
      ["Длинные фильмы в 4K и 8K", "Проверены мало. Сначала сохраните короткий кусок."],
      ["Цвет 10 бит", "Обычный фильм сохраняется в 8 битах. ProRes 422 HQ и H.265 10 бит сохраняют 10 бит съёмки, если в фильме только склейки и растворения. С титрами, эффектами или слоями картинка проходит через 8 бит; программа пишет об этом рядом с выбором."],
      ["Файлы для других программ", "ProRes, WebM и DXV появились только что. Сначала сохраните короткий кусок и откройте его в той программе, для которой он нужен."],
      ["Фото HEIC и RAW", "Это новое, с файлами всех телефонов и камер не проверено. Если фото не открывается, напишите мне."],
      ["Языки субтитров", "Казахская речь, например, распознаётся хуже, узбекская и монгольская плохо, киргизская не распознаётся. Для многих языков качество пока неизвестно, программа отмечает их в списке. Текст всегда прочитайте. Тайский, кхмерский, лаосский, бирманский и тибетский выбрать пока нельзя."],
      ["Голоса для переозвучки", "Голоса, которые говорят без интернета, скачать пока нельзя. В этой бете озвучивает онлайн-голос Microsoft, и только если вы его разрешите: текст фраз тогда уходит туда."],
      ["Музыка под речью", "Где речь не распознана, музыка стихает по громкости звука. Тогда её могут приглушить и смех, и порывы ветра. Галочка «Тише, когда говорят» это выключает."],
      ["Отмена в переозвучке", "Язык оригинала и выбранное видео не возвращаются по Ctrl+Z. Выберите их заново."],
      ["Обновления", "Если вы разрешите, программа сообщит о новой версии. Сама она её пока не устанавливает: вы скачиваете её с этой страницы."],
    ],
    report: "Сообщить об ошибке",
    guideTitle: "В папке лежат две инструкции",
    guide: "Одна для вас, другая для языковой модели, которую вы подключите через MCP. Из неё модель узнаёт, какие команды есть в редакторе и как ими пользоваться. Что получится, зависит от модели, поэтому результат посмотрите сами.",
    licence: "Прочитать лицензию целиком",
    licenceTitle: "Лицензия LinArt Cut",
    licencePrevails: "",
    licenceFull: "Полный текст на немецком",
    source: "Исходный код FFmpeg и его частей под GPL для этой версии",
    rawSource: "Исходный код LibRaw 0.22.2",
    noUpdateFact: ["Новые версии здесь", "программа сообщит о них, если вы разрешите, а когда скачать, решаете вы"],
    noUpdatePrivacy: ["Проверка новой версии", "Только если вы согласитесь: программа спросит вас один раз. Тогда раз в день она читает с linart.club номер версии и несколько строк текста. О вас и ваших проектах она ничего не передаёт; адрес вашего подключения сервер видит, как любой сайт. Без вашего согласия она ничего не запрашивает, а в настройках это можно снова выключить."],
  },
}

export const releaseWords = (language: Language): Words => WORDS[language] ?? WORDS.en
