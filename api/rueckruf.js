// Vercel Serverless Function: Rückruf-Anforderung (Landingpage /strategie-call)
// POST { name, telefon, zeit, mitarbeiter, nachricht, website, ts }
//   ->  Benachrichtigung per Brevo-Transaktionsmail an Beratung Hagl.
// Es wird KEIN Kontakt in Brevo angelegt (Datensparsamkeit): die Angaben gehen nur
// als E-Mail an das eigene Postfach.
//
// Nutzt dieselben Vercel-Umgebungsvariablen wie /api/whitepaper:
//   BREVO_API_KEY     (erforderlich)
//   WP_SENDER_EMAIL   (optional)  Standard: kontakt@beratung-hagl.de
//   WP_NOTIFY_EMAIL   (optional)  Standard: kontakt@beratung-hagl.de

const SENDER = process.env.WP_SENDER_EMAIL || "kontakt@beratung-hagl.de";
const NOTIFY = process.env.WP_NOTIFY_EMAIL || "kontakt@beratung-hagl.de";

const ZEITEN = ["", "vormittags", "nachmittags", "abends"];
const GROESSEN = ["", "unter 10", "10–50", "51–100", "über 100"];

function hostAllowed(v) {
  if (!v) return false;
  try {
    const h = new URL(v).host.toLowerCase();
    return h === "andreas-hagl.de" || h.endsWith(".andreas-hagl.de") || h.endsWith(".vercel.app");
  } catch (e) { return false; }
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function str(v) { return (v == null ? "" : String(v)).trim(); }

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  body = body || {};

  // Bot-Schutz 1: Origin/Referer muss die eigene Domain oder ein Vercel-Preview sein.
  const origin = req.headers.origin || "";
  const referer = req.headers.referer || req.headers.referrer || "";
  if (!hostAllowed(origin) && !hostAllowed(referer)) {
    return res.status(403).json({ ok: false, error: "Ungültige Anfrage." });
  }

  const name = str(body.name);
  const telefon = str(body.telefon);
  const zeit = str(body.zeit);
  const mitarbeiter = str(body.mitarbeiter);
  const nachricht = str(body.nachricht);

  if (name.length < 2 || name.length > 100) {
    return res.status(400).json({ ok: false, error: "Bitte geben Sie Ihren Namen an." });
  }
  if (!/^[0-9+()\/\-. ]{6,30}$/.test(telefon) || telefon.replace(/\D/g, "").length < 6) {
    return res.status(400).json({ ok: false, error: "Bitte geben Sie eine gültige Telefonnummer an." });
  }
  if (nachricht.length < 3 || nachricht.length > 2000) {
    return res.status(400).json({ ok: false, error: "Bitte beschreiben Sie kurz, was Sie verändern möchten (max. 2.000 Zeichen)." });
  }
  if (ZEITEN.indexOf(zeit) === -1 || GROESSEN.indexOf(mitarbeiter) === -1) {
    return res.status(400).json({ ok: false, error: "Ungültige Auswahl." });
  }

  // Bot-Schutz 2: Honeypot. Gefüllt = Bot -> scheinbarer Erfolg ohne Versand.
  if (str(body.website) !== "") return res.status(200).json({ ok: true });

  // Bot-Schutz 3: Zeitfalle (unter 3 s oder über 24 h = Bot) -> scheinbarer Erfolg.
  const ts = parseInt(body.ts, 10);
  const elapsed = Date.now() - ts;
  if (!Number.isFinite(ts) || elapsed < 3000 || elapsed > 24 * 3600 * 1000) {
    return res.status(200).json({ ok: true });
  }

  const key = process.env.BREVO_API_KEY;
  if (!key) {
    console.error("BREVO_API_KEY fehlt – Rückruf-Benachrichtigung nicht möglich.");
    return res.status(503).json({ ok: false, error: "Senden derzeit nicht möglich. Bitte rufen Sie uns an: 0170 4792475." });
  }

  const telHref = telefon.replace(/[^0-9+]/g, "");
  const row = (k, v) =>
    '<tr><td style="padding:4px 14px 4px 0;color:#4a4a4a;vertical-align:top">' + k +
    '</td><td style="padding:4px 0;vertical-align:top">' + v + "</td></tr>";

  try {
    const r = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": key, "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify({
        sender: { name: "Website Rückruf", email: SENDER },
        to: [{ email: NOTIFY }],
        subject: "Rückruf-Anfrage: " + name,
        htmlContent:
          '<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#1a1a1a;line-height:1.5">' +
          "<p><strong>Neue Rückruf-Anfrage über andreas-hagl.de/strategie-call</strong></p>" +
          '<table cellpadding="0" cellspacing="0">' +
          row("Name", esc(name)) +
          row("Telefon", '<a href="tel:' + esc(telHref) + '" style="color:#517F34">' + esc(telefon) + "</a>") +
          row("Bevorzugte Zeit", esc(zeit || "keine Angabe")) +
          row("Mitarbeiter", esc(mitarbeiter || "keine Angabe")) +
          row("Anliegen", esc(nachricht).replace(/\r?\n/g, "<br>")) +
          "</table></div>",
      }),
    });
    if (!r.ok) {
      let msg = "";
      try { msg = JSON.stringify(await r.json()); } catch (e) { msg = String(r.status); }
      throw new Error("Brevo /smtp/email -> " + r.status + " " + msg);
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error("Rückruf-Fehler:", e && e.message);
    return res.status(502).json({ ok: false, error: "Senden fehlgeschlagen. Bitte rufen Sie uns an: 0170 4792475." });
  }
};
