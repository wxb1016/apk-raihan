self.addEventListener("install", e => {
  e.waitUntil(caches.open("raihan-v1").then(c => c.addAll(["./", "./index.html", "./manifest.json"])));
});
self.addEventListener("fetch", e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js");
