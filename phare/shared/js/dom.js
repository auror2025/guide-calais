/* Socle commun — petites fonctions DOM sans dépendance. */
(function () {
  "use strict";

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c];
    });
  }

  function $(id) {
    return document.getElementById(id);
  }

  function each(list, fn) {
    Array.prototype.forEach.call(list || [], fn);
  }

  function on(root, type, fn) {
    if (root) root.addEventListener(type, fn);
  }

  window.PHARE = window.PHARE || {};
  window.PHARE.dom = { esc: esc, $: $, each: each, on: on };
})();
