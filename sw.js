// Reemplaza al service worker de la versión anterior: borra lo guardado, se da de baja
// y lleva las pestañas abiertas a la nueva dirección. Así nadie se queda con la página vieja.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    var keys = await caches.keys();
    await Promise.all(keys.map(function (key) { return caches.delete(key); }));
    await self.registration.unregister();
    var windows = await self.clients.matchAll({ type: 'window' });
    windows.forEach(function (client) {
      var url = new URL(client.url);
      client.navigate('https://herxe-co.github.io' + url.pathname + url.search + url.hash).catch(function () {});
    });
  })());
});
