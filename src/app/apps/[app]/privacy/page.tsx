import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

// Privacy policies of the LinArt Labs Android apps. Google Play links to these URLs — keep them alive:
// /apps/iot/privacy, /apps/lsc-led-doc/privacy, /apps/qr3d/privacy, /apps/proav/privacy, /apps/operator/privacy, /apps/linet/privacy
type Section = { lead: string; items: [string, string][]; deletion: string }
type Policy = { name: string; pkg: string; en: Section; de: Section }

const MLKIT_EN = "Codes and text are recognised on the phone with the Google ML Kit library; pictures are not sent anywhere. The library itself reports technical usage data to Google (device model, app version, an installation ID, speed and error codes)."
const MLKIT_DE = "Codes und Text werden auf dem Telefon mit der Bibliothek Google ML Kit erkannt; Bilder werden dabei nicht verschickt. Die Bibliothek selbst meldet technische Nutzungsdaten an Google (Gerätemodell, App-Version, eine Installations-ID, Geschwindigkeit und Fehlercodes)."

const APPS: Record<string, Policy> = {
  iot: {
    name: "LinArt Smart Home IoT",
    pkg: "club.linart.app",
    en: {
      lead: "The app shows and controls the LinArt devices in your account. Everything it needs for that goes to our server host.crm-iot.com in the EU, or to a server you choose yourself, over encrypted connections. No advertising, no tracking, no sale of data.",
      items: [
        ["Account", "e-mail address, account ID, and the phone model and an Android device ID of each signed-in phone, so that you can see and end your sessions. Your password is sent only to sign in and is not stored on the phone."],
        ["Optional contact details", "a phone number or other address, only if you enter it for alerts or share it with your household."],
        ["Home data", "readings, states and commands of your devices, names of rooms and devices, rules, door codes and rental bookings you enter. This is what the app is for."],
        ["Camera video", "video and sound of your own LinArt cameras come to the phone encrypted; the app does not record them. Recordings are made only if you switch them on for a camera."],
        ["Phone camera", "used only while a scan screen is open, to read the QR code or the screen of a device. " + MLKIT_EN],
        ["Microphone", "used only when you press Talk or Call for a camera, or record a message for a device. A recorded message is sent to your server and your device; you can delete it there."],
        ["Bluetooth", "used only to set up and control LinArt devices nearby. On Android 11 and older the system asks for the location permission for this; the app does not determine your location."],
      ],
      deletion: "In the app: Settings → Account → Delete account. Or write to vladimir@linart.club from the address of your account. We delete the account with its personal data within 30 days. Device readings are otherwise kept for up to 13 months.",
    },
    de: {
      lead: "Die App zeigt und steuert die LinArt-Geräte in Ihrem Konto. Alles, was sie dafür braucht, geht verschlüsselt an unseren Server host.crm-iot.com in der EU oder an einen Server, den Sie selbst wählen. Keine Werbung, kein Tracking, kein Verkauf von Daten.",
      items: [
        ["Konto", "E-Mail-Adresse, Konto-ID sowie Telefonmodell und Android-Geräte-ID jedes angemeldeten Telefons, damit Sie Ihre Sitzungen sehen und beenden können. Das Passwort wird nur zur Anmeldung gesendet und nicht auf dem Telefon gespeichert."],
        ["Freiwillige Kontaktdaten", "eine Telefonnummer oder andere Adresse, nur wenn Sie sie für Benachrichtigungen eintragen oder mit Ihrem Haushalt teilen."],
        ["Daten aus dem Zuhause", "Messwerte, Zustände und Befehle Ihrer Geräte, Namen von Räumen und Geräten, Regeln, Türcodes und Mietbuchungen, die Sie eintragen. Dafür ist die App da."],
        ["Kamerabilder", "Bild und Ton Ihrer eigenen LinArt-Kameras kommen verschlüsselt auf das Telefon; die App zeichnet sie nicht auf. Aufnahmen entstehen nur, wenn Sie sie für eine Kamera einschalten."],
        ["Kamera des Telefons", "nur bei geöffnetem Scan-Bildschirm, um den QR-Code oder den Bildschirm eines Geräts zu lesen. " + MLKIT_DE],
        ["Mikrofon", "nur wenn Sie bei einer Kamera auf Sprechen oder Anrufen tippen oder eine Nachricht für ein Gerät aufnehmen. Eine aufgenommene Nachricht geht an Ihren Server und Ihr Gerät; dort können Sie sie löschen."],
        ["Bluetooth", "nur zum Einrichten und Steuern von LinArt-Geräten in der Nähe. Bis Android 11 verlangt das System dafür die Standortberechtigung; die App bestimmt Ihren Standort nicht."],
      ],
      deletion: "In der App: Einstellungen → Konto → Konto löschen. Oder schreiben Sie von der Adresse Ihres Kontos an vladimir@linart.club. Wir löschen das Konto mit den personenbezogenen Daten innerhalb von 30 Tagen. Messwerte der Geräte bleiben sonst bis zu 13 Monate gespeichert.",
    },
  },
  "lsc-led-doc": {
    name: "LSC LED Doc",
    pkg: "club.linart.lscled",
    en: {
      lead: "The app is used by service teams to write reports about LED displays. It works with the hub of your company: the server address you see on the sign-in screen (by default lsc-led.de). Your data goes only there, over encrypted connections. The company that runs the hub is responsible for the data on it; for lsc-led.de see https://lsc-led.de/privacy. No advertising, no tracking.",
      items: [
        ["Account", "user name, display name, e-mail address if stored, and role, as set up by your company. The session is stored encrypted on the phone."],
        ["Reports", "project, site, contacts, working hours, serial numbers, notes, photos and signatures you enter. Drafts stay on the phone until you send them. Location data is removed from photos before upload."],
        ["Tasks and chat", "messages, tasks and attachments between members of your team."],
        ["App and phone version", "sent with requests, for support."],
        ["Camera", "used only when you take a photo or scan a code or label. Codes and text are recognised on the phone; usage reporting of the Google ML Kit library is switched off."],
        ["Fingerprint or face", "checked by Android; the app only learns whether the check succeeded."],
      ],
      deletion: "In the app: Profile → Delete my account. You are signed out at once and the account is removed after 7 days; signing in again during that time cancels the request. Reports remain with the company as business records. You can also ask the operator of your hub, or write to vladimir@linart.club and we will forward your request.",
    },
    de: {
      lead: "Mit der App schreiben Serviceteams Berichte über LED-Displays. Sie arbeitet mit dem Hub Ihres Unternehmens: der Serveradresse auf dem Anmeldebildschirm (Standard: lsc-led.de). Ihre Daten gehen verschlüsselt nur dorthin. Für die Daten auf dem Hub ist das Unternehmen verantwortlich, das ihn betreibt; für lsc-led.de siehe https://lsc-led.de/datenschutz. Keine Werbung, kein Tracking.",
      items: [
        ["Konto", "Benutzername, Anzeigename, gegebenenfalls E-Mail-Adresse und Rolle, wie von Ihrem Unternehmen eingerichtet. Die Sitzung wird verschlüsselt auf dem Telefon gespeichert."],
        ["Berichte", "Projekt, Standort, Ansprechpartner, Arbeitszeiten, Seriennummern, Notizen, Fotos und Unterschriften, die Sie eingeben. Entwürfe bleiben auf dem Telefon, bis Sie sie senden. Standortdaten werden vor dem Hochladen aus Fotos entfernt."],
        ["Aufgaben und Chat", "Nachrichten, Aufgaben und Anhänge innerhalb Ihres Teams."],
        ["App- und Telefonversion", "wird mit Anfragen gesendet, für den Support."],
        ["Kamera", "nur wenn Sie ein Foto machen oder einen Code oder ein Etikett scannen. Codes und Text werden auf dem Telefon erkannt; die Nutzungsberichte der Bibliothek Google ML Kit sind ausgeschaltet."],
        ["Fingerabdruck oder Gesicht", "prüft Android; die App erfährt nur, ob die Prüfung erfolgreich war."],
      ],
      deletion: "In der App: Profil → Mein Konto löschen. Sie werden sofort abgemeldet, das Konto wird nach 7 Tagen entfernt; eine erneute Anmeldung in dieser Zeit bricht den Vorgang ab. Berichte bleiben als Geschäftsunterlagen beim Unternehmen. Sie können sich auch an den Betreiber Ihres Hubs wenden oder an vladimir@linart.club schreiben, wir leiten Ihre Anfrage weiter.",
    },
  },
  qr3d: {
    name: "QR 3D – Business Cards & NFC",
    pkg: "club.linart.qr3d",
    en: {
      lead: "The app has no account and no server of its own. Your cards stay on your phone. No advertising, no tracking.",
      items: [
        ["Cards and scanned contacts", "names, contact details, logos and Wi-Fi details you enter or scan are stored only in the app on your phone. They leave it only when you share, export, print or write them to an NFC tag."],
        ["Camera", "used only while the scanner is open. " + MLKIT_EN],
        ["NFC", "used only while you read or write a tag."],
        ["Purchase", "the optional one-time purchase is handled by Google Play. We do not receive your payment details; the app only learns whether the purchase is valid."],
      ],
      deletion: "Delete a card or contact in the app, or uninstall the app to remove everything. We hold no data about you.",
    },
    de: {
      lead: "Die App hat kein Konto und keinen eigenen Server. Ihre Karten bleiben auf Ihrem Telefon. Keine Werbung, kein Tracking.",
      items: [
        ["Karten und gescannte Kontakte", "Namen, Kontaktdaten, Logos und WLAN-Daten, die Sie eingeben oder scannen, liegen nur in der App auf Ihrem Telefon. Sie verlassen es nur, wenn Sie sie teilen, exportieren, drucken oder auf ein NFC-Tag schreiben."],
        ["Kamera", "nur bei geöffnetem Scanner. " + MLKIT_DE],
        ["NFC", "nur während Sie ein Tag lesen oder beschreiben."],
        ["Kauf", "den freiwilligen Einmalkauf wickelt Google Play ab. Wir erhalten keine Zahlungsdaten; die App erfährt nur, ob der Kauf gültig ist."],
      ],
      deletion: "Löschen Sie eine Karte oder einen Kontakt in der App oder deinstallieren Sie die App, um alles zu entfernen. Wir haben keine Daten über Sie.",
    },
  },
  proav: {
    name: "ProAV Control by LinArt",
    pkg: "club.linart.proav",
    en: {
      lead: "The app has no account and no cloud. It talks directly to the LED controllers, measuring bridges and media servers in your local network. No advertising, no tracking.",
      items: [
        ["Settings and measurements", "controllers, scenarios, schedules, service log, projects, photos and signatures are stored on your phone or on the bridge in your own network. They leave it only when you share or export them."],
        ["Local network", "used to find and control your equipment. Commands go only to the addresses you connect to."],
        ["Camera", "used only for QR codes of cabinets, Color Match and the photo of the calculator. " + MLKIT_EN],
      ],
      deletion: "Delete entries in the app, or uninstall the app to remove everything stored on the phone. We hold no data about you.",
    },
    de: {
      lead: "Die App hat kein Konto und keine Cloud. Sie spricht direkt mit den LED-Controllern, Mess-Bridges und Medienservern in Ihrem lokalen Netzwerk. Keine Werbung, kein Tracking.",
      items: [
        ["Einstellungen und Messungen", "Controller, Szenarien, Zeitpläne, Serviceprotokoll, Projekte, Fotos und Unterschriften liegen auf Ihrem Telefon oder auf der Bridge in Ihrem eigenen Netzwerk. Sie verlassen es nur, wenn Sie sie teilen oder exportieren."],
        ["Lokales Netzwerk", "dient dazu, Ihre Geräte zu finden und zu steuern. Befehle gehen nur an die Adressen, mit denen Sie sich verbinden."],
        ["Kamera", "nur für QR-Codes der Cabinets, Color Match und das Foto für den Rechner. " + MLKIT_DE],
      ],
      deletion: "Löschen Sie Einträge in der App oder deinstallieren Sie die App, um alles auf dem Telefon zu entfernen. Wir haben keine Daten über Sie.",
    },
  },
  operator: {
    name: "LinArt Ai Operator",
    pkg: "club.linart.consultant",
    en: {
      lead: "Support staff use the app to answer chats from visitors of their company’s website. It works with our server ai.crm-iot.com in the EU over encrypted connections. No advertising, no tracking.",
      items: [
        ["Account", "your LINART ID (account ID, name, e-mail address), your availability and working hours."],
        ["Chats", "messages between visitors and operators, notes and quick replies. The company whose website you serve is responsible for this content; we process it on its behalf."],
        ["Microphone", "optional, for dictating a reply. The speech recognition of your phone turns it into text; the app does not store the recording."],
        ["Shift", "while a shift you started is running, the app checks the queue for waiting visitors. It stops at the time you chose or when you end it."],
      ],
      deletion: "In the app: Settings → Delete account. Or write to vladimir@linart.club from the address of your account. We delete the operator account within 30 days; chats remain with the company as its business records.",
    },
    de: {
      lead: "Mit der App beantworten Supportteams Chats von Besuchern der Website ihres Unternehmens. Sie arbeitet verschlüsselt mit unserem Server ai.crm-iot.com in der EU. Keine Werbung, kein Tracking.",
      items: [
        ["Konto", "Ihre LINART ID (Konto-ID, Name, E-Mail-Adresse), Ihre Verfügbarkeit und Arbeitszeiten."],
        ["Chats", "Nachrichten zwischen Besuchern und Operatoren, Notizen und Schnellantworten. Für diese Inhalte ist das Unternehmen verantwortlich, dessen Website Sie betreuen; wir verarbeiten sie in dessen Auftrag."],
        ["Mikrofon", "freiwillig, um eine Antwort zu diktieren. Die Spracherkennung Ihres Telefons wandelt sie in Text um; die App speichert keine Aufnahme."],
        ["Schicht", "während einer von Ihnen gestarteten Schicht prüft die App, ob Besucher warten. Sie endet zur gewählten Zeit oder wenn Sie sie beenden."],
      ],
      deletion: "In der App: Einstellungen → Konto löschen. Oder schreiben Sie von der Adresse Ihres Kontos an vladimir@linart.club. Wir löschen das Operator-Konto innerhalb von 30 Tagen; Chats bleiben als Geschäftsunterlagen beim Unternehmen.",
    },
  },
  linet: {
    name: "Linet: Gefahr-Mesh",
    pkg: "club.linart.linet",
    en: {
      lead: "The app warns drivers about road hazards and lets them report hazards, over the internet and over a LoRa radio (a Linet device). It works with our own servers in the EU (api.crm-iot.com, tiles.crm-iot.com, id.crm-iot.com) over encrypted connections. You can use it without an account. No advertising, no tracking, no sale of data. The app is not meant for children under 16.",
      items: [
        ["Map and hazards", "to show the map and the hazards around you, the app requests map tiles and the hazards of an area of about 130 × 120 km whose centre is rounded to 0.1°, without your account. Like any web server, ours sees your IP address; access logs are deleted after at most 90 days."],
        ["Drive mode", "when you tap “Start drive” or start navigation, the app uses your location and the Bluetooth connection to your Linet device until you end the drive, also while the screen is off or another app is open. Your position is compared with hazards on your phone. The phone does not record your route. The drive ends when you tap “End drive” or after 60 minutes without driving."],
        ["Routes and search", "with the offline data of your region, routes are calculated on your phone. Without it, the app sends start, destination, profile and vehicle limits to our server, without your account. An online search sends the search text with your position rounded to about 1 km. The last 20 destinations are kept on your phone only, until you delete them."],
        ["Reports and votes", "a hazard report contains its type, time and place. It is passed on to other drivers by our server and, through your Linet device, by radio to devices nearby. If you are signed in, the report counts towards your rank and reputation."],
        ["Places, reviews and photos", "what you publish in Travel is visible to other users with your nickname. Location and camera data are removed from photos. Faces are searched for on your phone and blurred before upload; detection can miss faces, so you check each photo."],
        ["Account (optional)", "if you sign in with a LINART ID, we store your account ID and nickname with your reports and reviews. Your e-mail address is held by the LINART ID service."],
        ["Linet device", "number, name and public key of your device are linked to your account while you are signed in and the device is connected. A device records a track only if you start the recording; the track reaches the phone only when you download it, and the app does not upload it."],
        ["Bluetooth", "used only to find and talk to your Linet device. The app does not use it to determine your location."],
      ],
      deletion: "In the app: Profile → Delete account. This removes your profile, nickname, reputation and device links. Hazard reports stay as anonymous road history without a link to you. To delete the LINART ID itself as well, or if you cannot use the app, write to vladimir@linart.club from the address of your account; we delete it within 30 days. Server access logs are deleted after at most 90 days.",
    },
    de: {
      lead: "Die App warnt Fahrer vor Gefahren auf der Straße und lässt sie Gefahren melden, über das Internet und über ein LoRa-Funkgerät (Linet-Gerät). Sie arbeitet verschlüsselt mit unseren eigenen Servern in der EU (api.crm-iot.com, tiles.crm-iot.com, id.crm-iot.com). Sie können sie ohne Konto nutzen. Keine Werbung, kein Tracking, kein Verkauf von Daten. Die App ist nicht für Kinder unter 16 Jahren gedacht.",
      items: [
        ["Karte und Gefahren", "um die Karte und die Gefahren in Ihrer Umgebung zu zeigen, ruft die App Kartenkacheln und die Gefahren eines Gebiets von etwa 130 × 120 km ab, dessen Mittelpunkt auf 0,1° gerundet ist, ohne Ihr Konto. Wie jeder Webserver sieht unserer Ihre IP-Adresse; Zugriffsprotokolle werden nach höchstens 90 Tagen gelöscht."],
        ["Fahrtmodus", "wenn Sie auf „Fahrt starten“ tippen oder eine Navigation starten, nutzt die App Ihren Standort und die Bluetooth-Verbindung zu Ihrem Linet-Gerät, bis Sie die Fahrt beenden, auch bei ausgeschaltetem Bildschirm oder wenn eine andere App geöffnet ist. Ihre Position wird auf dem Telefon mit den Gefahren verglichen. Das Telefon zeichnet Ihre Route nicht auf. Die Fahrt endet, wenn Sie auf „Fahrt beenden“ tippen, oder nach 60 Minuten ohne Fahrt."],
        ["Routen und Suche", "mit den Offline-Daten Ihrer Region werden Routen auf dem Telefon berechnet. Ohne sie sendet die App Start, Ziel, Profil und Fahrzeuggrenzen an unseren Server, ohne Ihr Konto. Eine Online-Suche sendet den Suchtext mit Ihrer auf etwa 1 km gerundeten Position. Die letzten 20 Ziele bleiben nur auf Ihrem Telefon, bis Sie sie löschen."],
        ["Meldungen und Stimmen", "eine Gefahrenmeldung enthält Art, Zeit und Ort. Sie wird von unserem Server und, über Ihr Linet-Gerät, per Funk an Geräte in der Nähe an andere Fahrer weitergegeben. Wenn Sie angemeldet sind, zählt die Meldung für Ihren Rang und Ihre Reputation."],
        ["Orte, Bewertungen und Fotos", "was Sie unter Reisen veröffentlichen, sehen andere Nutzer mit Ihrem Nicknamen. Standort- und Kameradaten werden aus Fotos entfernt. Gesichter werden auf dem Telefon gesucht und vor dem Hochladen unkenntlich gemacht; die Erkennung kann Gesichter übersehen, deshalb prüfen Sie jedes Foto."],
        ["Konto (freiwillig)", "wenn Sie sich mit einer LINART ID anmelden, speichern wir Ihre Konto-ID und Ihren Nicknamen bei Ihren Meldungen und Bewertungen. Ihre E-Mail-Adresse liegt beim Dienst LINART ID."],
        ["Linet-Gerät", "Nummer, Name und öffentlicher Schlüssel Ihres Geräts werden mit Ihrem Konto verknüpft, solange Sie angemeldet sind und das Gerät verbunden ist. Ein Gerät zeichnet eine Strecke nur auf, wenn Sie die Aufzeichnung starten; sie gelangt nur auf das Telefon, wenn Sie sie herunterladen, und die App lädt sie nicht hoch."],
        ["Bluetooth", "nur, um Ihr Linet-Gerät zu finden und mit ihm zu sprechen. Die App bestimmt damit nicht Ihren Standort."],
      ],
      deletion: "In der App: Profil → Konto löschen. Damit werden Profil, Nickname, Reputation und Geräteverknüpfungen entfernt. Gefahrenmeldungen bleiben als anonyme Straßenhistorie ohne Bezug zu Ihnen. Um auch die LINART ID selbst zu löschen oder wenn Sie die App nicht nutzen können, schreiben Sie von der Adresse Ihres Kontos an vladimir@linart.club; wir löschen sie innerhalb von 30 Tagen. Zugriffsprotokolle des Servers werden nach höchstens 90 Tagen gelöscht.",
    },
  },
}

const TEXT = {
  en: { label: "English", h: "for Android — Privacy Policy", date: "Last updated: 26 December 2026", by: "is developed by Vladimir Linartas, LinArt Labs, Lange Gasse 35, 91174 Spalt, Germany.", del: "Deleting your data", rights: "You can ask us what is stored about you and have it corrected or deleted, and you can complain to a data protection authority. Questions:" },
  de: { label: "Deutsch", h: "für Android — Datenschutzerklärung", date: "Stand: 26. Dezember 2026", by: "wird entwickelt von Vladimir Linartas, LinArt Labs, Lange Gasse 35, 91174 Spalt, Deutschland.", del: "Daten löschen", rights: "Sie können Auskunft, Berichtigung und Löschung verlangen und sich bei einer Datenschutzbehörde beschweren. Fragen:" },
} as const

type Props = { params: Promise<{ app: string }> }

export function generateStaticParams() {
  return Object.keys(APPS).map((app) => ({ app }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { app } = await params
  const p = Object.hasOwn(APPS, app) ? APPS[app] : null
  if (!p) return {}
  return { title: `${p.name} — Privacy Policy`, description: `Which data ${p.name} for Android uses, why, and how to delete it.`, alternates: { canonical: `/apps/${app}/privacy` } }
}

export default async function AppPrivacyPage({ params }: Props) {
  const { app } = await params
  const p = Object.hasOwn(APPS, app) ? APPS[app] : null
  if (!p) notFound()
  return (
    <main className="min-h-screen bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-3xl px-5 py-10 sm:py-14">
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <Link href="/" className="font-semibold text-white hover:underline">LinArt Labs</Link>
          <a href="#en" className="text-sky-400 hover:underline">English</a>
          <a href="#de" className="text-sky-400 hover:underline">Deutsch</a>
        </nav>
        {(["en", "de"] as const).map((lang) => {
          const t = TEXT[lang]
          const s = p[lang]
          const Title = lang === "en" ? "h1" : "h2"
          return (
            <section key={lang} id={lang} lang={lang} className="mt-10 scroll-mt-6 border-t border-slate-800 pt-8 leading-relaxed">
              <Title className="text-2xl font-bold text-white sm:text-3xl">{p.name} {t.h}</Title>
              <p className="mt-2 text-sm text-slate-400">{t.date} · {p.pkg}</p>
              <p className="mt-5">{p.name} {t.by}</p>
              <p className="mt-4">{s.lead}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                {s.items.map(([name, text]) => (
                  <li key={name}><strong className="text-white">{name}:</strong> {text}</li>
                ))}
              </ul>
              <h3 id={lang === "en" ? "delete" : "loeschen"} className="mt-6 scroll-mt-6 text-lg font-bold text-white">{t.del}</h3>
              <p className="mt-2">{s.deletion}</p>
              <p className="mt-5">{t.rights} <a href="mailto:vladimir@linart.club" className="text-sky-400 hover:underline">vladimir@linart.club</a></p>
            </section>
          )
        })}
      </div>
    </main>
  )
}
