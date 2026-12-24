import type { Language } from "@/lib/i18n-config"

type Text = Record<Language, string>

/**
 * Short films of the program at work (public/assets/cut/<id>_en.mp4 + .jpg poster): the window in English, only drawn footage,
 * no sound. Made by tools/site_films/film.py of the program. A film without a file is not shown.
 */
export const CUT_FILMS: Array<{ id: string; title: Text; text: Text }> = [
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
]
