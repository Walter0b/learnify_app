// public/service-worker.js
const CACHE_NAME = 'learnify-static-v3';
const STATIC_ASSETS = [
    '/',              // SPA entry
    '/index.html',    // shell
    // add logos/fonts if they are stable URLs under / (not hashed)
];

// Install: pre-cache shell & take control ASAP
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
    );
    self.skipWaiting();
});

// Activate: clean old caches and claim pages
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((names) =>
            Promise.all(names.map((n) => (n !== CACHE_NAME ? caches.delete(n) : undefined)))
        )
    );
    self.clients.claim();
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;

    const url = new URL(req.url);

    if (url.origin !== self.location.origin) return;

    // Never handle API
    if (url.pathname.startsWith('/api')) return;

    const isNavigation =
        req.mode === 'navigate' ||
        (req.headers.get('accept') || '').includes('text/html');

    if (isNavigation) {
        event.respondWith(
            fetch(req).catch(() => caches.match('/index.html'))
        );
        return;
    }

    // Static assets: stale-while-revalidate
    event.respondWith(
        caches.match(req).then((cached) => {
            const fetchAndUpdate = fetch(req).then((res) => {
                if (res && res.ok && res.type === 'basic' && res.status === 200) {
                    const copy = res.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
                }
                return res;
            }).catch(() => cached); 

            return cached || fetchAndUpdate;
        })
    );
});
