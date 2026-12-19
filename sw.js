const CACHE_NAME = "cs336-shell-v119";
const APP_SHELL = [
  "./",
  "./index.html",
  "./attention-explainer.html",
  "./assets/attention-explainer/manifest.js",
  "./i18n-en.js?v=119",
  "./config.js",
  "./manifest.webmanifest",
  "./vendor/supabase.js",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-512-maskable.png"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith("cs336-shell-") && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if (event.request.mode === "navigate") {
    const cacheTarget = url.pathname.endsWith("/attention-explainer.html")
      ? "./attention-explainer.html"
      : "./index.html";
    event.respondWith(
      fetch(event.request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(cacheTarget, copy));
          }
          return response;
        })
        .catch(() => caches.match(cacheTarget))
    );
    return;
  }

  // Deployment configuration can change independently of the app shell.
  // Prefer the network so installed iOS/iPadOS apps do not keep stale keys.
  if (url.pathname.endsWith("/config.js")) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Let audio media stream directly so HTTP Range seeking stays reliable.
  if (url.pathname.endsWith(".mp3")) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
