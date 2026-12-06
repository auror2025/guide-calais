var CACHE = "calais-v6";
var FILES = [
  "./",
  "./index.html",
  "./style.css",
  "./data.js",
  "./alerts.js",
  "./app.js",
  "./manifest.json",
  "./icon.svg",
  "./icon-maskable.svg",
  "./icon-mono.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png",
  "./phare-icon.png",
];
self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return c.addAll(FILES);
    }),
  );
  self.skipWaiting();
});
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys
          .filter(function (k) {
            return k !== CACHE;
          })
          .map(function (k) {
            return caches.delete(k);
          }),
      );
    }),
  );
  self.clients.claim();
});
self.addEventListener("fetch", function (e) {
  e.respondWith(
    caches.match(e.request).then(function (cached) {
      var net = fetch(e.request)
        .then(function (res) {
          if (res && res.status === 200 && e.request.method === "GET") {
            var clone = res.clone();
            caches.open(CACHE).then(function (c) {
              c.put(e.request, clone);
            });
          }
          return res;
        })
        .catch(function () {
          return cached;
        });
      return cached || net;
    }),
  );
});
