/* PHARE — rendu d'une fiche module (ordre C.13). */
(function () {
  "use strict";
  var t = window.PHARE.i18n.t;
  var content = window.PHARE.i18n.content;
  var glink = window.PHARE.i18n.glink;
  var esc = window.PHARE.dom.esc;

  function listBlock(title, items, cls) {
    if (!items || !items.length) return "";
    var h = '<h2 class="h2">' + esc(title) + "</h2>";
    h += '<ul class="list ' + (cls || "") + '">';
    for (var i = 0; i < items.length; i++) {
      h += "<li>" + glink(items[i]) + "</li>";
    }
    return h + "</ul>";
  }

  function helpButton(ref) {
    if (ref.kind === "emergency") {
      var e = (window.PHARE.emergency || []).filter(function (x) {
        return x.id === ref.id;
      })[0];
      if (!e) return "";
      var href = (e.action === "sms" ? "sms:" : "tel:") + e.number;
      return (
        '<a class="btn ghost" href="' +
        esc(href) +
        '"><b>' +
        esc(e.number) +
        "</b> · " +
        esc(content(e.label).text) +
        "</a>"
      );
    }
    if (ref.kind === "category") {
      return (
        '<button class="btn ghost" data-act="catgo" data-id="' +
        esc(ref.id) +
        '">' +
        esc(window.PHARE.renderPlace.catLabel(ref.id)) +
        "</button>"
      );
    }
    return "";
  }

  function screen(mod) {
    var title = content(mod.title);
    var key = content(mod.keyPhrase);
    var h = "";
    if (mod.status === "a_reverifier")
      h += '<p class="notice">' + esc(t("recheck")) + "</p>";
    if (title.fallback)
      h += '<p class="notice">' + esc(t("fallbackBanner")) + "</p>";
    h += '<p class="kicker">' + esc(t("step")) + " " + esc(mod.number) + "</p>";
    h += '<h1 class="h1">' + esc(title.text) + "</h1>";
    h += '<p class="key">' + glink(key.text) + "</p>";
    h += listBlock(t("points"), content(mod.know).text);
    h += listBlock(t("askBlock"), content(mod.canAsk).text);
    var helps = (mod.whoHelps || []).map(helpButton).join("");
    if (helps) h += '<h2 class="h2">' + esc(t("helpBlock")) + "</h2>" + helps;
    if (mod.warning) {
      var w = content(mod.warning);
      if (w.text) h += '<p class="warn">' + glink(w.text) + "</p>";
    }
    h +=
      '<button class="btn ghost" data-act="speak" data-id="module-' +
      esc(mod.id) +
      '">' +
      esc(t("listen")) +
      "</button>";
    if (mod.id === "mod-04")
      h +=
        '<a class="btn ghost" href="' +
        esc(window.PHARE.calaisNowUrl) +
        '" target="_blank" rel="noopener noreferrer">' +
        esc(t("calaisHealth")) +
        "</a>";
    if (mod.cards && mod.cards.length) {
      h += '<h2 class="h2">' + esc(t("resultCards")) + "</h2>";
      h += '<div class="chips">';
      for (var i = 0; i < mod.cards.length; i++) {
        var c = (window.PHARE.cards || []).filter(function (x) {
          return x.id === mod.cards[i];
        })[0];
        if (!c) continue;
        h +=
          '<button class="chip" data-act="card" data-id="' +
          esc(c.id) +
          '">' +
          esc(c.number) +
          ". " +
          esc(c.text.fr) +
          "</button>";
      }
      h += "</div>";
    }
    h +=
      '<p class="mini">' +
      esc(t("updatedOn")) +
      " " +
      esc(mod.updatedAt) +
      ". " +
      esc(t("legalNote")) +
      "</p>";
    return h;
  }

  window.PHARE = window.PHARE || {};
  window.PHARE.renderModule = { screen: screen };
})();
