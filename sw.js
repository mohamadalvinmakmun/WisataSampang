/* Service Worker — Wisata Sampang
   Strategi:
   - Halaman HTML  : network-first -> cache -> halaman offline
   - CSS/JS/ikon   : stale-while-revalidate (cepat, tetap segar)
   - CDN (FA/Font) : stale-while-revalidate
   - Gambar luar   : hanya disimpan bila respons "ok" (CORS); gambar opaque TIDAK disimpan
                     (menghindari pembengkakan kuota penyimpanan)
   Naikkan VERSION setiap kali ada perubahan besar agar cache lama dibersihkan. */
const VERSION = 'v3.5.0';
const CORE = `ws-core-${VERSION}`;
const PAGES = `ws-pages-${VERSION}`;
const ASSETS = `ws-assets-${VERSION}`;
const IMGS = `ws-img-${VERSION}`;
const IMG_LIMIT = 40;

const PRECACHE_CORE = ["./", "index.html", "offline.html", "style.css", "script.js", "manifest.webmanifest", "assets/icons/icon-192.png", "assets/icons/icon-512.png", "assets/icons/favicon.svg", "assets/icons/apple-touch-icon.png"];
const PRECACHE_PAGES = ["kuliner/bebeksinjay.html", "kuliner/kueladrang.html", "kuliner/lenolen.html", "kuliner/lontongcampur.html", "kuliner/nasikobel.html", "kuliner/nasiserpang.html", "kuliner/satemadura.html", "kuliner/sotomadura.html", "sejarah/astatinggi.html", "sejarah/makampangerantjakraningrat.html", "sejarah/makamratuibu.html", "sejarah/masjidjamisampang.html", "sejarah/monumenperjuangan.html", "sejarah/rumahadatmadura.html", "sejarah/situsbabarantrunojoyo.html", "sejarah/wamassampang.html", "wisata/airterjuntoroan.html", "wisata/aluntrunjoyo.html", "wisata/baharigiliketapang.html", "wisata/bukitjaddih.html", "wisata/goalebar.html", "wisata/pantaicamplong.html", "wisata/pulaumandangin.html", "wisata/sampangwaterpark.html"];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const core = await caches.open(CORE);
    await Promise.allSettled(PRECACHE_CORE.map((u) => core.add(u)));
    const pages = await caches.open(PAGES);
    await Promise.allSettled(PRECACHE_PAGES.map((u) => pages.add(u)));
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keep = [CORE, PAGES, ASSETS, IMGS];
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('ws-') && !keep.includes(k)).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

async function trimCache(name, max) {
  const cache = await caches.open(name);
  const keys = await cache.keys();
  if (keys.length > max) await Promise.all(keys.slice(0, keys.length - max).map((k) => cache.delete(k)));
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  const network = fetch(request).then((res) => {
    if (res && (res.ok || res.type === 'opaque')) cache.put(request, res.clone()).catch(() => {});
    return res;
  }).catch(() => null);
  return cached || (await network) || Response.error();
}

async function networkFirstPage(request) {
  const cache = await caches.open(PAGES);
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 4000);
  try {
    const res = await fetch(request, { signal: ctrl.signal });
    clearTimeout(timer);
    if (res && res.ok) cache.put(request, res.clone()).catch(() => {});
    return res;
  } catch (err) {
    clearTimeout(timer);
    const cached = (await cache.match(request, { ignoreSearch: true })) || (await caches.match(request, { ignoreSearch: true }));
    if (cached) return cached;
    const offline = await caches.match('offline.html');
    return offline || new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } });
  }
}

async function imageCacheFirst(request) {
  const cache = await caches.open(IMGS);
  const cached = await cache.match(request);
  if (cached) return cached;
  try {
    const res = await fetch(request);
    if (res && res.ok && res.type !== 'opaque') {
      cache.put(request, res.clone()).then(() => trimCache(IMGS, IMG_LIMIT)).catch(() => {});
    }
    return res;
  } catch (err) {
    return Response.error();
  }
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.endsWith('open-meteo.com')) return; // cuaca selalu live

  if (req.mode === 'navigate') { event.respondWith(networkFirstPage(req)); return; }

  const sameOrigin = url.origin === self.location.origin;
  if (sameOrigin) { event.respondWith(staleWhileRevalidate(req, ASSETS)); return; }

  if (['cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'].includes(url.hostname)) {
    event.respondWith(staleWhileRevalidate(req, ASSETS));
    return;
  }
  if (req.destination === 'image') { event.respondWith(imageCacheFirst(req)); }
});
