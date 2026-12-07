/* PHARE — moteur de langues : repli sur le français et compteur interne. */
(function () {
  "use strict";
  var fallbacks = 0;

  function lang() {
    return window.PHARE.store.state.lang;
  }

  function dict(id) {
    return (window.PHARE.i18n && window.PHARE.i18n[id]) || {};
  }

  function interpolate(text, vars) {
    if (!vars) return text;
    return String(text).replace(/\{(\w+)\}/g, function (m, k) {
      return vars[k] == null ? m : String(vars[k]);
    });
  }

  function t(key, vars) {
    var value = dict(lang())[key];
    if (value == null) {
      fallbacks++;
      value = dict("fr")[key];
    }
    if (value == null) value = key;
    return interpolate(value, vars);
  }

  /* Contenu par langue : repli fr + drapeau pour le bandeau. */
  function content(obj) {
    if (obj == null) return { text: "", fallback: false };
    if (typeof obj === "string") return { text: obj, fallback: false };
    var value = obj[lang()];
    if (value != null && value !== "") return { text: value, fallback: false };
    return { text: obj.fr || "", fallback: lang() !== "fr" };
  }

  function dir() {
    var l = lang();
    return l === "ar" || l === "ps" || l === "prs" ? "rtl" : "ltr";
  }

  function count() {
    return fallbacks;
  }

  function resetCount() {
    fallbacks = 0;
  }

  window.PHARE = window.PHARE || {};
  window.PHARE.i18n = window.PHARE.i18n || {};
  window.PHARE.i18n.t = t;
  window.PHARE.i18n.content = content;
  window.PHARE.i18n.dir = dir;
  window.PHARE.i18n.lang = lang;
  window.PHARE.i18n.fallbackCount = count;
  window.PHARE.i18n.resetFallbackCount = resetCount;
})();
