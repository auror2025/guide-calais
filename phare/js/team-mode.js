/* PHARE — mode équipe. Code en clair : il ne protège rien, aucune donnée sensible. */
(function () {
  "use strict";
  var CODE = "2026";

  function check(code) {
    return String(code) === CODE;
  }

  function invalidModules() {
    return (window.PHARE.modules || []).filter(function (m) {
      return (
        !m.id ||
        !m.number ||
        !m.title ||
        !m.keyPhrase ||
        !m.know ||
        !m.canAsk ||
        !m.whoHelps ||
        !m.status ||
        !m.updatedAt
      );
    });
  }

  function visibleModules() {
    return (window.PHARE.modules || []).filter(function (m) {
      return m.status === "publie" || m.status === "a_reverifier";
    });
  }

  function toRecheck() {
    return visibleModules().filter(function (m) {
      return m.status === "a_reverifier";
    });
  }

  function stale() {
    return window.PHARE.freshness.stalePlaces(new Date());
  }

  function checklist() {
    return [
      "Est-ce que tu es en sécurité maintenant ?",
      "Est-ce que tu as moins de 18 ans ?",
      "Est-ce que tu es seul ?",
      "Est-ce que tu as besoin de dormir ce soir ?",
      "Est-ce que tu as besoin d'un médecin ?",
      "Est-ce que tu comprends le français ?",
      "Est-ce que tu veux voir tes droits dans ta langue ?",
    ];
  }

  function exportText() {
    var lines = [];
    lines.push("PHARE " + window.PHARE.version.appVersion);
    lines.push("Publication : " + window.PHARE.version.publishedAt);
    lines.push("");
    lines.push("Fiches à revérifier :");
    toRecheck().forEach(function (m) {
      lines.push("- " + m.id + " " + (m.title.fr || ""));
    });
    lines.push("");
    lines.push("Lieux non vérifiés depuis 90 jours :");
    stale().forEach(function (p) {
      lines.push(
        "- " + p.id + " " + (p.name || "") + " (" + p.verifiedAt + ")",
      );
    });
    lines.push("");
    lines.push("Journal des fiches invalides :");
    invalidModules().forEach(function (m) {
      lines.push("- " + (m.id || "sans id"));
    });
    return lines.join("\n");
  }

  window.PHARE = window.PHARE || {};
  window.PHARE.team = {
    code: CODE,
    check: check,
    invalidModules: invalidModules,
    visibleModules: visibleModules,
    toRecheck: toRecheck,
    stale: stale,
    checklist: checklist,
    exportText: exportText,
  };
})();
