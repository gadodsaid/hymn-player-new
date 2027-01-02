"use strict";
const CACHE = "hymn-player-v19";
const ASSETS = ["./", "index.html", "styles.css?v=19", "app.js?v=19", "library.json?v=19", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(ASSETS.map(a => c.add(a)))));
});
self.addEventListener("message", e => {
  if (e.data && (e.data.type === "SKIP_WAITING" || e.data === "SKIP_WAITING")) self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      if (res.ok && new URL(e.request.url).origin === location.origin)
        caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(async () => {
      const hit = await caches.match(e.request, {ignoreSearch: true});
      if (hit) return hit;
      if (e.request.mode === "navigate") {
        const shell = await caches.match("index.html", {ignoreSearch: true});
        if (shell) return shell;
      }
      return new Response("", {status: 504, statusText: "Offline"});
    })
  );
});
