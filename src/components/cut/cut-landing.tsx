"use client"

import { Captions, Languages, Music, Palette, RefreshCw, Rotate3d, Scissors, ShieldCheck, Smartphone, Sparkles, Type, Waves } from "lucide-react"
import { CUT_FILMS } from "@/components/cut/cut-films"
import { cutSteps } from "@/components/cut/cut-download-button"
import { CutFilm } from "@/components/cut/cut-film"
import { CutStory, FilmLink } from "@/components/cut/cut-story"
import { EXPORT_WORDS } from "@/lib/cut-8k"
import { LICENCE } from "@/lib/cut-licence"
import { REPO_URL } from "@/lib/cut-links"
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
      ["Colour", "Brightness, contrast and looks for a clip, a camera LUT for everything from that camera at once."],
      ["Calmer picture and sound", "Takes out shake, by the camera’s motion data where the file has it, otherwise by the picture. Reduces noise and turns music down under speech."],
      ["360° footage", "Choose afterwards where the viewer looks, for recordings of supported 360° cameras."],
      ["Shorts", "Upright versions for phones."],
      ["Dubbing", "Translates speech and speaks it in another language, with the colour of your own voice if you want."],
      ["Assistant", "Carries out single wishes such as “make this clip warmer”; one undo takes it back. Free wording needs a language model in LM Studio. It does not make a whole film: a model or agent that you connect yourself can make a draft."],
    ],
    needsTitle: "What your computer needs",
    needs: [
      ["Windows 10 or 11, 64-bit", "16 GB of memory; 32 GB is better for dubbing. About 2 GB for the program."],
      ["Processor", "A processor with 4 cores that can handle video in batches instead of point by point. Intel Core processors from about 2013 and every AMD Ryzen can do that. The cheapest processors, some Celeron and Pentium models for example, may not."],
      ["Works without a strong graphics card", "Cutting, titles, colour, sound, stabilisation, 360° and saving films. Big files and AI effects are slower then."],
      ["Dubbing and subtitles", "Need models the program loads on your click, about 2.8 GB, once. Without a fast processor a dub takes much longer than the video itself."],
      ["Translation", "Needs the free program LM Studio with a language model, 6 to 19 GB depending on your computer. Without it you can type or paste the translation yourself."],
    ],
    needsSmall: "In the specifications of a processor this is called AVX2.",
    privacyTitle: "When the program goes online",
    privacyLead: "LinArt Cut itself does not send your videos, photos and voice recordings anywhere, whatever the settings. Editing and saving films work without the internet. These cases remain:",
    privacy: [
      ["Looking for a new version", "Once a day the program reads a small file from linart.club. It sends nothing about you or your projects; the server sees the address of your connection, as every website does. You can switch this off in the settings."],
      ["Models", "Are downloaded from Hugging Face and GitHub when you start the installation."],
      ["The online voice of Microsoft", "Only if you allow it: then the text to be spoken goes there. English, German, Spanish, French, Italian and Portuguese are spoken on your computer once the voices are installed; Russian, Ukrainian, Lithuanian, Polish, Turkish and Chinese have no voice of that kind yet. While “Dub without internet” is on (the default), nothing goes there without your permission; if you switch it off, the text goes there without a question."],
      ["A language model on another computer", "Translation and the assistant normally use LM Studio on your own computer. If you enter the address of another computer, the texts go there. If it is outside your network, the program asks first."],
      ["An AI agent you connect yourself", "Claude Desktop, for example, gets the texts and file names of the project and, when it asks for them, single frames of the video. They go over the internet. There is no such connection without your consent."],
      ["Windows itself", "The window of the program is drawn by WebView2, a part of Windows made by Microsoft. What WebView2 and Windows report to Microsoft about their own running, for example after a crash, follows your Windows settings; LinArt Cut cannot switch all of it off."],
    ],
    installTitle: "Install",
    licencesTitle: "Licences",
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
      ["Farbe", "Helligkeit, Kontrast und Looks für einen Clip, ein Kamera-LUT für alles von dieser Kamera auf einmal."],
      ["Ruhigeres Bild, ruhigerer Ton", "Nimmt Verwacklungen heraus, nach den Bewegungsdaten der Kamera, wenn die Datei sie enthält, sonst nach dem Bild. Mindert Rauschen und senkt Musik unter Sprache ab."],
      ["360°-Aufnahmen", "Wählen Sie nachträglich, wohin der Zuschauer blickt, bei Aufnahmen unterstützter 360°-Kameras."],
      ["Shorts", "Filme im Hochformat für das Handy."],
      ["Vertonung", "Übersetzt Sprache und spricht sie in einer anderen Sprache, auf Wunsch mit der Klangfarbe Ihrer eigenen Stimme."],
      ["Assistent", "Erfüllt einzelne Wünsche wie „mach diesen Clip wärmer“; einmal Rückgängig nimmt sie zurück. Freie Formulierungen brauchen ein Sprachmodell in LM Studio. Einen ganzen Film macht er nicht: Einen Entwurf kann ein Modell oder Agent machen, den Sie selbst verbinden."],
    ],
    needsTitle: "Was Ihr Computer braucht",
    needs: [
      ["Windows 10 oder 11, 64 Bit", "16 GB Arbeitsspeicher; für die Vertonung sind 32 GB besser. Etwa 2 GB für das Programm."],
      ["Prozessor", "Ein Prozessor mit 4 Kernen, der Video stapelweise verarbeitet statt Punkt für Punkt. Das können Intel-Core-Prozessoren etwa ab 2013 und alle AMD Ryzen. Den billigsten Prozessoren, zum Beispiel manchen Celeron und Pentium, kann das fehlen."],
      ["Läuft ohne starke Grafikkarte", "Schnitt, Titel, Farbe, Ton, Stabilisierung, 360° und das Speichern von Filmen. Große Dateien und KI-Effekte sind dann langsamer."],
      ["Vertonung und Untertitel", "Brauchen Modelle, die das Programm auf Ihren Klick lädt, etwa 2,8 GB, einmalig. Ohne schnellen Prozessor dauert eine Vertonung viel länger als das Video selbst."],
      ["Übersetzung", "Braucht das kostenlose Programm LM Studio mit einem Sprachmodell, je nach Computer 6 bis 19 GB. Ohne es können Sie die Übersetzung selbst eintippen oder einfügen."],
    ],
    needsSmall: "In den technischen Daten eines Prozessors heißt das AVX2.",
    privacyTitle: "Wann das Programm ins Internet geht",
    privacyLead: "LinArt Cut selbst sendet Ihre Videos, Fotos und Stimmaufnahmen nirgendwohin, bei keiner Einstellung. Schneiden und Speichern funktionieren ohne Internet. Diese Fälle bleiben:",
    privacy: [
      ["Suche nach einer neuen Version", "Einmal täglich liest das Programm eine kleine Datei von linart.club. Über Sie und Ihre Projekte sendet es nichts; die Adresse Ihres Anschlusses sieht der Server wie jede Website. In den Einstellungen lässt sich das ausschalten."],
      ["Modelle", "Werden von Hugging Face und GitHub geladen, wenn Sie die Installation starten."],
      ["Die Online-Stimme von Microsoft", "Nur wenn Sie es erlauben: Dann geht der Text, der gesprochen werden soll, dorthin. Englisch, Deutsch, Spanisch, Französisch, Italienisch und Portugiesisch werden auf Ihrem Computer gesprochen, sobald die Stimmen installiert sind; für Russisch, Ukrainisch, Litauisch, Polnisch, Türkisch und Chinesisch gibt es so eine Stimme noch nicht. Solange „Vertonung ohne Internet“ eingeschaltet ist (so ist es voreingestellt), geht ohne Ihre Erlaubnis nichts dorthin; schalten Sie es aus, geht der Text ohne Nachfrage dorthin."],
      ["Ein Sprachmodell auf einem anderen Computer", "Übersetzung und Assistent nutzen normalerweise LM Studio auf Ihrem eigenen Computer. Tragen Sie die Adresse eines anderen Computers ein, gehen die Texte dorthin. Liegt er außerhalb Ihres Netzwerks, fragt das Programm vorher."],
      ["Ein KI-Agent, den Sie selbst verbinden", "Claude Desktop zum Beispiel bekommt die Texte und Dateinamen des Projekts und auf seine Anfrage auch einzelne Bilder des Videos. Sie gehen über das Internet. Ohne Ihre Zustimmung gibt es keine solche Verbindung."],
      ["Windows selbst", "Das Fenster des Programms zeichnet WebView2, ein Teil von Windows von Microsoft. Was WebView2 und Windows über ihren eigenen Betrieb an Microsoft melden, zum Beispiel nach einem Absturz, richtet sich nach Ihren Windows-Einstellungen; ganz abschalten kann LinArt Cut es nicht."],
    ],
    installTitle: "Installieren",
    licencesTitle: "Lizenzen",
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
      ["Цвет", "Яркость, контраст и готовые стили для клипа, LUT сразу для всей камеры."],
      ["Спокойная картинка и звук", "Убирает тряску по данным движения камеры, если они есть в файле, иначе по самой картинке. Снижает шум и приглушает музыку под речью."],
      ["Съёмка 360°", "Куда смотрит зритель, выбираете после съёмки, для записей поддерживаемых камер 360°."],
      ["Shorts", "Вертикальные ролики для телефона."],
      ["Переозвучка", "Переводит речь и произносит её на другом языке, при желании тембром вашего голоса."],
      ["Ассистент", "Выполняет отдельные просьбы, например «сделай этот клип теплее»; одна отмена всё вернёт. Для свободных фраз нужна языковая модель в LM Studio. Целый фильм он не соберёт: черновик может сделать модель или агент, которых вы подключите сами."],
    ],
    needsTitle: "Что нужно компьютеру",
    needs: [
      ["Windows 10 или 11, 64 бит", "16 ГБ памяти; для переозвучки лучше 32 ГБ. Около 2 ГБ для программы."],
      ["Процессор", "Процессор с 4 ядрами, который умеет обрабатывать видео пачками, а не по одной точке. Это умеют Intel Core примерно с 2013 года и все AMD Ryzen. У самых дешёвых процессоров, например некоторых Celeron и Pentium, этого может не быть."],
      ["Работает без мощной видеокарты", "Монтаж, титры, цвет, звук, стабилизация, 360° и сохранение фильмов. Большие файлы и эффекты ИИ тогда медленнее."],
      ["Переозвучка и субтитры", "Нужны модели, программа скачает их по вашей кнопке, около 2,8 ГБ, один раз. Без быстрого процессора переозвучка идёт намного дольше самого видео."],
      ["Перевод", "Нужна бесплатная программа LM Studio с языковой моделью, от 6 до 19 ГБ в зависимости от компьютера. Без неё перевод можно вписать или вставить самому."],
    ],
    needsSmall: "В характеристиках процессора это называется AVX2.",
    privacyTitle: "Когда программа выходит в интернет",
    privacyLead: "LinArt Cut сам никуда не отправляет ваши видео, фото и записи голоса, при любых настройках. Монтаж и сохранение фильмов работают без интернета. Остаются такие случаи:",
    privacy: [
      ["Проверка новой версии", "Раз в день программа читает маленький файл с linart.club. О вас и ваших проектах она ничего не передаёт; адрес вашего подключения сервер видит, как любой сайт. Проверку можно выключить в настройках."],
      ["Модели", "Скачиваются с Hugging Face и GitHub, когда вы запускаете установку."],
      ["Онлайн-голос Microsoft", "Только если вы его разрешите: тогда туда уходит текст, который нужно произнести. Английский, немецкий, испанский, французский, итальянский и португальский озвучиваются на вашем компьютере, когда голоса установлены; для русского, украинского, литовского, польского, турецкого и китайского такого голоса пока нет. Пока включена «Переозвучка без интернета» (так по умолчанию), без вашего разрешения туда ничего не уходит; если её выключить, текст уходит без отдельного вопроса."],
      ["Языковая модель на другом компьютере", "Перевод и ассистент обычно работают через LM Studio на вашем компьютере. Если вы впишете адрес другого компьютера, тексты пойдут туда. Если он вне вашей сети, программа сначала спросит."],
      ["ИИ-агент, которого вы подключили сами", "Например, Claude Desktop получает тексты и названия файлов проекта, а по его запросу и отдельные кадры видео. Они уходят через интернет. Без вашего согласия такого подключения нет."],
      ["Сама Windows", "Окно программы рисует WebView2, часть Windows от Microsoft. Что WebView2 и Windows сообщают Microsoft о своей работе, например после сбоя, зависит от настроек Windows; полностью отключить это LinArt Cut не может."],
    ],
    installTitle: "Установка",
    licencesTitle: "Лицензии",
    sourceCode: "Исходный код",
    licences: "В LinArt Cut есть открытые компоненты, среди них FFmpeg (GPL-3.0), PyTorch (BSD), faster-whisper, Demucs и Chatterbox (MIT), Kokoro (Apache-2.0), Piper, eSpeak NG и phonemizer (GPL-3.0). Полный список в программе: Справка → О нас. Французский голос создан на записях SIWIS (University of Edinburgh, CC BY 4.0).",
    whatsNew: "Что нового в",
    checksum: "SHA-256 файла, чтобы сверить перед первым запуском",
  },
} as const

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
  const big = EXPORT_WORDS[language] ?? EXPORT_WORDS.en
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
                <FilmLink id={film.id} language={language} />
              </div>
              <div className={frame}>
                <CutFilm src={`/assets/cut/${film.id}_en.mp4`} poster={`/assets/cut/${film.id}_en.jpg`} label={film.title[language]} sound={film.sound} />
              </div>
            </div>
          ))}
          {shown.length > 3 && (
            <div className="grid gap-x-6 gap-y-10 md:grid-cols-2">
              {shown.slice(3).map((film) => (
                <div key={film.id} className="space-y-3">
                  <div className={frame}>
                    <CutFilm src={`/assets/cut/${film.id}_en.mp4`} poster={`/assets/cut/${film.id}_en.jpg`} label={film.title[language]} sound={film.sound} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{film.title[language]}</h3>
                  <p className="leading-relaxed text-gray-300">{film.text[language]}</p>
                  <FilmLink id={film.id} language={language} />
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      <section className="space-y-8">
        <H2>{t.featuresTitle}</H2>
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {big.feature && (
            <p className="flex flex-wrap items-baseline gap-x-5 gap-y-1 rounded-xl border border-[#d8b26a]/40 bg-[#d8b26a]/[0.07] px-6 py-5 sm:col-span-full">
              <span className="text-4xl font-bold tracking-tight text-[#e7c88a]">{big.feature[0]}</span>
              <span className="text-lg text-gray-100">{big.feature[1]}</span>
            </p>
          )}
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

      <section id="needs" className="scroll-mt-28 space-y-4">
        <H2>{t.needsTitle}</H2>
        <Pairs rows={big.needs ? [...t.needs, big.needs] : t.needs} />
        <p className="text-xs text-gray-400">{t.needsSmall}</p>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-8 w-8 shrink-0 text-[#d8b26a]" aria-hidden />
          <H2>{t.privacyTitle}</H2>
        </div>
        <p className="max-w-3xl text-pretty leading-relaxed text-gray-300">{t.privacyLead}</p>
        <Pairs rows={t.privacy} />
      </section>

      {release && (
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
        </section>
      )}

      {release && (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">{t.licencesTitle}</h2>
          <p className="max-w-4xl text-sm leading-relaxed text-gray-300">
            {(LICENCE.words[language] ?? LICENCE.words.en).licence}
            {REPO_URL && LICENCE.showsSource && (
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
      )}
    </div>
  )
}
