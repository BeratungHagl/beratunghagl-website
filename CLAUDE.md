# CLAUDE.md – beratunghagl-website

Neue Haupt-Homepage für Beratungsunternehmen Hagl als statisches HTML/CSS,
Ersatz für die bisherige Onepage-Baukasten-Seite (www.andreas-hagl.de).
Ziel: Onepage-Abo kündbar machen, Domain beratung-hagl.de auf Vercel.

## Stack
- Statisches HTML/CSS (kein Build-Step), pro Route ein Ordner mit `index.html`
  (z. B. `compliance-kmu/index.html`) für saubere URLs ohne `.html`-Endung.
- Gemeinsames Stylesheet: `assets/styles.css`, Nav-Toggle-JS: `assets/nav.js`.
- Schrift: Inter, lokal unter `assets/fonts/` (`@font-face` in `styles.css`). Kein Google Fonts einbinden (DSGVO).
- Header/Footer/Nav sind in jeder Seite dupliziert (kein Build-Step) — bei
  Nav-/Footer-Änderungen alle Seiten konsistent nachziehen.

## Seitenstruktur (muss vollständig erhalten bleiben)
- `/` Startseite
- `/systemische-organisationsentwicklung`
- `/compliance-kmu` (auf der alten Seite fälschlich identisch mit
  `/foerdermittelberatung` — hier mit echtem, eigenem Inhalt neu geschrieben)
- `/prozesse-ki-digitalisierung`
- `/foerdermittelberatung`
- `/inqa-coach-foerderung`
- `/impressum`
- `/datenschutz`

## Corporate Identity (fix)
- Schrift: **Inter** überall
- Farben: Grün `#517F34`, Grün-Dark `#3f6427`, Schwarz `#000`, Weiß `#fff`,
  Mittelgrau `#4A4A4A`, Hellgrau `#F2F2F2`, Grün-Tint `#EAF2E0`,
  Kräftiggrau `#A6A6A6`, Rahmen `#E0E0E0`
- Logo: `assets/logo-mark.png` (grüner Rundpfeil/„G"-Form mit B/H, Original-Markenzeichen)
- Schreibstil: Deutsch, formell („Sie"), kein Gendern, korrekte Umlaute,
  sachlich-inspirierend. Positionierung: Wirkungs-Architekt & systemische OE,
  Pilot-Metapher „Reiseflughöhe".

## SEO-Strategie
Diese Seite setzt die Empfehlungen aus [[project-beratunghagl-strategy]] um:
gezielte Inhalte zu belegter Suchnachfrage (Sistrix-Daten), u. a.:
- `/compliance-kmu`: „welche 4 Phasen im Risikomanagement" (~63.200/Mon.),
  „3 Schritte Risikomanagement" (~26.000/Mon.)
- `/systemische-organisationsentwicklung`: „7 Phasen der OE", „was ist OE"
- `/prozesse-ki-digitalisierung`: „Beispiele digitale Transformation"
- `/foerdermittelberatung`: „wo finde ich Fördermittelberatung"
Jede Content-Seite hat Article- + FAQPage-JSON-LD; die Startseite trägt
ProfessionalService- + Person-Schema.

## Externe Dienste (bewusst schlank gehalten)
- Calendly (Terminbuchung): `https://calendly.com/kontakt-hagl/30min` — nur Link, kein Embed
- Brevo/Sendinblue (Newsletter): sibforms-Serve-Link, nur Link, kein Embed
- Alchimedus-Fördermittelcheck: externer Link (personalisierter Tracking-Link, nicht dekodieren/ändern)
- WhatsApp: `https://wa.me/491704792475`
- Google-Tag AW-496686154 (Google Ads + verknüpftes Google Analytics 4) nur nach Opt-in über
  den eigenen Cookie-Banner `assets/consent.js`; Ablehnen/Widerruf stoppt Google sofort und
  löscht die Google-Cookies. Neue Google-Verknüpfungen → Datenschutz + Bannertext anpassen.
- Conversion-Tracking: `assets/tracking.js` (auf allen Seiten direkt nach `consent.js`) sendet nur mit
  Einwilligung je Klick auf calendly.com bzw. tel:/mailto:/WhatsApp ein Google-Ads-Ereignis (Labels nicht ändern).
  `/danke-strategie-call` und `/danke-rueckruf` zählt Google Ads per URL-Regel – dort KEIN eigenes Ereignis,
  URLs nicht umbenennen, nicht in Sitemap/Navigation. Neue Seiten: `consent.js` + `tracking.js` einbinden.

## Rechtliches
Impressum/Datenschutz enthalten echte, geprüfte Daten (Adresse, USt-ID,
Berufshaftpflicht). Bei Änderungen an eingebundenen Diensten IMMER auch
`datenschutz/index.html` aktualisieren.

## Blog (/blog)
- Quellen: `_blog/posts/<slug>.html` (Kopfblock zwischen `---` + HTML-Body). Dateiname = URL-Slug.
- Nach jeder Änderung: `python _blog/build.py` im Repo-Root → erzeugt `blog/index.html`,
  `blog/<slug>/index.html`, `blog/feed.xml` und aktualisiert die Marker-Blöcke in `index.html`
  (Startseiten-Teaser), `sitemap.xml` und `llms.txt`. Erzeugte Dateien nie von Hand ändern.
- Nav/Footer übernimmt der Generator aus `index.html` — nach Nav-/Footer-Änderungen neu bauen.
- `_blog/`, `CLAUDE.md`, `README.md` werden per `.vercelignore` nicht ausgeliefert.
- Entwürfe: `draft: true` im Kopfblock → wird nicht veröffentlicht.

## Fallbeispiele (/strategie-call, „Aus der Praxis“)
- Quellen: `_fallbeispiele/<nn>-<name>.txt` (Kopfblock `feld: wert`), Reihenfolge = Dateiname.
- Nach jeder Änderung: `python _fallbeispiele/build.py` → ersetzt den Block zwischen
  `<!-- FALLBEISPIELE:START/END -->` in `strategie-call/index.html`. Block nie von Hand ändern.
- Schalter je Karte: `sichtbar`, `kundenname_freigegeben` (false = anonym: kein Name, Logo, Link,
  Referenzkontakt), `ansprechpartnerin_freigegeben`, `logo_freigegeben`.
- Logo: `assets/fallbeispiele/<name>-logo.svg|webp|png|jpg`, danach neu bauen. Keine Logos von Kundenseiten laden.
- Texte nur wörtlich aus freigegebenen Vorgaben; Formulierungen wie „nach Schätzung“, „soll“, „Ziel“ nie glätten.
- `_fallbeispiele/` wird per `.vercelignore` nicht ausgeliefert.

## Deploy
Nicht eigenmächtig deployen – nur auf ausdrückliche Ansage
(siehe [[feedback-superanalyst-deploy]], gilt sinngemäß für alle Hagl-Projekte).
