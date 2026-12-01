const CACHE_NAME = "sketchy-v14-2";
const ASSETS = [
  "./", "./index.html", "./styles.css", "./i18n.css", "./assets/motion/motion.css",
  "./assets/noto-display-condensed-black.woff2", "./assets/jeton-mystere.webp", "./manifest.webmanifest",
  "./i18n-fr.js", "./i18n-en.js", "./i18n.js", "./words.js", "./words-en.js",
  "./words-en-food.js", "./words-en-objects.js", "./words-en-places.js",
  "./words-en-nature.js", "./words-en-culture.js", "./words-en-daily.js",
  "./game-core.js", "./game-flow.js", "./game-runtime.js", "./app.js"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(ASSETS);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const oldCaches = (await caches.keys()).filter(name =>
      name !== CACHE_NAME && /^(?:sketchy|undercover)-v\d/.test(name)
    );
    await Promise.all(oldCaches.map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || !request.url.startsWith(self.registration.scope)) return;

  event.respondWith(fetch(request).catch(async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    if (request.mode === "navigate") return (await cache.match("./index.html")) ?? Response.error();
    return Response.error();
  }));
});
