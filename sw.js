const CACHE = 'pendolapp-v3';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './data/nodes.js',
  './data/stops_coords.js',
  './data/operators/anm.js',
  './data/operators/eav.js',
  './data/operators/eav_bus.js',
  './data/operators/trenitalia.js',
  './data/operators/air_ce.js',
  './data/operators/air_bn.js',
  './data/operators/air_av.js',
  './data/operators/air_na.js',
  './data/operators/air_sa.js',
  './data/operators/ferrazza.js',
  './data/operators/eredi.js',
  './data/operators/angelino.js',
  './data/operators/atc.js',
  './data/operators/caputo.js',
  './data/operators/dimaio.js',
  './data/operators/busgo.js',
  './data/operators/atm_molise.js',
  './data/operators/community.js'
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(() => {}));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Network-first per HTML/JS/JSON così gli aggiornamenti orari arrivano subito, fallback cache offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const clone = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, clone)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
