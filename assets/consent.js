// Cookie-Consent + Google-Tag (AW-496686154, lädt auch verknüpftes Google Analytics 4) – strikt opt-in.
// Google wird NICHT geladen, bevor der Besucher aktiv zustimmt (DSGVO/TDDDG).
// Zusätzlich Google Consent Mode v2 (Default: denied, bei Zustimmung: granted).
(function () {
  var KEY = "cookie-consent-v1";
  var GA_ID = "AW-496686154";

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadGoogle() {
    if (window.__gtagLoaded) return;
    window.__gtagLoaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag("js", new Date());
    gtag("consent", "default", {
      ad_storage: "denied", ad_user_data: "denied",
      ad_personalization: "denied", analytics_storage: "denied",
    });
    gtag("consent", "update", {
      ad_storage: "granted", ad_user_data: "granted",
      ad_personalization: "granted", analytics_storage: "granted",
    });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    gtag("config", GA_ID);
  }

  function removeBanner() {
    var b = document.getElementById("cookie-banner");
    if (b && b.parentNode) b.parentNode.removeChild(b);
  }

  // Google-Ads-Cookies (z. B. _gcl_au) auf allen Domain-Varianten löschen.
  function deleteGoogleCookies() {
    var host = location.hostname;
    var parts = host.split(".");
    var domains = ["", host, "." + host];
    if (parts.length > 2) domains.push("." + parts.slice(-2).join("."));
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (!/^(_gcl_|_ga|_gid|_gac_|_gat|FPGCL|FPAU)/.test(name)) return;
      domains.forEach(function (d) {
        document.cookie = name + "=; Max-Age=0; path=/" + (d ? "; domain=" + d : "");
      });
    });
  }

  function accept() { set("granted"); removeBanner(); loadGoogle(); }
  function decline() {
    set("denied");
    removeBanner();
    // Widerruf nach vorheriger Zustimmung: Google sofort stoppen, Cookies entfernen.
    if (window.__gtagLoaded && typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        ad_storage: "denied", ad_user_data: "denied",
        ad_personalization: "denied", analytics_storage: "denied",
      });
    }
    deleteGoogleCookies();
  }

  function showBanner() {
    if (document.getElementById("cookie-banner")) return;
    var wrap = document.createElement("div");
    wrap.id = "cookie-banner";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-label", "Hinweis zu Cookies");
    wrap.innerHTML =
      '<div class="cb-inner">' +
      '<p class="cb-text">Mit Ihrer Einwilligung setzen wir Cookies sowie Google Analytics und ' +
      "Google Ads ein, um die Nutzung der Website auszuwerten und die Wirksamkeit unserer Werbung " +
      "zu messen. Ohne Einwilligung lädt nichts von Google. Sie können frei entscheiden und Ihre Wahl " +
      'jederzeit über „Cookie-Einstellungen" im Fußbereich ändern. Mehr in der ' +
      '<a href="/datenschutz">Datenschutzerklärung</a>.</p>' +
      '<div class="cb-actions">' +
      // Beide Buttons bewusst gleich gestaltet (keine Lenkung zur Zustimmung).
      '<button type="button" class="btn btn-secondary cb-decline">Ablehnen</button>' +
      '<button type="button" class="btn btn-secondary cb-accept">Akzeptieren</button>' +
      "</div></div>";
    document.body.appendChild(wrap);
    wrap.querySelector(".cb-accept").addEventListener("click", accept);
    wrap.querySelector(".cb-decline").addEventListener("click", decline);
  }

  function init() {
    // Widerruf/Änderung über Elemente mit .cookie-settings (z. B. Footer-Link)
    document.querySelectorAll(".cookie-settings").forEach(function (el) {
      el.addEventListener("click", function (e) { e.preventDefault(); showBanner(); });
    });
    var c = get();
    if (c === "granted") { loadGoogle(); return; }
    if (c === "denied") { return; }
    showBanner();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
