// UTM-Weitergabe an Calendly: Kommt ein Besucher über einen Link mit UTM-Parametern,
// werden diese an alle Calendly-Links der aktuellen Seite angehängt, damit Calendly die
// Kampagne der Buchung zuordnen kann. Es wird nichts im Browser gespeichert.
(function () {
  var p = new URLSearchParams(window.location.search);
  var q = new URLSearchParams();
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) {
    if (p.get(k)) q.set(k, p.get(k));
  });
  if (!q.toString()) return;
  document.querySelectorAll('a[href*="calendly.com"]').forEach(function (a) {
    var u = new URL(a.href);
    q.forEach(function (v, k) { u.searchParams.set(k, v); });
    a.href = u.toString();
  });
})();
