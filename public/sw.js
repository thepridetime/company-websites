// The Pride Times - Service Worker for PWA Offline & Performance
// OLD (commented): const CACHE_NAME = "pridetime-cache-v1";
// NEW: bumped so every visitor drops the old cache and gets the fixed worker
const CACHE_NAME = "pridetime-cache-v4";
const STATIC_ASSETS = [
  "/",
  "/index.html",
  "/manifest.webmanifest",
  "/icons/favicon-32x32.png",
  "/icons/android-chrome-192x192.png",
  "/icons/android-chrome-512x512.png",
  "/icons/apple-touch-icon.png"
];

// Files the browser and crawlers must always get fresh from the server
// (never from cache, never replaced by index.html).
const BYPASS_PATHS = ["/ads.txt", "/robots.txt", "/sitemap.xml", "/sw.js"];

// NEW: always returns a real Response, so respondWith() never gets undefined.
// (This was the cause of "Failed to convert value to 'Response'".)
function offlineResponse() {
  return new Response("", { status: 503, statusText: "Offline" });
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch((err) => {
        console.warn("PWA pre-cache warning:", err);
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  // Never intercept requests on localhost / Vite dev server
  if (
    self.location.hostname === "localhost" ||
    self.location.hostname === "127.0.0.1"
  ) {
    return;
  }

  // Only handle GET requests
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);

  // Skip chrome-extension, Google Ads, Supabase and analytics requests
  if (
    url.origin !== self.location.origin ||
    url.pathname.startsWith("/api") ||
    url.hostname.includes("google") ||
    url.hostname.includes("supabase")
  ) {
    return;
  }

  // NEW: let ads.txt, robots.txt, sitemap.xml and sw.js go straight to the network
  if (BYPASS_PATHS.includes(url.pathname)) return;

  // Network-first strategy with cache fallback for pages and navigation
  if (event.request.mode === "navigate") {
    /* OLD (commented):
    event.respondWith(
      fetch(event.request)
        .catch(() => {
          return caches.match("/index.html") || caches.match(event.request);
        })
    );
    Problem: caches.match() returns a Promise (always truthy), so the "||"
    fallback never ran, and if nothing was cached the result was undefined.
    */
    // NEW:
    event.respondWith(
      fetch(event.request, { cache: "no-cache" })
        .then(async (response) => {
          if (response.status === 404 && !url.pathname.includes(".")) {
            const fallback = await fetch("/index.html", { cache: "no-cache" }).catch(() => null);
            if (fallback && fallback.ok) return fallback;
          }
          return response;
        })
        .catch(async () => {
          const cachedPage =
            (await caches.match(event.request)) ||
            (await caches.match("/index.html")) ||
            (await caches.match("/"));
          return cachedPage || offlineResponse();
        })
    );
    return;
  }

  // Cache-first for images, fonts, icons
  if (
    url.pathname.startsWith("/icons/") ||
    url.pathname.match(/\.(png|jpg|jpeg|svg|gif|webp|woff2?|ico)$/i)
  ) {
    /* OLD (commented):
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((response) => {
          if (!response || response.status !== 200 || response.type !== "basic") {
            return response;
          }
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
          return response;
        });
      })
    );
    Problem: if the network failed and nothing was cached, fetch() rejected
    with no fallback.
    */
    // NEW:
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request)
          .then((response) => {
            if (!response || response.status !== 200 || response.type !== "basic") {
              return response;
            }
            const responseToCache = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
            return response;
          })
          .catch(() => offlineResponse());
      })
    );
    return;
  }

  // Stale-while-revalidate for script and style bundles
  /* OLD (commented):
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const resClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, resClone);
          });
        }
        return networkResponse;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
  Problem: ".catch(() => cached)" returned undefined when nothing was cached
  and the network failed (for example when an ad blocker or the network
  blocked the request).
  */
  // NEW:
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const resClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, resClone);
            });
          }
          return networkResponse;
        })
        .catch(() => cached || offlineResponse());
      return cached || fetchPromise;
    })
  );
});