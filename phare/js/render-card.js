/* PHARE — rendu des cartes à montrer (contrat B.2). */
(function () {
  "use strict";
  var t = window.PHARE.i18n.t;
  var content = window.PHARE.i18n.content;
  var esc = window.PHARE.dom.esc;

  var PICTO = {
    shield: "🛡️",
    interpreter: "💬",
    document: "📄",
    lawyer: "⚖️",
    legal: "⚖️",
    health: "🩺",
    danger: "⚠️",
    bed: "🛏️",
    sms: "✉️",
    sea: "🌊",
    family: "👨‍👩‍👧",
  };

  function pic(key) {
    return PICTO[key] || "🗂️";
  }

  function list() {
    var cards = (window.PHARE.cards || []).filter(function (c) {
      return c.status === "publie" || c.status === "a_reverifier";
    });
    var h = '<div class="cards">';
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      h +=
        '<button class="card cardl" data-act="card" data-id="' +
        esc(c.id) +
        '"><span class="num">' +
        esc(c.number) +
        '</span><span class="cb"><span class="ttl">' +
        esc(c.text.fr) +
        '</span><span class="sub">' +
        esc(pic(c.pictogram)) +
        " " +
        esc(content(c.text).text === c.text.fr ? "" : content(c.text).text) +
        "</span></span></button>";
    }
    return h + "</div>";
  }

  function full(card, big) {
    var tr = content(card.text);
    var h =
      '<div class="fullcard"><p class="fc" data-act="none">' +
      esc(card.text.fr) +
      "</p>";
    if (tr.text && tr.text !== card.text.fr)
      h += '<p class="desc" dir="auto">' + esc(tr.text) + "</p>";
    h +=
      '<p class="muted" style="font-size:48px;margin:0">' +
      esc(pic(card.pictogram)) +
      "</p>";
    h +=
      '<button class="btn primary" data-act="speak" data-id="' +
      esc(card.id) +
      '">' +
      esc(t("listen")) +
      "</button>";
    h +=
      '<button class="btn ghost" data-act="big">' +
      esc(big ? t("textNormal") : t("enlarge")) +
      "</button>";
    h +=
      '<button class="btn ghost" data-act="back">' +
      esc(t("showClose")) +
      "</button></div>";
    return h;
  }

  window.PHARE = window.PHARE || {};
  window.PHARE.renderCard = { pic: pic, list: list, full: full };
})();
