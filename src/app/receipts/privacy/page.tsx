import type { Metadata } from "next"

// Privacy policy of the Android app LinArt Receipts (club.linart.receipts). Google Play links to this URL — keep it alive.
// Source text: LinArt-Receipts-Android/docs/play/PRIVACY.md
export const metadata: Metadata = {
  title: "LinArt Receipts — Privacy Policy",
  description: "LinArt Receipts for Android collects no data: receipts are recognised and stored on your phone only.",
  alternates: { canonical: "/receipts/privacy" },
}

const SECTIONS = [
  {
    lang: "en",
    label: "English",
    title: "LinArt Receipts for Android — Privacy Policy",
    updated: "Last updated: 25 December 2026",
    intro:
      "LinArt Receipts (“LinArt Belege”, “LinArt Чеки”) is developed by Vladimir Linartas, LinArt Labs, Lange Gasse 35, 91174 Spalt, Germany.",
    leadTitle: "We collect nothing.",
    lead: "The app has no accounts, no analytics, no advertising and no tracking. It does not have the Android internet permission, so it cannot send your data anywhere.",
    items: [
      ["What stays on your phone", "the photos and PDFs you add, the text recognised from them, and what you edit (store, date, items, notes, budgets)."],
      ["Recognition", "runs on the phone with the Google ML Kit library built into the app. Its usage reporting to Google has been removed."],
      ["Camera and files", "the camera is used only while the scan screen is open, to photograph a receipt; from your gallery and files the app sees only what you choose. Pictures stay in the app."],
      ["Voice questions", "optional. When you tap the microphone, Android’s on-device speech recognition turns your question into text on the phone; the app does not store or send the recording. Without the microphone permission you can type the question."],
      ["Sharing", "data leaves the app only when you share, export or print it yourself."],
      ["Deletion", "delete a receipt in the app, or uninstall the app to remove everything. Android backup is switched off for this app."],
    ],
    contact: "Questions:",
  },
  {
    lang: "de",
    label: "Deutsch",
    title: "LinArt Belege für Android — Datenschutzerklärung",
    updated: "Stand: 25. Dezember 2026",
    intro: "LinArt Belege wird entwickelt von Vladimir Linartas, LinArt Labs, Lange Gasse 35, 91174 Spalt, Deutschland.",
    leadTitle: "Wir erheben keine Daten.",
    lead: "Die App hat keine Konten, keine Analyse, keine Werbung und kein Tracking. Sie besitzt keine Android-Internetberechtigung und kann Ihre Daten daher nirgendwohin senden.",
    items: [
      ["Was auf Ihrem Telefon bleibt", "die hinzugefügten Fotos und PDFs, der daraus erkannte Text und Ihre Eingaben (Geschäft, Datum, Positionen, Notizen, Budgets)."],
      ["Texterkennung", "läuft auf dem Telefon mit der eingebauten Bibliothek Google ML Kit. Deren Nutzungsberichte an Google wurden entfernt."],
      ["Kamera und Dateien", "die Kamera wird nur bei geöffnetem Scan-Bildschirm benutzt, um einen Beleg zu fotografieren; aus Galerie und Dateien sieht die App nur, was Sie auswählen. Die Bilder bleiben in der App."],
      ["Sprachfragen", "freiwillig. Wenn Sie auf das Mikrofon tippen, wandelt die Spracherkennung von Android Ihre Frage direkt auf dem Gerät in Text um; die App speichert und sendet keine Aufnahme. Ohne Mikrofonberechtigung können Sie die Frage tippen."],
      ["Weitergabe", "Daten verlassen die App nur, wenn Sie sie selbst teilen, exportieren oder drucken."],
      ["Löschen", "Löschen Sie einen Beleg in der App oder deinstallieren Sie die App, um alles zu entfernen. Die Android-Sicherung ist für diese App ausgeschaltet."],
    ],
    contact: "Fragen:",
  },
  {
    lang: "ru",
    label: "Русский",
    title: "LinArt Чеки для Android — политика конфиденциальности",
    updated: "Обновлено: 25 декабря 2026 г.",
    intro: "Разработчик приложения LinArt Чеки — Vladimir Linartas, LinArt Labs, Lange Gasse 35, 91174 Spalt, Германия.",
    leadTitle: "Мы не собираем никаких данных.",
    lead: "В приложении нет учётных записей, аналитики, рекламы и отслеживания. У него нет разрешения Android на доступ в интернет, поэтому оно не может никуда отправить ваши данные.",
    items: [
      ["Что остаётся на телефоне", "добавленные фото и PDF, распознанный из них текст и ваши правки (магазин, дата, позиции, заметки, бюджеты)."],
      ["Распознавание", "выполняется на телефоне встроенной библиотекой Google ML Kit. Отправка статистики использования в Google удалена."],
      ["Камера и файлы", "камера работает, только пока открыт экран съёмки, чтобы сфотографировать чек; из галереи и файлов приложение видит только то, что вы выбрали. Снимки остаются в приложении."],
      ["Вопросы голосом", "по желанию. Когда вы нажимаете на микрофон, распознавание речи Android превращает вопрос в текст прямо на телефоне; приложение не сохраняет и не отправляет запись. Без разрешения на микрофон вопрос можно напечатать."],
      ["Передача", "данные покидают приложение, только когда вы сами делитесь ими, экспортируете или печатаете."],
      ["Удаление", "удалите чек в приложении или удалите само приложение, чтобы стереть всё. Резервное копирование Android для него выключено."],
    ],
    contact: "Вопросы:",
  },
] as const

export default function ReceiptsPrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-3xl px-5 py-10 sm:py-14">
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <a href="/" className="font-semibold text-white hover:underline">LinArt Labs</a>
          {SECTIONS.map((s) => (
            <a key={s.lang} href={`#${s.lang}`} className="text-sky-400 hover:underline">{s.label}</a>
          ))}
        </nav>
        {SECTIONS.map((s, i) => {
          const Title = i === 0 ? "h1" : "h2"
          return (
            <section key={s.lang} id={s.lang} lang={s.lang} className="mt-10 scroll-mt-6 border-t border-slate-800 pt-8 leading-relaxed">
              <Title className="text-2xl font-bold text-white sm:text-3xl">{s.title}</Title>
              <p className="mt-2 text-sm text-slate-400">{s.updated}</p>
              <p className="mt-5">{s.intro}</p>
              <p className="mt-4"><strong className="text-white">{s.leadTitle}</strong> {s.lead}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                {s.items.map(([name, text]) => (
                  <li key={name}><strong className="text-white">{name}:</strong> {text}</li>
                ))}
              </ul>
              <p className="mt-5">{s.contact} <a href="mailto:vladimir@linart.club" className="text-sky-400 hover:underline">vladimir@linart.club</a></p>
            </section>
          )
        })}
      </div>
    </main>
  )
}
