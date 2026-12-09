const CACHE = "todo-v7";
const FILES = [
    "./",
    "./manifest.json",
    "./css/style.css",
    "./css/all.min.css",
    "./js/script.js",
    "./icons/icon-192.png",
    "./icons/icon-512.png",
    "./webfonts/fa-solid-900.woff2",
    "./webfonts/fa-regular-400.woff2",
    "./fonts/Alyamama-Medium.ttf"

];

self.addEventListener("install", (e) => {
    e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
    self.skipWaiting();
});

self.addEventListener("activate", (e) => {
    e.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
        )
    );
});

self.addEventListener("fetch", (e) => {
    e.respondWith(
        caches.match(e.request, { ignoreSearch: true }).then((r) =>
            r || fetch(e.request).catch(() => caches.match("./"))
        )
    );
});