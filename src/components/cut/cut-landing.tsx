"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"
import { Captions, Download, Heart, Languages, Mail, Music, Palette, RefreshCw, Rotate3d, Scissors, ShieldCheck, Smartphone, Sparkles, Type, Waves } from "lucide-react"
import { CutLockup } from "@/components/cut/cut-lockup"
import { CUT_FILMS } from "@/components/cut/cut-films"
import { CutDownload, CutSupportButton, cutSupportLabel } from "@/components/cut/cut-download"
import { REPO_URL, SUPPORT_URL } from "@/lib/cut-links"
import type { CutRelease } from "@/lib/cut"
import type { Language } from "@/lib/i18n-config"

const ICONS = [Scissors, Music, Captions, Type, Palette, Waves, Rotate3d, Smartphone, Languages, Sparkles] as const

const STILLS = [
  { film: "", src: "/assets/cut/still_edit_en.jpg", caption: { en: "The editor: picture on top, timeline below", de: "Der Editor: oben das Bild, unten die Zeitleiste", ru: "Редактор: сверху картинка, внизу таймлайн" } },
  { film: "look360", src: "/assets/cut/still_look360_en.jpg", caption: { en: "A 360° recording as a small planet", de: "Eine 360°-Aufnahme als kleiner Planet", ru: "Запись 360° как маленькая планета" } },
  { film: "assistant", src: "/assets/cut/still_assistant_en.jpg", caption: { en: "A wish in plain words, with undo", de: "Ein Wunsch in einfachen Worten, mit Rückgängig", ru: "Просьба обычными словами, с отменой" } },
  { film: "sound", src: "/assets/cut/still_sound_en.jpg", caption: { en: "Sound: volume, noise, music under speech", de: "Ton: Lautstärke, Rauschen, Musik unter der Sprache", ru: "Звук: громкость, шум, музыка под речью" } },
] as const

const T = {
  en: {
    badge: "Free · open source · Windows 10 / 11",
    subtitle: "A video editor for Windows: cutting, titles and subtitles, colour, sound, stabilisation, 360° footage and dubbing into other languages. It works on your own computer. No account, no watermark.",
    soon: "Coming soon",
    soonText: "The first public version is being prepared.",
    meta: (v: string, size: string, date: string) => `Version ${v} · ${size} · ${date}`,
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
    steps: [
      ["Download and unpack", "One zip file. Unpack it into a folder of your own, for example in Documents. No administrator rights."],
      ["Start LinArtVoice.exe", "Windows may say “Windows protected your PC”, because the program is new and not signed for Windows yet. Click “More info”, then “Run anyway”."],
      ["It updates itself, on your click", "Only what is new is loaded. The program checks the signature of LinArt Labs first, saves your project and keeps the old version until the new one has started."],
    ],
    supportTitle: "Support the project",
    supportText: "LinArt Cut is free, and you can use it without paying. If it is useful to you, tell others about it or report a fault. You can also support the work with a voluntary contribution, any amount. No function depends on it.",
    supportCta: "Support with PayPal",
    contactCta: "Report a fault",
    licencesTitle: "Licences",
    openSource: "LinArt Cut is open source: GPL-3.0 with additional terms. You may use, change and pass it on. Whoever passes on LinArt Cut or an own version keeps the source open, marks changes and leaves this line visible: “Based on LinArt Cut by LinArt Labs, Vladimir Linartas, linart.club”. Films you make with it are yours and need no such line.",
    sourceCode: "Source code",
    licences: "LinArt Cut contains open-source components, among them FFmpeg (GPL-3.0), PyTorch (BSD), faster-whisper, Demucs and Chatterbox (MIT), Kokoro (Apache-2.0), Piper, eSpeak NG and phonemizer (GPL-3.0). The full list is in the program under Help → About us. The French voice was made from the SIWIS recordings (University of Edinburgh, CC BY 4.0).",
    whatsNew: "What’s new in",
    checksum: "SHA-256 of the download, to compare before the first start",
  },
  de: {
    badge: "Kostenlos · quelloffen · Windows 10 / 11",
    subtitle: "Ein Videoeditor für Windows: Schnitt, Titel und Untertitel, Farbe, Ton, Stabilisierung, 360°-Aufnahmen und Vertonung in andere Sprachen. Er arbeitet auf Ihrem eigenen Computer. Ohne Konto, ohne Wasserzeichen.",
    soon: "In Kürze",
    soonText: "Die erste öffentliche Version wird vorbereitet.",
    meta: (v: string, size: string, date: string) => `Version ${v} · ${size} · ${date}`,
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
    steps: [
      ["Herunterladen und entpacken", "Eine Zip-Datei. Entpacken Sie sie in einen eigenen Ordner, zum Beispiel in Dokumente. Ohne Administratorrechte."],
      ["LinArtVoice.exe starten", "Windows meldet eventuell „Der Computer wurde durch Windows geschützt“, weil das Programm neu und für Windows noch nicht signiert ist. Klicken Sie auf „Weitere Informationen“, dann auf „Trotzdem ausführen“."],
      ["Aktualisiert sich auf Ihren Klick", "Geladen wird nur, was neu ist. Das Programm prüft zuerst die Signatur von LinArt Labs, speichert Ihr Projekt und behält die alte Version, bis die neue gestartet ist."],
    ],
    supportTitle: "Projekt unterstützen",
    supportText: "LinArt Cut ist kostenlos, und Sie können es nutzen, ohne zu bezahlen. Wenn es Ihnen nützt, erzählen Sie anderen davon oder melden Sie einen Fehler. Sie können die Arbeit auch mit einem freiwilligen Beitrag unterstützen, beliebiger Betrag. Keine Funktion hängt davon ab.",
    supportCta: "Mit PayPal unterstützen",
    contactCta: "Fehler melden",
    licencesTitle: "Lizenzen",
    openSource: "LinArt Cut ist quelloffen: GPL-3.0 mit zusätzlichen Bedingungen. Sie dürfen es nutzen, ändern und weitergeben. Wer LinArt Cut oder eine eigene Version weitergibt, legt den Quellcode offen, kennzeichnet Änderungen und lässt diese Zeile sichtbar: „Based on LinArt Cut by LinArt Labs, Vladimir Linartas, linart.club“. Ihre Filme gehören Ihnen und brauchen diese Zeile nicht.",
    sourceCode: "Quellcode",
    licences: "LinArt Cut enthält Open-Source-Komponenten, darunter FFmpeg (GPL-3.0), PyTorch (BSD), faster-whisper, Demucs und Chatterbox (MIT), Kokoro (Apache-2.0), Piper, eSpeak NG und phonemizer (GPL-3.0). Die ganze Liste steht im Programm unter Hilfe → Über uns. Die französische Stimme entstand aus den SIWIS-Aufnahmen (University of Edinburgh, CC BY 4.0).",
    whatsNew: "Neu in",
    checksum: "SHA-256 des Downloads, zum Vergleichen vor dem ersten Start",
  },
  ru: {
    badge: "Бесплатно · открытый код · Windows 10 / 11",
    subtitle: "Видеоредактор для Windows: монтаж, титры и субтитры, цвет, звук, стабилизация, съёмка 360° и переозвучка на другие языки. Работает на вашем компьютере. Без регистрации и водяных знаков.",
    soon: "Скоро",
    soonText: "Первая публичная версия готовится.",
    meta: (v: string, size: string, date: string) => `Версия ${v} · ${size} · ${date}`,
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
    steps: [
      ["Скачайте и распакуйте", "Один zip-файл. Распакуйте его в свою папку, например в «Документы». Права администратора не нужны."],
      ["Запустите LinArtVoice.exe", "Windows может написать «Система Windows защитила ваш компьютер»: программа новая и ещё не подписана для Windows. Нажмите «Подробнее», затем «Выполнить в любом случае»."],
      ["Обновляется по вашей кнопке", "Загружается только новое. Программа сначала проверяет подпись LinArt Labs, сохраняет ваш проект и держит старую версию, пока не запустится новая."],
    ],
    supportTitle: "Поддержать проект",
    supportText: "LinArt Cut бесплатный, и пользоваться им можно без оплаты. Если он вам пригодился, расскажите о нём другим или сообщите об ошибке. Можно поддержать работу и деньгами, по желанию, любая сумма. Ни одна функция от этого не зависит.",
    supportCta: "Поддержать через PayPal",
    contactCta: "Сообщить об ошибке",
    licencesTitle: "Лицензии",
    openSource: "Код LinArt Cut открыт: GPL-3.0 с дополнительными условиями. Программу можно использовать, менять и передавать. Кто передаёт LinArt Cut или свою версию, открывает исходный код, отмечает изменения и оставляет на виду строку «Based on LinArt Cut by LinArt Labs, Vladimir Linartas, linart.club». Ваши фильмы принадлежат вам, в них эта строка не нужна.",
    sourceCode: "Исходный код",
    licences: "В LinArt Cut есть открытые компоненты, среди них FFmpeg (GPL-3.0), PyTorch (BSD), faster-whisper, Demucs и Chatterbox (MIT), Kokoro (Apache-2.0), Piper, eSpeak NG и phonemizer (GPL-3.0). Полный список в программе: Справка → О нас. Французский голос создан на записях SIWIS (University of Edinburgh, CC BY 4.0).",
    whatsNew: "Что нового в",
    checksum: "SHA-256 файла, чтобы сверить перед первым запуском",
  },
} as const

const LOCALES: Record<Language, string> = { en: "en-GB", de: "de-DE", ru: "ru-RU" }

const formatSize = (bytes: number, language: Language) => {
  const gb = bytes / 1e9
  const unit = language === "ru" ? ["ГБ", "МБ"] : ["GB", "MB"]
  return gb >= 1 ? `${new Intl.NumberFormat(LOCALES[language], { maximumFractionDigits: 1 }).format(gb)} ${unit[0]}` : `${Math.round(bytes / 1e6)} ${unit[1]}`
}
const formatDate = (iso: string, language: Language) => {
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat(LOCALES[language], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date)
}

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

function DownloadButton({ release, language }: { release: CutRelease | null; language: Language }) {
  const t = T[language] ?? T.en
  if (release) return <CutDownload release={release} language={language} meta={t.meta(release.version, formatSize(release.size, language), formatDate(release.published, language))} steps={t.steps} />
  return (
    <div className="flex flex-col items-center gap-3" data-testid="cut-soon">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <span className="inline-flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-7 py-4 text-lg font-semibold text-gray-300">
          <Download className="h-5 w-5" aria-hidden />
          {t.soon}
        </span>
        <CutSupportButton label={cutSupportLabel(language)} />
      </div>
      <span className="text-sm text-gray-400">{t.soonText}</span>
    </div>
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
  // a topic with a film needs no still picture of the same thing
  const stills = STILLS.slice(1).filter((still) => !films.includes(still.film))

  return (
    <div className="mx-auto max-w-6xl space-y-24 px-4">
      <header className="space-y-8 text-center">
        <h1 className="mx-auto max-w-xl">
          <span className="sr-only">LinArt Cut</span>
          <CutLockup className="h-auto w-full" />
        </h1>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#d8b26a]/40 bg-[#d8b26a]/10 px-4 py-1.5 text-sm font-medium text-[#e7c88a]">{t.badge}</span>
        <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-300 md:text-xl">{t.subtitle}</p>
        <DownloadButton release={release} language={language} />
      </header>

      <div className={frame}>
        <Image src={STILLS[0].src} alt={STILLS[0].caption[language]} width={1920} height={1080} sizes="(min-width: 1152px) 1120px, 100vw" className="h-auto w-full" priority />
      </div>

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

      {stills.length > 0 && <section className={stills.length === 1 ? "mx-auto max-w-3xl" : stills.length === 2 ? "grid gap-6 md:grid-cols-2" : "grid gap-6 md:grid-cols-3"}>
        {stills.map((still) => (
          <figure key={still.src} className="space-y-3">
            <div className={frame}>
              <Image src={still.src} alt={still.caption[language]} width={1920} height={1080} sizes="(min-width: 768px) 33vw, 100vw" className="h-auto w-full" />
            </div>
            <figcaption className="text-sm text-gray-400">{still.caption[language]}</figcaption>
          </figure>
        ))}
      </section>}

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
          {t.steps.map(([title, text], index) => (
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

      <section className="space-y-5 rounded-xl border border-white/10 bg-gray-900/60 p-8 md:p-10">
        <div className="flex items-center gap-3">
          <Heart className="h-7 w-7 shrink-0 text-[#d8b26a]" aria-hidden />
          <H2>{t.supportTitle}</H2>
        </div>
        <p className="max-w-3xl text-lg leading-relaxed text-gray-300">{t.supportText}</p>
        <div className="flex flex-wrap items-center gap-4">
          <a href={SUPPORT_URL} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className="inline-flex items-center gap-2 rounded-xl bg-[#d8b26a] px-6 py-3 font-semibold text-[#1a1409] transition hover:bg-[#e7c88a]">
            {t.supportCta}
          </a>
          <a href="mailto:vladimir@linart.club?subject=LinArt%20Cut" className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3 font-semibold text-gray-100 transition hover:bg-white/10">
            <Mail className="h-5 w-5" aria-hidden />
            {t.contactCta}
          </a>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-white">{t.licencesTitle}</h2>
        <p className="max-w-4xl text-sm leading-relaxed text-gray-300">
          {t.openSource}
          {REPO_URL && (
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
