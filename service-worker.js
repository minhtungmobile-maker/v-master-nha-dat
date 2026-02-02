const CACHE = "v-master-v1";
const FILES = [
  "index.html",
  "dich-vu.html",
  "quy-trinh.html",
  "bang-gia.html",
  "tiep-nhan-ho-so.html",
  "lien-he.html",
  "offline.html"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});

self.addEventListener("fetch", e => {
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request).then(r => r || caches.match("offline.html")))
  );
});
