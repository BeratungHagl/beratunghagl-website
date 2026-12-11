# Redaktionsplan Blog — Beratungsunternehmen Hagl

Stand: 11.12.2026 · Takt: **1 Beitrag/Monat** · Zeitraum: **Jan–Dez 2027** (12 Themen)
Nicht ausgeliefert (`.vercelignore`) — reine Planungsdatei neben den Blogquellen.

Veröffentlicht bisher: *Co-Pilot statt Autopilot — der KI-E-Mail-Assistent* (KI-Cluster).

---

## Idee dahinter (GEO-first)

Jeder Beitrag ist kein Einzelstück, sondern **Zubringer zu einer Geldseite** (Leistungsseite).
Das Prinzip „Themencluster": der Blog beantwortet die Frage, die Leistungsseite verkauft die Lösung.

Jeder Beitrag erfüllt:
- **Ziel-Suchbegriff** mit klarer Suchintention (ToFu = Information, BoFu = Entscheidung).
- **Antwort-fertiger Aufbau**: Frage als H2, Antwort im ersten Absatz, dann Tiefe → so zitierfähig für KI-Suche (ChatGPT, Perplexity, Google AI Overviews).
- **Article- + FAQPage-JSON-LD** (wie in CLAUDE.md für Content-Seiten vorgesehen).
- **Interner Link** auf die zugehörige Ziel-Seite (Cluster) + CTA (Strategie-Call / Fördercheck).
- **Stil**: Hagl-Blog-Stil (Skill `hagl-blog-post`), „Sie", kein Gendern, sachlich-inspirierend, Pilot-Metapher „Reiseflughöhe".

---

## Themenplan 2027

| # | Monat | Arbeitstitel | Ziel-Suchbegriff / Intention | Cluster → Ziel-Seite | Funnel | Status |
|---|-------|--------------|------------------------------|----------------------|--------|--------|
| 1 | Jan | Die 4 Phasen im Risikomanagement — verständlich erklärt | „welche 4 Phasen im Risikomanagement" (~63.200/Mon.) | /compliance-kmu | ToFu | geplant |
| 2 | Feb | Risikomanagement in 3 Schritten: So fangen KMU an | „3 Schritte Risikomanagement" (~26.000/Mon.) | /compliance-kmu | ToFu→MoFu | geplant |
| 3 | Mär | Die 7 Phasen der Organisationsentwicklung — vom Ist zur Reiseflughöhe | „7 Phasen der OE" | /systemische-organisationsentwicklung | ToFu | geplant |
| 4 | Apr | Was ist systemische Organisationsentwicklung? (und wann sie wirkt) | „was ist Organisationsentwicklung" | /systemische-organisationsentwicklung | ToFu | geplant |
| 5 | Mai | Digitale Transformation: 5 Beispiele aus dem Mittelstand | „Beispiele digitale Transformation" | /prozesse-ki-digitalisierung | MoFu | geplant |
| 6 | Jun | Wo finde ich Fördermittelberatung? So prüfen KMU ihren Anspruch | „wo finde ich Fördermittelberatung" | /foerdermittelberatung | MoFu→BoFu | geplant |
| 7 | Jul | BAFA oder INQA? Welche Förderung zu welchem Vorhaben passt | „BAFA INQA Unterschied" | /foerdermittelberatung + /inqa-coach-foerderung | BoFu | geplant |
| 8 | Aug | KI im Mittelstand: 5 Stellen, an denen sie heute schon Zeit spart | „KI im Mittelstand / Anwendungsbeispiele KMU" | /prozesse-ki-digitalisierung | ToFu→MoFu | geplant |
| 9 | Sep | INQA-Coaching: 80 % Förderung für bessere Arbeit — so läuft es ab | „INQA-Coaching Ablauf / Förderung" | /inqa-coach-foerderung | BoFu | geplant |
| 10 | Okt | Strategie für KMU: In 90 Tagen von der Vision zum Fahrplan | „Unternehmensstrategie entwickeln Mittelstand" | /strategieberatung | MoFu | geplant |
| 11 | Nov | Positionierung: Warum Mittelständler austauschbar wirken — und wie nicht | „Markenpositionierung Mittelstand" | /positionierung-marke | ToFu→MoFu | geplant |
| 12 | Dez | Jahresplanung 2028: Die 5 Fragen, die jeden Mittelständler weiterbringen | „Jahresplanung Unternehmen" (saisonal) | /strategieberatung | ToFu | geplant |

---

## Cluster-Abdeckung (alle Leistungsseiten bekommen Zubringer)

- **Compliance / Risikomanagement** → #1, #2 *(die zwei volumenstärksten Suchbegriffe zuerst)*
- **Systemische OE** → #3, #4
- **Prozesse / KI / Digitalisierung** → #5, #8 *(+ bereits veröffentlichter KI-Beitrag)*
- **Fördermittel (BAFA/INQA)** → #6, #7
- **INQA-Coaching** → #9
- **Strategie** → #10, #12
- **Positionierung / Marke** → #11

---

## Winkel für den Schnellstart (die ersten drei)

- **#1 (4 Phasen Risikomanagement):** höchstes Volumen → Zugpferd. Klare Nummerierung
  (Identifikation → Bewertung → Steuerung → Überwachung), je Phase ein Mittelstands-Beispiel,
  Abschluss: „Wo Beratung den Unterschied macht" → /compliance-kmu. Mit Prozess-Grafik.
- **#2 (3 Schritte):** handlungsorientiert, als Einstieg für Nicht-Profis; verlinkt intern auf #1
  (Vertiefung) und auf /compliance-kmu.
- **#3 (7 Phasen OE):** Positionierungs-Stück — die „Reiseflughöhe"-Metapher trägt hier.
  Fachtiefe + Haltung (systemisch), grenzt sich von „Tool-Beratung" ab.

---

## So wird aus einer Zeile ein Beitrag

1. Quelle anlegen: `_blog/posts/<slug>.html` (Kopfblock zwischen `---`, dann HTML-Body).
   Dateiname = URL-Slug. Entwurf: `draft: true` im Kopfblock.
2. Mit Skill **`hagl-blog-post`** schreiben (Hagl-Stil).
3. `python _blog/build.py` im Repo-Root → erzeugt Blogseiten, `feed.xml` und aktualisiert
   Teaser/Sitemap/llms.txt. **Erzeugte Dateien nie von Hand ändern.**
4. Hier im Plan: Status → *veröffentlicht*, Slug + Datum eintragen.

**Status-Werte:** geplant · in Arbeit · Entwurf (`draft:true`) · veröffentlicht

---

## Hinweise / offene Punkte

- **Suchvolumina:** Nur die zwei mit (~…/Mon.) markierten Zahlen stammen aus der hinterlegten
  Sistrix-Strategie (CLAUDE.md). Die übrigen Ziel-Begriffe sind nach Suchintention gewählt —
  **vor dem Schreiben Volumen/Varianten kurz gegenprüfen** (ggf. Sistrix) und den genauen
  Haupt-Keyword-String festzurren.
- **Saison/Anlass:** #6/#7/#9 (Fördermittel) nach aktuellen BAFA-/INQA-Fristen terminlich
  vorziehen, falls ein Förderfenster ruft. #12 ist bewusst zum Jahresende platziert.
- **Reihenfolge** ist flexibel — bei aktuellem Anlass (neue Förderperiode, KI-Thema) Monat tauschen.
- Optional später: 1–2 Fallbeispiel-gestützte Beiträge, sobald Kundenfreigaben vorliegen
  (siehe `_fallbeispiele/`).
