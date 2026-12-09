// Rückruf-Formular (/strategie-call): sendet per fetch an /api/rueckruf und
// leitet bei Erfolg auf /danke-rueckruf weiter.
document.addEventListener("DOMContentLoaded", function () {
  var form = document.querySelector("form.rr-form");
  if (!form) return;
  var tsEl = form.querySelector('[name="ts"]');
  if (tsEl) tsEl.value = String(Date.now());

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var status = form.querySelector(".wp-status");
    var btn = form.querySelector('button[type="submit"]');
    function val(n) { var el = form.elements[n]; return el ? el.value.trim() : ""; }
    function fail(msg, field) {
      status.className = "wp-status wp-error";
      status.textContent = msg;
      if (field && form.elements[field]) form.elements[field].focus();
    }

    if (val("name").length < 2) return fail("Bitte geben Sie Ihren Namen an.", "name");
    if (val("telefon").replace(/\D/g, "").length < 6) return fail("Bitte geben Sie Ihre Telefonnummer an.", "telefon");
    if (val("nachricht").length < 3) return fail("Bitte beschreiben Sie kurz, was Sie verändern möchten.", "nachricht");

    var old = btn.textContent;
    btn.disabled = true;
    btn.textContent = "Wird gesendet…";
    status.className = "wp-status";
    status.textContent = "";

    fetch("/api/rueckruf", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: val("name"), telefon: val("telefon"), zeit: val("zeit"),
        mitarbeiter: val("mitarbeiter"), nachricht: val("nachricht"),
        website: val("website"), ts: val("ts"),
      }),
    })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (res) {
        if (res.ok && res.d && res.d.ok) {
          window.location.href = "/danke-rueckruf";
        } else {
          fail((res.d && res.d.error) || "Es ist ein Fehler aufgetreten. Bitte rufen Sie uns an: 0170 4792475.");
          btn.disabled = false; btn.textContent = old;
        }
      })
      .catch(function () {
        fail("Verbindungsfehler. Bitte später erneut versuchen oder anrufen: 0170 4792475.");
        btn.disabled = false; btn.textContent = old;
      });
  });
});
