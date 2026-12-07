/* PHARE — routeur : go, back, replace. Les écrans sensibles ne sont pas empilés.
   L'état est aussi recopié dans l'historique du navigateur (pushState), sans
   jamais y laisser un écran sensible. */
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

  function oriScreen(screen) {
    return screen === "ori" || screen === "oriResults";
  }

  /* En quittant l'orienteur, les réponses en mémoire sont effacées (C.9). */
  function leaveOri(prev, next) {
    if (oriScreen(prev) && !oriScreen(next) && window.PHARE.orienteur)
      window.PHARE.orienteur.reset();
  }

  function snapshot(s) {
    return {
      screen: s.screen,
      params: s.params || {},
      stack: s.stack.slice(),
    };
  }

  function historyWrite(mode, state) {
    try {
      if (mode === "push" && typeof history.pushState === "function")
        history.pushState(state, "", location.pathname + location.search);
      else if (typeof history.replaceState === "function")
        history.replaceState(state, "", location.pathname + location.search);
    } catch (e) {
      /* file:// ou mode restreint : la navigation interne reste valable. */
    }
  }

  function go(screen, params) {
    var s = window.PHARE.store.state;
    var prev = s.screen;
    if (s.screen && s.screen !== "neutral") {
      if (isSensitive(s.screen)) {
        /* ne pas empiler l'écran sensible : la pile garde l'écran précédent */
      } else {
        s.stack.push({ screen: s.screen, params: s.params || {} });
      }
    }
    s.screen = screen;
    s.params = params || {};
    leaveOri(prev, screen);
    paint();
    /* D.2 : un écran sensible s'ouvre avec replace, jamais avec push. */
    historyWrite(isSensitive(screen) ? "replace" : "push", snapshot(s));
  }

  function replace(screen, params) {
    var s = window.PHARE.store.state;
    var prev = s.screen;
    s.screen = screen;
    s.params = params || {};
    leaveOri(prev, screen);
    paint();
    historyWrite("replace", snapshot(s));
  }

  function back() {
    var s = window.PHARE.store.state;
    if (!s.stack.length) {
      go("home");
      return;
    }
    var prev = s.stack.pop();
    var from = s.screen;
    s.screen = prev.screen;
    s.params = prev.params || {};
    leaveOri(from, s.screen);
    paint();
    historyWrite("replace", snapshot(s));
  }

  function reset(screen, params) {
    var s = window.PHARE.store.state;
    var prev = s.screen;
    s.stack = [];
    s.screen = screen;
    s.params = params || {};
    leaveOri(prev, screen);
    paint();
    historyWrite("replace", snapshot(s));
  }

  /* Bouton retour du navigateur : on restaure l'écran enregistré, jamais
     un écran sensible (ils ne sont pas empilés dans l'historique). */
  if (typeof window.addEventListener === "function")
    window.addEventListener("popstate", function (e) {
      var st = e.state;
      if (!st || !st.screen || isSensitive(st.screen)) return;
      var s = window.PHARE.store.state;
      var prev = s.screen;
      s.screen = st.screen;
      s.params = st.params || {};
      s.stack = (st.stack || []).slice();
      leaveOri(prev, s.screen);
      paint();
    });

  window.PHARE = window.PHARE || {};
  window.PHARE.router = {
    go: go,
    replace: replace,
    back: back,
    reset: reset,
    isSensitive: isSensitive,
  };
})();
