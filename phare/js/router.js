/* PHARE — routeur : go, back, replace. Les écrans sensibles ne sont pas empilés. */
(function () {
  "use strict";

  var SENSITIVE = ["major", "ori", "oriResults"];

  /* Les fiches juridiques sont publiques ; seuls les écrans qui reflètent la
     situation personnelle de la personne ne sont pas conservés dans la pile. */
  function isSensitive(screen) {
    return SENSITIVE.indexOf(screen) >= 0;
  }

  function paint() {
    if (window.PHARE.app && window.PHARE.app.paint) window.PHARE.app.paint();
  }

  function go(screen, params) {
    var s = window.PHARE.store.state;
    if (s.screen && s.screen !== "neutral") {
      if (isSensitive(s.screen, s.params)) {
        /* ne pas empiler l'écran sensible : la pile garde l'écran précédent */
      } else {
        s.stack.push({ screen: s.screen, params: s.params || {} });
      }
    }
    s.screen = screen;
    s.params = params || {};
    paint();
  }

  function replace(screen, params) {
    var s = window.PHARE.store.state;
    s.screen = screen;
    s.params = params || {};
    paint();
  }

  function back() {
    var s = window.PHARE.store.state;
    if (!s.stack.length) {
      go("home");
      return;
    }
    var prev = s.stack.pop();
    s.screen = prev.screen;
    s.params = prev.params || {};
    paint();
  }

  function reset(screen, params) {
    var s = window.PHARE.store.state;
    s.stack = [];
    s.screen = screen;
    s.params = params || {};
    paint();
  }

  window.PHARE = window.PHARE || {};
  window.PHARE.router = {
    go: go,
    replace: replace,
    back: back,
    reset: reset,
    isSensitive: isSensitive,
  };
})();
