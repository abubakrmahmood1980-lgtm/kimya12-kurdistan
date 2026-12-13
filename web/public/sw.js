/* Kimya 12 Kurdistan — 100% Offline-First Service Worker (iOS/iPadOS Safari PWA) */
const CACHE_NAME = 'kimya12-v1-offline';

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
];

async function precacheShellAndAssets(cache) {
  await Promise.allSettled(
    PRECACHE_URLS.map(async (url) => {
      try {
        const res = await fetch(url, { cache: 'no-cache' });
        if (res && res.ok) await cache.put(url, res.clone());
      } catch {}
    })
  );

  // Precache hashed JS, CSS, AND local Kurdish + KaTeX font files referenced inside CSS for instant Airplane Mode!
  try {
    const indexRes = await cache.match('./index.html');
    if (indexRes) {
      const html = await indexRes.text();
      const assetMatches = html.match(/(?:href|src)=["'](\.\/assets\/[^"']+)["']/g) || [];
      const assetUrls = Array.from(
        new Set(
          assetMatches
            .map((m) => {
              const inner = m.match(/["'](\.\/assets\/[^"']+)["']/);
              return inner ? inner[1] : null;
            })
            .filter(Boolean)
        )
      );

      const cssUrls = [];
      await Promise.allSettled(
        assetUrls.map(async (assetUrl) => {
          try {
            const res = await fetch(assetUrl);
            if (res && res.ok) {
              await cache.put(assetUrl, res.clone());
              if (assetUrl.endsWith('.css')) cssUrls.push(assetUrl);
            }
          } catch {}
        })
      );

      // Parse CSS for font files (Tajawal, NotoKufi, KaTeX woff2/ttf) and precache them too!
      for (const cssUrl of cssUrls) {
        try {
          const cssRes = await cache.match(cssUrl);
          if (!cssRes) continue;
          const cssText = await cssRes.text();
          const fontMatches = cssText.match(/url\(([^)]+\.(?:woff2|woff|ttf))\)/g) || [];
          const fontUrls = Array.from(
            new Set(
              fontMatches
                .map((m) => {
                  const inner = m.match(/url\(["']?([^"')]+)["']?\)/);
                  if (!inner) return null;
                  const p = inner[1];
                  if (p.startsWith('./')) return './assets/' + p.slice(2);
                  if (p.startsWith('../')) return './' + p.slice(3);
                  if (p.startsWith('assets/')) return './' + p;
                  return './assets/' + p;
                })
                .filter(Boolean)
            )
          );
          await Promise.allSettled(
            fontUrls.map(async (fontUrl) => {
              try {
                const res = await fetch(fontUrl);
                if (res && res.ok) await cache.put(fontUrl, res.clone());
              } catch {}
            })
          );
        } catch {}
      }
    }
  } catch {}
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => precacheShellAndAssets(cache))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((oldKey) => caches.delete(oldKey)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  // Strictly same-origin only (zero external requests)
  if (url.origin !== self.location.origin) return;

  const isNavigation =
    request.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('/index.html');

  if (isNavigation) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, clone.clone());
              cache.put('./index.html', clone);
            });
          }
          return response;
        })
        .catch(async () => {
          const cached =
            (await caches.match(request)) ||
            (await caches.match('./index.html')) ||
            (await caches.match('./'));
          return cached || Response.error();
        })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.ok && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
        }
        return response;
      });
    })
  );
});
