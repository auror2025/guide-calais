/* PHARE - service worker. Cache versionné, une entrée par version publiée. */
var CACHE = "phare-v1-0-0";

var FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./shared/css/reset.css",
  "./css/tokens.css",
  "./css/base.css",
  "./css/components.css",
  "./css/screens.css",
  "./css/rtl.css",
  "./shared/js/storage.js",
  "./shared/js/dom.js",
  "./shared/data/cities.js",
  "./shared/data/categories.js",
  "./shared/data/emergency.js",
  "./shared/data/places.js",
  "./data/version.js",
  "./data/modules.js",
  "./data/cards.js",
  "./data/glossary.js",
  "./data/parcours.js",
  "./data/orienteur-rules.js",
  "./i18n/fr.js",
  "./i18n/en.js",
  "./i18n/ar.js",
  "./i18n/ps.js",
  "./i18n/prs.js",
  "./i18n/ti.js",
  "./js/store.js",
  "./js/i18n.js",
  "./js/freshness.js",
  "./js/render-place.js",
  "./js/render-card.js",
  "./js/render-module.js",
  "./js/orienteur.js",
  "./js/panic.js",
  "./js/team-mode.js",
  "./js/router.js",
  "./js/app.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/favicon-16.png",
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches
      .open(CACHE)
      .then(function (c) {
        return c.addAll(FILES).catch(function () {});
      })
      .then(function () {
        return self.skipWaiting();
      }),
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches
      .keys()
      .then(function (keys) {
        return Promise.all(
          keys.map(function (k) {
            if (k !== CACHE) return caches.delete(k);
          }),
        );
      })
      .then(function () {
        return self.clients.claim();
      }),
  );
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request).then(function (hit) {
      if (hit) return hit;
      return fetch(e.request)
        .then(function (res) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) {
            c.put(e.request, copy);
          });
          return res;
        })
        .catch(function () {
          if (e.request.mode === "navigate")
            return caches.match("./index.html");
        });
    }),
  );
});
