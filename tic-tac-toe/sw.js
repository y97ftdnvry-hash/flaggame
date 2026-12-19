// Dimensional Tic Tac Toe: always load the newest copy from the network.
// This folder's own worker overrides the Flag Quest offline cache for these pages.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
