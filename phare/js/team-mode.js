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
    var t = window.PHARE.i18n.t;
    return [
      t("teamQ1"),
      t("teamQ2"),
      t("teamQ3"),
      t("teamQ4"),
      t("teamQ5"),
      t("teamQ6"),
      t("teamQ7"),
    ];
  }

  function exportText() {
    var t = window.PHARE.i18n.t;
    var lines = [];
    lines.push("PHARE " + window.PHARE.version.appVersion);
    lines.push(
      t("teamExpPublished") + " : " + window.PHARE.version.publishedAt,
    );
    lines.push("");
    lines.push(t("teamExpRecheck"));
    toRecheck().forEach(function (m) {
      lines.push("- " + m.id + " " + (m.title.fr || ""));
    });
    lines.push("");
    lines.push(t("teamExpStale"));
    stale().forEach(function (p) {
      lines.push(
        "- " + p.id + " " + (p.name || "") + " (" + p.verifiedAt + ")",
      );
    });
    lines.push("");
    lines.push(t("teamExpJournal"));
    invalidModules().forEach(function (m) {
      lines.push("- " + (m.id || t("teamNoId")));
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
