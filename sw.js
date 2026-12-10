// Minimal service worker: required by Chrome for installation.
// It does not cache anything, so the app always loads the current version.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
