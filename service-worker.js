// Retire the Hexo worker for returning visitors. The new site has no offline cache.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));

self.addEventListener('activate', event => {
  event.waitUntil(Promise.all([
    caches.delete('sw-precache-v3--' + self.registration.scope),
    self.registration.unregister()
  ]));
});
