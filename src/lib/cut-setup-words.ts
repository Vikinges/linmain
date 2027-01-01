import type { Language } from "@/lib/i18n-config"

/** The three steps from the download to the first video, for people who have never installed a program. Buttons of Windows are named as Windows names them. */
type Steps = readonly (readonly [title: string, text: string])[]

type Words = {
  button: string
  archive: string
  archiveText: string
  setupSteps: Steps
  zipSteps: Steps
  blue: string
  more: string
  run: string
  drop: string
  updates: string
  whyBlue: string
  checkTitle: string
  /** Instead of "download it, unpack it, start it". */
  noAccount: string
}

const WORDS: Record<Language, Words> = {
  en: {
    button: "Download for Windows",
    archive: "Archive without installation",
    archiveText: "The same program as a zip file. Unpack it into a folder of your own, for example in Documents, leave all files together and start LinArtCut.exe.",
    setupSteps: [
      ["Download", "Press the button. The file goes to your Downloads folder. If the browser asks whether to keep it, keep it."],
      ["Install", "Double-click the file. If a blue window appears, click “More info”, then “Run anyway”."],
      ["Start", "Double-click the LinArt Cut icon on the desktop and drop a video into the window."],
    ],
    zipSteps: [
      ["Download and unpack", "The file goes to your Downloads folder. Right-click it, choose “Extract All” and pick a folder. Leave all files together."],
      ["Start LinArtCut.exe", "Double-click it. If a blue window appears, click “More info”, then “Run anyway”."],
      ["Drop a video in", "Drag a video from your folder into the window of the program."],
    ],
    blue: "Windows protected your PC",
    more: "More info",
    run: "Run anyway",
    drop: "Drop your video here",
    updates: "New versions appear on this page. You have an older one? Install the new one over it: your settings and projects stay.",
    whyBlue: "Why does the blue window appear?",
    checkTitle: "For those who want to be sure: check the file (SHA-256)",
    noAccount: "download it, install it, start it",
  },
  de: {
    button: "Für Windows herunterladen",
    archive: "Archiv ohne Installation",
    archiveText: "Dasselbe Programm als Zip-Datei. Entpacken Sie sie in einen eigenen Ordner, zum Beispiel in Dokumente, lassen Sie alle Dateien zusammen und starten Sie LinArtCut.exe.",
    setupSteps: [
      ["Herunterladen", "Drücken Sie den Knopf. Die Datei landet im Ordner Downloads. Fragt der Browser, ob er sie behalten soll, behalten Sie sie."],
      ["Installieren", "Doppelklicken Sie auf die Datei. Erscheint ein blaues Fenster, klicken Sie auf „Weitere Informationen“, dann auf „Trotzdem ausführen“."],
      ["Starten", "Doppelklicken Sie auf das Symbol LinArt Cut auf dem Desktop und ziehen Sie ein Video ins Fenster."],
    ],
    zipSteps: [
      ["Laden und entpacken", "Die Datei landet im Ordner Downloads. Klicken Sie sie mit der rechten Maustaste an, wählen Sie „Alle extrahieren“ und einen Ordner. Lassen Sie alle Dateien zusammen."],
      ["LinArtCut.exe starten", "Doppelklicken Sie darauf. Erscheint ein blaues Fenster, klicken Sie auf „Weitere Informationen“, dann auf „Trotzdem ausführen“."],
      ["Video hineinziehen", "Ziehen Sie ein Video aus Ihrem Ordner in das Fenster des Programms."],
    ],
    blue: "Der Computer wurde durch Windows geschützt",
    more: "Weitere Informationen",
    run: "Trotzdem ausführen",
    drop: "Video hierher ziehen",
    updates: "Neue Versionen erscheinen auf dieser Seite. Sie haben eine ältere? Installieren Sie die neue darüber: Ihre Einstellungen und Projekte bleiben.",
    whyBlue: "Warum erscheint das blaue Fenster?",
    checkTitle: "Für alle, die sichergehen möchten: die Datei prüfen (SHA-256)",
    noAccount: "herunterladen, installieren, starten",
  },
  ru: {
    button: "Скачать для Windows",
    archive: "Архив без установки",
    archiveText: "Та же программа zip-файлом. Распакуйте его в свою папку, например в «Документы», оставьте все файлы вместе и запустите LinArtCut.exe.",
    setupSteps: [
      ["Скачайте", "Нажмите кнопку. Файл попадёт в папку «Загрузки». Если браузер спросит, оставить ли файл, оставьте."],
      ["Установите", "Щёлкните по файлу дважды. Если появится синее окно, нажмите «Подробнее», затем «Выполнить в любом случае»."],
      ["Запустите", "Щёлкните дважды по значку LinArt Cut на рабочем столе и перетащите видео в окно."],
    ],
    zipSteps: [
      ["Скачайте и распакуйте", "Файл попадёт в папку «Загрузки». Щёлкните по нему правой кнопкой, выберите «Извлечь все» и папку. Все файлы оставьте вместе."],
      ["Запустите LinArtCut.exe", "Щёлкните по нему дважды. Если появится синее окно, нажмите «Подробнее», затем «Выполнить в любом случае»."],
      ["Перетащите видео", "Возьмите видео из своей папки и перетащите его в окно программы."],
    ],
    blue: "Система Windows защитила ваш компьютер",
    more: "Подробнее",
    run: "Выполнить в любом случае",
    drop: "Перетащите видео сюда",
    updates: "Новые версии появляются на этой странице. У вас более старая? Установите новую поверх неё: настройки и проекты останутся.",
    whyBlue: "Почему появляется синее окно?",
    checkTitle: "Для тех, кто хочет убедиться: проверить файл (SHA-256)",
    noAccount: "скачали, установили, запустили",
  },
}

export const setupWords = (language: Language): Words => WORDS[language] ?? WORDS.en
