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

  /* Souligne les mots du glossaire dans un texte et les rend cliquables
     (C.17). Le texte est échappé au passage. */
  var linkRe = null;
  var linkMap = null;
  var linkLang = null;

  function buildLinks() {
    if (linkRe && linkLang === lang()) return;
    linkRe = null;
    linkMap = null;
    linkLang = lang();
    var glossary = window.PHARE.glossary || [];
    var parts = [];
    var map = {};
    for (var i = 0; i < glossary.length; i++) {
      var term = content(glossary[i].term).text;
      if (!term) continue;
      map[term.toLowerCase()] = glossary[i].id;
      parts.push(term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    }
    if (!parts.length) return;
    try {
      linkRe = new RegExp(
        "(?<![\\p{L}\\p{N}])(" + parts.join("|") + ")(?![\\p{L}\\p{N}])",
        "giu",
      );
      linkMap = map;
    } catch (e) {
      linkRe = null;
    }
  }

  function glink(text) {
    var esc = window.PHARE.dom.esc;
    var raw = String(text == null ? "" : text);
    buildLinks();
    if (!linkRe) return esc(raw);
    var pieces = raw.split(linkRe);
    var out = "";
    for (var i = 0; i < pieces.length; i++) {
      var piece = pieces[i];
      var id = i % 2 === 1 ? linkMap[String(piece).toLowerCase()] : null;
      if (id)
        out +=
          '<button class="glink" data-act="gloss-term" data-id="' +
          esc(id) +
          '">' +
          esc(piece) +
          "</button>";
      else out += esc(piece);
    }
    return out;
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
  window.PHARE.i18n.glink = glink;
})();
