"use client"

import { useEffect, useRef } from "react"
import { Captions, Languages, Music, Palette, RefreshCw, Rotate3d, Scissors, ShieldCheck, Smartphone, Sparkles, Type, Waves } from "lucide-react"
import { CUT_FILMS } from "@/components/cut/cut-films"
import { cutSteps } from "@/components/cut/cut-download-button"
import { CutStory } from "@/components/cut/cut-story"
import { CUT_LICENCE, REPO_URL } from "@/lib/cut-links"
import type { CutRelease } from "@/lib/cut"
import type { Language } from "@/lib/i18n-config"

const ICONS = [Scissors, Music, Captions, Type, Palette, Waves, Rotate3d, Smartphone, Languages, Sparkles] as const

const T = {
  en: {
    filmsTitle: "See it at work",
    featuresTitle: "What it does",
    features: [
      ["Cutting", "Split, trim, move clips, put pictures and videos on top of each other. Your original files are not changed."],
      ["Cut to music, remove pauses", "Finds the beat of a song and the pauses in speech and suggests the cuts. You decide which ones stay."],
      ["Subtitles", "Writes down the speech and shows it as subtitles you can correct on the timeline."],
      ["Titles and transitions", "Texts, plates and transitions, visible in the preview while the film plays."],
      ["Colour", "Brightness, contrast, looks and camera LUTs, for one clip or for all."],
      ["Calmer picture and sound", "Takes out shake, by the camera’s motion data where the file has it, otherwise by the picture. Reduces noise and turns music down under speech."],
      ["360° footage", "Choose afterwards where the viewer looks, for recordings of supported 360° cameras."],
      ["Shorts", "Upright versions for phones, the frame can follow a face."],
      ["Dubbing", "Translates speech and speaks it in another language, with the colour of your own voice if you want."],
      ["Assistant", "Write a wish in plain words; one undo takes it back."],
    ],
    needsTitle: "What your computer needs",
    needs: [
      ["Windows 10 or 11, 64-bit", "4 processor cores with AVX2, 16 GB of memory; 32 GB is better for dubbing. About 2 GB for the program."],
      ["Works without a strong graphics card", "Cutting, titles, colour, sound, stabilisation, 360° and saving films. Big files and AI effects are slower then."],
      ["Dubbing and subtitles", "Need models the program loads on your click, about 2.8 GB, once. Without a fast processor a dub takes much longer than the video itself."],
      ["Translation", "Needs the free program LM Studio with a language model, 6 to 19 GB depending on your computer. Without it you can type or paste the translation yourself."],
    ],
    privacyTitle: "What goes over the internet",
    privacy: [
      ["Your videos, photos and voice recordings", "The program itself does not send them anywhere, whatever the settings."],
      ["Dubbing without internet", "English, German, Spanish, French, Italian and Portuguese voices speak on your computer once their files are installed. This is switched on from the start."],
      ["Other languages", "Russian, Ukrainian, Lithuanian, Polish, Turkish and Chinese have no voice in the program yet. They stay off until you allow the online voice of Microsoft for a language; then the translated text goes there."],
      ["An AI agent you connect yourself", "Claude Desktop, for example, gets project texts, file names and, when it asks, single frames. Without your consent there is no such connection."],
      ["Updates", "Once a day the program asks this site whether there is a new version. It sends nothing about you, and you can switch it off."],
    ],
    installTitle: "Install",
    licencesTitle: "Licences",
    licenceSoon: "We will publish the licence terms together with the first version. Films you make with LinArt Cut are yours.",
    openSource: "LinArt Cut is open source: GPL-3.0 with additional terms. You may use, change and pass it on. Whoever passes on LinArt Cut or an own version keeps the source open, marks changes and leaves this line visible: “Based on LinArt Cut by LinArt Labs, Vladimir Linartas, linart.club”. Films you make with it are yours and need no such line.",
    sourceCode: "Source code",
    licences: "LinArt Cut contains open-source components, among them FFmpeg (GPL-3.0), PyTorch (BSD), faster-whisper, Demucs and Chatterbox (MIT), Kokoro (Apache-2.0), Piper, eSpeak NG and phonemizer (GPL-3.0). The full list is in the program under Help → About us. The French voice was made from the SIWIS recordings (University of Edinburgh, CC BY 4.0).",
    whatsNew: "What’s new in",
    checksum: "SHA-256 of the download, to compare before the first start",
  },
  de: {
    filmsTitle: "So sieht es aus",
    featuresTitle: "Was er kann",
    features: [
      ["Schneiden", "Clips teilen, kürzen, verschieben, Bilder und Videos übereinanderlegen. Ihre Originaldateien bleiben unverändert."],
      ["Schnitt zur Musik, Pausen entfernen", "Findet den Takt eines Liedes und die Pausen in der Sprache und schlägt Schnitte vor. Sie entscheiden, welche bleiben."],
      ["Untertitel", "Schreibt die Sprache mit und zeigt sie als Untertitel, die Sie auf der Zeitleiste korrigieren."],
      ["Titel und Übergänge", "Texte, Einblendungen und Übergänge, sichtbar in der Vorschau, während der Film läuft."],
      ["Farbe", "Helligkeit, Kontrast, Looks und Kamera-LUTs, für einen Clip oder für alle."],
      ["Ruhigeres Bild, ruhigerer Ton", "Nimmt Verwacklungen heraus, nach den Bewegungsdaten der Kamera, wenn die Datei sie enthält, sonst nach dem Bild. Mindert Rauschen und senkt Musik unter Sprache ab."],
      ["360°-Aufnahmen", "Wählen Sie nachträglich, wohin der Zuschauer blickt, bei Aufnahmen unterstützter 360°-Kameras."],
      ["Shorts", "Hochformat für das Handy, der Ausschnitt kann einem Gesicht folgen."],
      ["Vertonung", "Übersetzt Sprache und spricht sie in einer anderen Sprache, auf Wunsch mit der Klangfarbe Ihrer eigenen Stimme."],
      ["Assistent", "Schreiben Sie einen Wunsch in einfachen Worten; einmal Rückgängig nimmt ihn zurück."],
    ],
    needsTitle: "Was Ihr Computer braucht",
    needs: [
      ["Windows 10 oder 11, 64 Bit", "4 Prozessorkerne mit AVX2, 16 GB Arbeitsspeicher; für die Vertonung sind 32 GB besser. Etwa 2 GB für das Programm."],
      ["Läuft ohne starke Grafikkarte", "Schnitt, Titel, Farbe, Ton, Stabilisierung, 360° und das Speichern von Filmen. Große Dateien und KI-Effekte sind dann langsamer."],
      ["Vertonung und Untertitel", "Brauchen Modelle, die das Programm auf Ihren Klick lädt, etwa 2,8 GB, einmalig. Ohne schnellen Prozessor dauert eine Vertonung viel länger als das Video selbst."],
      ["Übersetzung", "Braucht das kostenlose Programm LM Studio mit einem Sprachmodell, je nach Computer 6 bis 19 GB. Ohne es können Sie die Übersetzung selbst eintippen oder einfügen."],
    ],
    privacyTitle: "Was ins Internet geht",
    privacy: [
      ["Ihre Videos, Fotos und Stimmaufnahmen", "Das Programm selbst sendet sie nirgendwohin, bei keiner Einstellung."],
      ["Vertonung ohne Internet", "Die Stimmen für Englisch, Deutsch, Spanisch, Französisch, Italienisch und Portugiesisch sprechen auf Ihrem Computer, sobald ihre Dateien installiert sind. Das ist von Anfang an eingeschaltet."],
      ["Andere Sprachen", "Für Russisch, Ukrainisch, Litauisch, Polnisch, Türkisch und Chinesisch hat das Programm noch keine Stimme. Sie bleiben aus, bis Sie für eine Sprache die Online-Stimme von Microsoft erlauben; dann geht der übersetzte Text dorthin."],
      ["Ein KI-Agent, den Sie selbst verbinden", "Claude Desktop zum Beispiel bekommt Projekttexte, Dateinamen und auf Anfrage einzelne Bilder. Ohne Ihre Zustimmung gibt es keine solche Verbindung."],
      ["Updates", "Einmal täglich fragt das Programm diese Website, ob es eine neue Version gibt. Es sendet nichts über Sie, und Sie können es ausschalten."],
    ],
    installTitle: "Installieren",
    licencesTitle: "Lizenzen",
    licenceSoon: "Die Lizenzbedingungen veröffentlichen wir zusammen mit der ersten Version. Filme, die Sie mit LinArt Cut machen, gehören Ihnen.",
    openSource: "LinArt Cut ist quelloffen: GPL-3.0 mit zusätzlichen Bedingungen. Sie dürfen es nutzen, ändern und weitergeben. Wer LinArt Cut oder eine eigene Version weitergibt, legt den Quellcode offen, kennzeichnet Änderungen und lässt diese Zeile sichtbar: „Based on LinArt Cut by LinArt Labs, Vladimir Linartas, linart.club“. Ihre Filme gehören Ihnen und brauchen diese Zeile nicht.",
    sourceCode: "Quellcode",
    licences: "LinArt Cut enthält Open-Source-Komponenten, darunter FFmpeg (GPL-3.0), PyTorch (BSD), faster-whisper, Demucs und Chatterbox (MIT), Kokoro (Apache-2.0), Piper, eSpeak NG und phonemizer (GPL-3.0). Die ganze Liste steht im Programm unter Hilfe → Über uns. Die französische Stimme entstand aus den SIWIS-Aufnahmen (University of Edinburgh, CC BY 4.0).",
    whatsNew: "Neu in",
    checksum: "SHA-256 des Downloads, zum Vergleichen vor dem ersten Start",
  },
  ru: {
    filmsTitle: "Как это выглядит",
    featuresTitle: "Что умеет",
    features: [
      ["Монтаж", "Разрезать, подрезать и переставлять клипы, класть картинки и видео друг на друга. Ваши исходные файлы не меняются."],
      ["Нарезка под музыку и без пауз", "Находит ритм песни и паузы в речи и предлагает, где резать. Что оставить, решаете вы."],
      ["Субтитры", "Записывает речь и показывает её субтитрами, которые можно поправить на таймлайне."],
      ["Титры и переходы", "Надписи, плашки и переходы видны в просмотре, пока идёт фильм."],
      ["Цвет", "Яркость, контраст, готовые стили и LUT камер, для одного клипа или для всех."],
      ["Спокойная картинка и звук", "Убирает тряску по данным движения камеры, если они есть в файле, иначе по самой картинке. Снижает шум и приглушает музыку под речью."],
      ["Съёмка 360°", "Куда смотрит зритель, выбираете после съёмки, для записей поддерживаемых камер 360°."],
      ["Shorts", "Вертикальные ролики для телефона, кадр может следовать за лицом."],
      ["Переозвучка", "Переводит речь и произносит её на другом языке, при желании тембром вашего голоса."],
      ["Ассистент", "Напишите просьбу обычными словами; одна отмена всё вернёт."],
    ],
    needsTitle: "Что нужно компьютеру",
    needs: [
      ["Windows 10 или 11, 64 бит", "4 ядра процессора с AVX2, 16 ГБ памяти; для переозвучки лучше 32 ГБ. Около 2 ГБ для программы."],
      ["Работает без мощной видеокарты", "Монтаж, титры, цвет, звук, стабилизация, 360° и сохранение фильмов. Большие файлы и эффекты ИИ тогда медленнее."],
      ["Переозвучка и субтитры", "Нужны модели, программа скачает их по вашей кнопке, около 2,8 ГБ, один раз. Без быстрого процессора переозвучка идёт намного дольше самого видео."],
      ["Перевод", "Нужна бесплатная программа LM Studio с языковой моделью, от 6 до 19 ГБ в зависимости от компьютера. Без неё перевод можно вписать или вставить самому."],
    ],
    privacyTitle: "Что уходит в интернет",
    privacy: [
      ["Ваши видео, фото и записи голоса", "Сама программа никуда их не отправляет, при любых настройках."],
      ["Переозвучка без интернета", "Английский, немецкий, испанский, французский, итальянский и португальский голоса говорят на вашем компьютере, когда их файлы установлены. Это включено с самого начала."],
      ["Другие языки", "Для русского, украинского, литовского, польского, турецкого и китайского своего голоса в программе пока нет. Они выключены, пока вы не разрешите для языка голос Microsoft: тогда туда уходит переведённый текст."],
      ["ИИ-агент, которого вы подключили сами", "Например, Claude Desktop получает тексты проекта, названия файлов и по запросу отдельные кадры. Без вашего согласия такого подключения нет."],
      ["Обновления", "Раз в день программа спрашивает этот сайт, есть ли новая версия. О вас она ничего не сообщает, проверку можно выключить."],
    ],
    installTitle: "Установка",
    licencesTitle: "Лицензии",
    licenceSoon: "Условия лицензии опубликуем вместе с первой версией. Фильмы, которые вы делаете в LinArt Cut, принадлежат вам.",
    openSource: "Код LinArt Cut открыт: GPL-3.0 с дополнительными условиями. Программу можно использовать, менять и передавать. Кто передаёт LinArt Cut или свою версию, открывает исходный код, отмечает изменения и оставляет на виду строку «Based on LinArt Cut by LinArt Labs, Vladimir Linartas, linart.club». Ваши фильмы принадлежат вам, в них эта строка не нужна.",
    sourceCode: "Исходный код",
    licences: "В LinArt Cut есть открытые компоненты, среди них FFmpeg (GPL-3.0), PyTorch (BSD), faster-whisper, Demucs и Chatterbox (MIT), Kokoro (Apache-2.0), Piper, eSpeak NG и phonemizer (GPL-3.0). Полный список в программе: Справка → О нас. Французский голос создан на записях SIWIS (University of Edinburgh, CC BY 4.0).",
    whatsNew: "Что нового в",
    checksum: "SHA-256 файла, чтобы сверить перед первым запуском",
  },
} as const

/** A muted loop that is loaded and runs only while it is on the screen; with "reduce motion" the poster stays, with controls. */
function Film({ id, label, sound = false }: { id: string; label: string; sound?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const video = ref.current
    if (!video || sound) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true
      return
    }
    const seen = new IntersectionObserver(([entry]) => (entry.isIntersecting ? void video.play().catch(() => undefined) : video.pause()), { threshold: 0.35 })
    seen.observe(video)
    return () => seen.disconnect()
  }, [sound])
  return (
    <video ref={ref} muted={!sound} loop={!sound} controls={sound} playsInline preload="none" poster={`/assets/cut/${id}_en.jpg`} width={1920} height={1080} aria-label={label} className="h-auto w-full">
      <source src={`/assets/cut/${id}_en.mp4`} type="video/mp4" />
    </video>
  )
}

const H2 = ({ children }: { children: string }) => <h2 className="text-3xl font-bold text-white md:text-4xl">{children}</h2>
const frame = "overflow-hidden rounded-xl border border-white/10 bg-[#141414] shadow-2xl shadow-black/50"

function Pairs({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return (
    <dl className="divide-y divide-white/10">
      {rows.map(([label, value]) => (
        <div key={label} className="grid gap-1 py-4 md:grid-cols-[17rem_1fr] md:gap-6">
          <dt className="font-semibold text-white">{label}</dt>
          <dd className="leading-relaxed text-gray-300">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** linart.club/cut — the page of LinArt Cut. Only what the program really does; release data comes from the signed update.json. */
export function CutLanding({ language, release, films }: { language: Language; release: CutRelease | null; films: string[] }) {
  const t = T[language] ?? T.en
  const notes = release ? release.notes[language] || release.notes.en || "" : ""
  const shown = CUT_FILMS.filter((film) => films.includes(film.id))

  return (
    <div className="mx-auto max-w-6xl space-y-24 px-4">
      <CutStory language={language} release={release} opening />

      {shown.length > 0 && (
        <section className="space-y-10">
          <H2>{t.filmsTitle}</H2>
          {shown.slice(0, 3).map((film, index) => (
            <div key={film.id} className="grid items-center gap-6 md:grid-cols-[1fr_2fr]">
              <div className={index % 2 ? "space-y-2 md:order-2" : "space-y-2"}>
                <h3 className="text-xl font-semibold text-white">{film.title[language]}</h3>
                <p className="leading-relaxed text-gray-300">{film.text[language]}</p>
              </div>
              <div className={frame}>
                <Film id={film.id} label={film.title[language]} sound={film.sound} />
              </div>
            </div>
          ))}
          {shown.length > 3 && (
            <div className="grid gap-x-6 gap-y-10 md:grid-cols-2">
              {shown.slice(3).map((film) => (
                <div key={film.id} className="space-y-3">
                  <div className={frame}>
                    <Film id={film.id} label={film.title[language]} sound={film.sound} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{film.title[language]}</h3>
                  <p className="leading-relaxed text-gray-300">{film.text[language]}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      <section className="space-y-8">
        <H2>{t.featuresTitle}</H2>
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {t.features.map(([title, text], index) => {
            const Icon = ICONS[index]
            return (
              <div key={title} className="flex gap-4">
                <Icon className="mt-1 h-6 w-6 shrink-0 text-[#d8b26a]" aria-hidden />
                <div className="space-y-1">
                  <h3 className="font-semibold text-white">{title}</h3>
                  <p className="leading-relaxed text-gray-300">{text}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="space-y-4">
        <H2>{t.needsTitle}</H2>
        <Pairs rows={t.needs} />
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-8 w-8 shrink-0 text-[#d8b26a]" aria-hidden />
          <H2>{t.privacyTitle}</H2>
        </div>
        <Pairs rows={t.privacy} />
      </section>

      <section className="space-y-8">
        <H2>{t.installTitle}</H2>
        <ol className="grid gap-6 md:grid-cols-3">
          {cutSteps(language).map(([title, text], index) => (
            <li key={title} className="space-y-2 border-t-2 border-[#d8b26a] pt-4">
              <p className="font-semibold text-white">
                {index + 1}. {title}
              </p>
              <p className="leading-relaxed text-gray-300">{text}</p>
            </li>
          ))}
        </ol>
        {release && (
          <div className="space-y-4 rounded-xl border border-white/10 bg-gray-900/60 p-6">
            {notes && (
              <div className="space-y-2">
                <p className="flex items-center gap-2 font-semibold text-white">
                  <RefreshCw className="h-4 w-4 text-[#d8b26a]" aria-hidden />
                  {t.whatsNew} {release.version}
                </p>
                <p className="whitespace-pre-line leading-relaxed text-gray-300">{notes}</p>
              </div>
            )}
            <p className="text-sm text-gray-400">{t.checksum}</p>
            <code className="block select-all break-all rounded-lg bg-black/40 px-3 py-2 font-mono text-xs text-gray-300">{release.sha256}</code>
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">{t.licencesTitle}</h2>
        <p className="max-w-4xl text-sm leading-relaxed text-gray-300">
          {CUT_LICENCE === "gpl" ? t.openSource : t.licenceSoon}
          {REPO_URL && CUT_LICENCE !== "codeLater" && (
            <>
              {" "}
              <a href={REPO_URL} className="font-semibold text-[#e7c88a] underline underline-offset-4 hover:text-white">
                {t.sourceCode}
              </a>
            </>
          )}
        </p>
        <p className="max-w-4xl text-sm leading-relaxed text-gray-400">{t.licences}</p>
      </section>
    </div>
  )
}
