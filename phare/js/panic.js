/* PHARE — « Quitter vite » : page neutre, sans retour vers un écran sensible. */
(function () {
  "use strict";
  var t = window.PHARE.i18n.t;
  var esc = window.PHARE.dom.esc;

  function neutral() {
    return (
      '<main class="w pad neutral"><p class="kicker">' +
      esc(t("panicTitle")) +
      '</p><div class="wx">☁</div><h1 class="h1">Calais</h1><p class="lead">' +
      esc(t("panicBody")) +
      '</p><p class="mini">' +
      esc(t("panicNote")) +
      "</p></main>"
    );
  }

  function activate() {
    var s = window.PHARE.store.state;
    s.screen = "neutral";
    s.params = {};
    s.stack = [];
    s.ori = null;
    s.sos = false;
    try {
      history.replaceState(null, "", location.pathname);
    } catch (e) {}
    var app = document.getElementById("app");
    if (app) app.innerHTML = neutral();
    document.title = t("panicTitle");
    window.scrollTo(0, 0);
  }

  window.PHARE = window.PHARE || {};
  window.PHARE.panic = { neutral: neutral, activate: activate };
})();
