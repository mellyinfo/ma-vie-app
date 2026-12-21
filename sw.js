const CACHE = 'ma-vie-v2';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'spirituel.js', 'etudes.js', 'psycho.js', 'travail.js', 'growth.js', 'soin.js', 'dashboard.js', 'icon-192.png', 'icon-512.png', 'manifest.json', 'icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
});

// Réseau d'abord (pour voir tes modifications), cache si hors-ligne
self.addEventListener('fetch', e => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});