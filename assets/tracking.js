// Google-Ads-Klick-Conversions (nur mit Einwilligung über consent.js).
// Wird auf allen Seiten NACH consent.js eingebunden.
(function () {
  var SEND_TO = {
    callClick:    'AW-496686154/f0ROCNi67MgdEMqo6-wB', // Klick Strategie-Call buchen
    contactClick: 'AW-496686154/4o74CJCV8MgdEMqo6-wB'  // Klick Kontakt Telefon/E-Mail/WhatsApp
  };

  // Einwilligung aus consent.js (localStorage). Nach einem Widerruf bleibt window.gtag
  // auf der offenen Seite bestehen, deshalb zusätzlich den gespeicherten Status prüfen.
  function granted() {
    try { return localStorage.getItem('cookie-consent-v1') === 'granted'; } catch (e) { return false; }
  }

  function send(key) {
    if (typeof window.gtag !== 'function' || !granted()) return; // keine Einwilligung: kein Tracking
    window.gtag('event', 'conversion', {
      send_to: SEND_TO[key],
      value: 1.0,
      currency: 'EUR',
      transport_type: 'beacon'
    });
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('calendly.com') !== -1) {
      send('callClick');
    } else if (/^(tel:|mailto:)/i.test(h) || /wa\.me|api\.whatsapp\.com/i.test(h)) {
      send('contactClick');
    }
  }, true);

  // Bewusst KEIN Code für /danke-strategie-call und /danke-rueckruf:
  // Diese Conversions zählt Google Ads über URL-Regeln, sobald der Google-Tag lädt.
})();
