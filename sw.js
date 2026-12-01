// Service worker: guarda la app en la TV para que abra al instante.
// Los videos y las listas de canales NO se guardan (siempre se piden en vivo).
var VERSION = "canales-tv-v2";
var ARCHIVOS = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png",
                "https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(ARCHIVOS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var url = e.request.url;
  var esApp = ARCHIVOS.some(function (a) { return url === new URL(a, self.registration.scope).href; });
  if (!esApp || e.request.method !== "GET") return; // videos, listas, logos: directo a internet
  // La app: primero internet (para recibir actualizaciones), si no hay, la copia guardada
  e.respondWith(fetch(e.request).then(function (r) {
    var copia = r.clone();
    caches.open(VERSION).then(function (c) { c.put(e.request, copia); });
    return r;
  }).catch(function () { return caches.match(e.request); }));
});
