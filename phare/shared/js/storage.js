/* Socle commun — stockage local préfixé, sans donnée nominative.
   Clés autorisées : phare.lang, phare.textScale, phare.theme, phare.docs,
   phare.seenWelcome, phare.lastVersionSeen. */
(function () {
  "use strict";

  var PREFIX = "phare.";
  var ALLOWED = [
    "phare.lang",
    "phare.textScale",
    "phare.theme",
    "phare.docs",
    "phare.seenWelcome",
    "phare.lastVersionSeen",
  ];

  function safe(fn, fallback) {
    try {
      return fn();
    } catch (e) {
      return fallback;
    }
  }

  function get(key) {
    return safe(function () {
      return localStorage.getItem(PREFIX + key);
    }, null);
  }

  function set(key, value) {
    safe(function () {
      localStorage.setItem(PREFIX + key, String(value));
    });
  }

  function remove(key) {
    safe(function () {
      localStorage.removeItem(PREFIX + key);
    });
  }

  function getJSON(key, fallback) {
    var raw = get(key);
    if (raw == null) return fallback;
    return safe(function () {
      return JSON.parse(raw);
    }, fallback);
  }

  function setJSON(key, value) {
    set(key, JSON.stringify(value));
  }

  function keys() {
    var out = [];
    safe(function () {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(PREFIX) === 0) out.push(k);
      }
    });
    return out;
  }

  /* wipeAll supprime toutes les clés phare.* sans désinstaller le service worker. */
  function wipeAll() {
    keys().forEach(function (k) {
      safe(function () {
        localStorage.removeItem(k);
      });
    });
  }

  window.PHARE = window.PHARE || {};
  window.PHARE.storage = {
    prefix: PREFIX,
    allowed: ALLOWED,
    get: get,
    set: set,
    remove: remove,
    getJSON: getJSON,
    setJSON: setJSON,
    keys: keys,
    wipeAll: wipeAll,
  };
})();
