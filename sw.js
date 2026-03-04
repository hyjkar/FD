const CACHE_NAME = 'hangar5-v1';
const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './manifest.json',
    './my-plane.png',
    './my-plane-nolandinggear.png',
    './a22.png',
    './sky_transparent.png',
    './mountain.png',
    './hangar5-music.mp3'
];

// Install the service worker and cache assets
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
});

// Serve cached assets when offline
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        }).catch(() => {
            // Fallback if offline and file isn't cached
            return new Response('Game offline and files not fully cached.');
        })
    );
});
