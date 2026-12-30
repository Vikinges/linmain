import type { Language } from "@/lib/i18n-config"

type Text = Record<Language, string>

/**
 * Short films of the program at work (public/assets/cut/<id>_en.mp4 + .jpg poster): the window in English, footage from the published films on the channel or drawn,
 * no sound except in "dubbing". Made by tools/site_films of the program (series.py --page copies them here). A film without a file is not shown.
 */
export const CUT_FILMS: Array<{ id: string; title: Text; text: Text; /** has sound: does not start by itself */ sound?: boolean }> = [
  {
    id: "guide",
    title: { en: "Not sure what a button does? Ask it.", de: "Unklar, was ein Knopf macht? Fragen Sie ihn.", ru: "Непонятно, что делает кнопка? Спросите её." },
    text: {
      en: "Drag the question mark onto a clip or a button. LinArt Cut tells you what it is and offers the next step.",
      de: "Ziehen Sie das Fragezeichen auf einen Clip oder einen Knopf. LinArt Cut sagt, was es ist, und bietet den nächsten Schritt an.",
      ru: "Перетащите вопросительный знак на клип или кнопку. LinArt Cut скажет, что это, и предложит следующий шаг.",
    },
  },
  {
    id: "sound",
    title: { en: "Wind out, music in", de: "Wind raus, Musik rein", ru: "Ветер убрать, музыку добавить" },
    text: {
      en: "Click the sound of a clip and press Delete: the video stays. Then drag your music under the film.",
      de: "Klicken Sie auf den Ton eines Clips und drücken Sie Entf: Das Video bleibt. Dann ziehen Sie Ihre Musik unter den Film.",
      ru: "Щёлкните по звуку клипа и нажмите Del: видео останется. Потом перетащите под фильм свою музыку.",
    },
  },
  {
    id: "points",
    title: { en: "Move through the picture", de: "Durch das Bild fahren", ru: "Движение внутри кадра" },
    text: {
      en: "Set one point, go on in the clip and move or enlarge the picture. LinArt Cut glides from one to the other.",
      de: "Setzen Sie einen Punkt, gehen Sie im Clip weiter und verschieben oder vergrößern Sie das Bild. LinArt Cut gleitet von einem zum anderen.",
      ru: "Поставьте точку, перейдите дальше по клипу и сдвиньте или увеличьте картинку. LinArt Cut плавно проведёт от одной точки к другой.",
    },
  },
  {
    id: "say",
    title: { en: "A slip of the tongue? Say “cut that out”", de: "Versprochen? Sagen Sie „Schneid das raus“", ru: "Оговорились? Скажите «вырежи»" },
    text: {
      en: "Say it aloud while filming and carry on. LinArt Cut looks for these words in the speech and marks what it finds in red. You decide what goes.",
      de: "Sagen Sie es beim Drehen laut und machen Sie weiter. LinArt Cut sucht diese Worte in der Sprache und markiert rot, was es findet. Was wegkommt, entscheiden Sie.",
      ru: "Скажите это вслух при съёмке и продолжайте. LinArt Cut ищет эти слова в речи и помечает найденное красным. Что вырезать, решаете вы.",
    },
  },
  {
    id: "dissolve",
    title: { en: "See the dissolve while you edit", de: "Die Überblendung schon beim Schneiden sehen", ru: "Растворение видно уже при монтаже" },
    text: {
      en: "Put a transition on a cut with one click. The preview mixes both clips while the film plays.",
      de: "Ein Klick setzt einen Übergang an den Schnitt. Die Vorschau mischt beide Clips, während der Film läuft.",
      ru: "Один щелчок ставит переход на стык. В просмотре оба клипа смешиваются прямо во время проигрывания.",
    },
  },
  {
    id: "assistant",
    title: { en: "Write what you want", de: "Schreiben Sie, was Sie möchten", ru: "Напишите, что нужно" },
    text: {
      en: "Type a wish such as “Make this clip warmer”. The assistant carries it out, one click takes it back. For free wording it needs a language model on your computer.",
      de: "Schreiben Sie einen Wunsch wie „Mach diesen Clip wärmer“. Der Assistent führt ihn aus, ein Klick nimmt ihn zurück. Für freie Formulierungen braucht er ein Sprachmodell auf Ihrem Computer.",
      ru: "Напишите просьбу, например «сделай этот клип теплее». Ассистент выполнит её, один щелчок всё вернёт. Для свободных фраз нужна языковая модель на вашем компьютере.",
    },
  },
  {
    id: "look360",
    title: { en: "Film first, choose the view later", de: "Erst filmen, dann die Blickrichtung wählen", ru: "Сначала снять, потом выбрать ракурс" },
    text: {
      en: "Open a recording of a supported 360° camera and turn the view with the mouse: to the side, wide, or as a small planet.",
      de: "Öffnen Sie eine Aufnahme einer unterstützten 360°-Kamera und drehen Sie den Blick mit der Maus: zur Seite, weit oder als kleiner Planet.",
      ru: "Откройте запись поддерживаемой камеры 360° и поверните взгляд мышью: в сторону, шире или как маленькую планету.",
    },
  },
  {
    id: "shake",
    title: { en: "Shaky recording, calm picture", de: "Verwackelte Aufnahme, ruhiges Bild", ru: "Тряска в записи, спокойная картинка" },
    text: {
      en: "One switch takes the shake out, by the camera’s motion data or by the picture itself.",
      de: "Ein Schalter nimmt die Verwacklung heraus, nach den Bewegungsdaten der Kamera oder nach dem Bild selbst.",
      ru: "Один переключатель убирает тряску: по данным движения камеры или по самой картинке.",
    },
  },
  {
    id: "music",
    title: { en: "Cut to the beat of a song", de: "Schnitt im Takt eines Liedes", ru: "Нарезка в ритме песни" },
    text: {
      en: "The program finds the beat, picks lively shots and cuts on it. Not to your taste? Ask for another version.",
      de: "Das Programm findet den Takt, wählt lebendige Stellen und schneidet darauf. Gefällt es nicht, gibt es eine andere Variante.",
      ru: "Программа находит ритм, выбирает живые кадры и режет по нему. Не понравилось: попросите другой вариант.",
    },
  },
  {
    id: "pauses",
    title: { en: "Remove the pauses, keep every word", de: "Pausen weg, jedes Wort bleibt", ru: "Паузы убрать, слова оставить" },
    text: {
      en: "Silences are marked first. You untick what should stay.",
      de: "Stille Stellen werden erst markiert. Was bleiben soll, haken Sie ab.",
      ru: "Сначала программа отмечает тишину. С того, что должно остаться, снимите галочку.",
    },
  },
  {
    id: "subtitles",
    title: { en: "Subtitles you can correct", de: "Untertitel, die Sie korrigieren können", ru: "Субтитры, которые можно поправить" },
    text: {
      en: "The speech is written down on your computer. A double click changes a word.",
      de: "Die Sprache wird auf Ihrem Computer mitgeschrieben. Ein Doppelklick ändert ein Wort.",
      ru: "Речь записывается на вашем компьютере. Двойной щелчок меняет слово.",
    },
  },
  {
    id: "dubbing", sound: true,
    title: { en: "The same voice in another language", de: "Dieselbe Stimme in einer anderen Sprache", ru: "Тот же голос на другом языке" },
    text: {
      en: "English in, German out. The voice in this film is made by a computer. It has sound: press play.",
      de: "Englisch hinein, Deutsch heraus. Die Stimme in diesem Film ist künstlich. Mit Ton: auf Abspielen klicken.",
      ru: "На входе английский, на выходе немецкий. Голос в этом ролике синтетический. Ролик со звуком: нажмите воспроизведение.",
    },
  },
  {
    id: "upright",
    title: { en: "Upright for the phone", de: "Hochformat für das Handy", ru: "Вертикально для телефона" },
    text: {
      en: "Turn the frame and save the film for Shorts, TikTok or Reels.",
      de: "Drehen Sie den Bildausschnitt und speichern Sie den Film für Shorts, TikTok oder Reels.",
      ru: "Поверните кадр и сохраните фильм для Shorts, TikTok или Reels.",
    },
  },
  {
    id: "colour",
    title: { en: "From grey footage to a finished look", de: "Von grauen Aufnahmen zum fertigen Look", ru: "Из серой съёмки готовый цвет" },
    text: {
      en: "One click for a look, one click back to the picture as filmed.",
      de: "Ein Klick für einen Look, ein Klick zurück zum gefilmten Bild.",
      ru: "Один щелчок даёт стиль, ещё один возвращает картинку, как снято.",
    },
  },
  {
    id: "update",
    title: { en: "Updates on your click", de: "Updates auf Ihren Klick", ru: "Обновление по вашей кнопке" },
    text: {
      en: "Only what is new is loaded. Your project is saved and opened again. This film was made with a test update.",
      de: "Geladen wird nur, was neu ist. Ihr Projekt wird gespeichert und wieder geöffnet. Der Film zeigt ein Test-Update.",
      ru: "Загружается только новое. Проект сохраняется и открывается снова. В ролике показано пробное обновление.",
    },
  },
]
