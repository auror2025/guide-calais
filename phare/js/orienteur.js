/* PHARE — orienteur « Ma situation ». Mémoire volatile seulement.
   Aucune sortie ne contient de verdict sur l'âge (garde-fou H-4). */
(function () {
  "use strict";

  var state = null;

  function start() {
    state = { step: 0, answers: {} };
    return state;
  }

  function current() {
    if (!state) start();
    return state;
  }

  function question() {
    var s = current();
    return window.PHARE.orienteurQuestions[s.step] || null;
  }

  function answer(value) {
    var s = current();
    var q = window.PHARE.orienteurQuestions[s.step];
    if (!q) return false;
    s.answers[q.id] = value;
    s.step++;
    return s.step < window.PHARE.orienteurQuestions.length;
  }

  function back() {
    var s = current();
    if (s.step > 0) s.step--;
    return s.step;
  }

  function done() {
    return current().step >= window.PHARE.orienteurQuestions.length;
  }

  function reset() {
    state = null;
  }

  function matches(when, answers) {
    var keys = Object.keys(when || {});
    for (var i = 0; i < keys.length; i++) {
      if (answers[keys[i]] !== when[keys[i]]) return false;
    }
    return true;
  }

  function results() {
    var answers = current().answers;
    var out = [];
    var seen = {};
    var rules = window.PHARE.orienteurRules || [];
    for (var r = 0; r < rules.length; r++) {
      if (!matches(rules[r].when, answers)) continue;
      var show = rules[r].show || [];
      for (var i = 0; i < show.length; i++) {
        var ref = show[i];
        var key = ref.kind + ":" + ref.id;
        if (seen[key]) continue;
        seen[key] = true;
        out.push(ref);
      }
    }
    return out;
  }

  window.PHARE = window.PHARE || {};
  window.PHARE.orienteur = {
    start: start,
    current: current,
    question: question,
    answer: answer,
    back: back,
    done: done,
    reset: reset,
    results: results,
  };
})();
