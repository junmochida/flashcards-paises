const CACHE_NAME = "flashcards-paises-v1";
const ARQUIVOS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(ARQUIVOS);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function(event) {
  event.waitUntil(
    caches.keys().then(function(nomes) {
      return Promise.all(
        nomes.map(function(nome) {
          if (nome !== CACHE_NAME) {
            return caches.delete(nome);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function(event) {
  if (event.request.method !== "GET") {
    return;
  }

  event.respondWith(
    caches.match(event.request).then(function(respostaSalva) {
      if (respostaSalva) {
        return respostaSalva;
      }

      return fetch(event.request).then(function(respostaDaInternet) {
        return respostaDaInternet;
      });
    })
  );
});
