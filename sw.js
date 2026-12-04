const CACHE_NAME = "nhw-5biomi-v157-diorama3";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./nhw-core.js",
  "./nhw-art.js",
  "./nhw-ui.js",
  "./nhw-diorama-skin.js",
  "./nhw-audio.js",
  "./nhw-art.css",
  "./manifest.json",
  "./assets/art/atlas-manifest.json",
  "./assets/art/atlas-ui.png",
  "./assets/art/atlas-creatures.png",
  "./assets/art/atlas-world.png",
  "./assets/art/atlas-kaos.png",
  "./icon-192.svg",
  "./icon-512.svg"
];

function isCacheableResponse(res) {
  return !!(res && res.status === 200 && res.type === "basic");
}

function fetchWithTimeout(request, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(request, { cache: "no-cache", signal: controller.signal })
    .finally(() => clearTimeout(timer));
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.all(
        CORE_ASSETS.map(async (url) => {
          const req = new Request(url, { cache: "reload" });
          const res = await fetch(req);
          if (!isCacheableResponse(res)) {
            throw new Error("Core asset non cacheabile: " + url);
          }
          await cache.put(url, res);
        })
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  if (event.request.mode === "navigate") {
    event.respondWith(
      fetchWithTimeout(event.request, 1500)
        .then((response) => {
          if (isCacheableResponse(response)) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put("./index.html", copy);
            }).catch(() => {});
          }
          return response;
        })
        .catch(() => {
          return caches.match(event.request, { ignoreSearch: true }).then((cached) => {
            return cached || caches.match("./index.html", { ignoreSearch: true }) || Response.error();
          });
        })
    );
    return;
  }

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;
      return fetch(event.request).then((response) => {
        if (isCacheableResponse(response)) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, copy);
          }).catch(() => {});
        }
        return response;
      }).catch(() => Response.error());
    })
  );
});