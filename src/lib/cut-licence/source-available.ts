import type { LicenceMode } from "./types"

/** The code may be read and corrections proposed, nobody may release it under a name of their own. */
export const LICENCE: LicenceMode = {
  rules: false,
  showsSource: true,
  namingLine: "",
  words: {
    en: {
      badge: "Free · source available · Windows 10 / 11",
      openTitle: "The code is there to see",
      openLead: "A program is written as text. Usually only the maker gets to see that text. Here everyone may read it.",
      userTitle: "If you just want to make videos",
      user: [
        ["Use it free of charge", "Every function works without paying."],
        ["Your films are yours", "My name does not have to appear in them."],
        ["You needn’t take my word for it", "Anyone who reads code can check what the program does."],
      ],
      devTitle: "If you write programs",
      dev: [
        ["Look inside", "See how the gyro stabilisation, the 360° view or the dubbing is done."],
        ["Change it for yourself", "Adapt the program to the way you work."],
        ["Suggest a correction", "Found a fault or a better way? Send us your change."],
        ["Connect your own AI agents", "Local ones too, running on your own machine."],
      ],
      naming: "LinArt Cut, or your own version of it, may not be released under another name: the brand stays with LinArt Labs.",
      endTitle: "Download it, try it, look inside.",
      lastFact: ["Code in plain sight", "read it and suggest a correction"],
      code: ", and you can look at its code",
      licence: "We will publish the licence terms together with the first version. Films you make with LinArt Cut are yours.",
    },
    de: {
      badge: "Kostenlos · Quellcode einsehbar · Windows 10 / 11",
      openTitle: "Den Code dürfen Sie ansehen",
      openLead: "Ein Programm wird als Text geschrieben. Meist bekommt ihn nur der Hersteller zu sehen. Hier dürfen ihn alle lesen.",
      userTitle: "Wenn Sie einfach Videos machen",
      user: [
        ["Kostenlos nutzen", "Alle Funktionen arbeiten auch ohne Bezahlung."],
        ["Ihre Filme gehören Ihnen", "Mein Name muss darin nicht vorkommen."],
        ["Sie müssen mir nicht einfach glauben", "Wer Code lesen kann, darf nachsehen, was das Programm tut."],
      ],
      devTitle: "Wenn Sie programmieren",
      dev: [
        ["Hineinschauen", "Wie die Gyro-Stabilisierung, die 360°-Ansicht oder die Vertonung gemacht ist."],
        ["Für sich ändern", "Passen Sie das Programm an Ihre Arbeit an."],
        ["Eine Korrektur vorschlagen", "Fehler gefunden oder eine bessere Lösung? Schicken Sie uns Ihre Änderung."],
        ["Eigene KI-Agenten anschließen", "Auch lokale, die auf Ihrem Rechner laufen."],
      ],
      naming: "LinArt Cut oder eine eigene Version davon darf nicht unter einem anderen Namen veröffentlicht werden: Die Marke bleibt bei LinArt Labs.",
      endTitle: "Herunterladen, ausprobieren, hineinschauen.",
      lastFact: ["Code zum Nachlesen", "ansehen und eine Korrektur vorschlagen"],
      code: ", und sein Code ist einsehbar",
      licence: "Die Lizenzbedingungen veröffentlichen wir zusammen mit der ersten Version. Filme, die Sie mit LinArt Cut machen, gehören Ihnen.",
    },
    ru: {
      badge: "Бесплатно · код можно посмотреть · Windows 10 / 11",
      openTitle: "Код на виду",
      openLead: "Любая программа написана текстом. Обычно его видит только тот, кто её делает. Здесь его может прочитать каждый.",
      userTitle: "Если вы просто делаете видео",
      user: [
        ["Пользуйтесь бесплатно", "Все функции работают и без оплаты."],
        ["Ваши фильмы принадлежат вам", "Моё имя в них указывать не нужно."],
        ["Верить мне на слово не обязательно", "Кто умеет читать код, может проверить, что делает программа."],
      ],
      devTitle: "Если вы пишете программы",
      dev: [
        ["Загляните внутрь", "Как сделаны стабилизация по гироскопу, вид 360° или переозвучка."],
        ["Меняйте для себя", "Подстройте программу под свою работу."],
        ["Предложите правку", "Нашли ошибку или решение получше? Пришлите нам своё изменение."],
        ["Подключайте своих ИИ-агентов", "В том числе локальных, на вашем же компьютере."],
      ],
      naming: "Выпускать LinArt Cut или свою версию под другим именем нельзя: бренд остаётся за LinArt Labs.",
      endTitle: "Скачивайте, пробуйте, заглядывайте внутрь.",
      lastFact: ["Код на виду", "можно прочитать и предложить правку"],
      code: ", а его код можно посмотреть",
      licence: "Условия лицензии опубликуем вместе с первой версией. Фильмы, которые вы делаете в LinArt Cut, принадлежат вам.",
    },
  },
}
