// Plantilla del service worker. build.mjs reemplaza la versión y la lista de archivos y genera dist/sw.js.
//
// Estrategia:
//   - Al instalarse guarda todos los archivos del sitio.
//   - Páginas: primero la red, para que siempre se vea la versión publicada más reciente;
//     si no hay internet o tarda más de 3 segundos, se muestra la versión guardada.
//   - Resto de archivos del sitio: primero lo guardado; si no está, la red.
//   - Cada compilación nueva cambia la versión y borra la caché anterior. Si el visitante tenía
//     abierta una versión vieja, la página se recarga sola con la nueva (no tiene que hacer nada).
//   - Solo atiende las rutas del portafolio: otros proyectos publicados en el mismo dominio no se tocan.

const CACHE = 'portafolio-__VERSION__';
const PRECACHE = __PRECACHE__;
const ROOT = new URL('./', self.location).pathname;
const PRECACHE_PATHS = new Set(PRECACHE.map((path) => new URL(path, self.location).pathname));

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter((key) => key !== CACHE);
    await Promise.all(old.map((key) => caches.delete(key)));
    await self.clients.claim();
    // Había una versión anterior guardada: las pestañas abiertas se recargan con la nueva.
    // No se espera la recarga: esa navegación necesita que la activación ya haya terminado.
    if (old.length) {
      const windows = await self.clients.matchAll({ type: 'window' });
      windows.forEach((client) => client.navigate(client.url).catch(() => undefined));
    }
  })());
});

const NETWORK_TIMEOUT_MS = 3000;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const saveCopy = (request, response) => {
  if (response && response.ok) {
    const copy = response.clone();
    caches.open(CACHE).then((cache) => cache.put(request, copy));
  }
  return response;
};

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Solo se encarga del portafolio. Otras páginas del mismo dominio
  // (por ejemplo /propuesta-royal-kings/) van directo a la red, sin pasar por esta caché.
  const own = url.pathname === ROOT || url.pathname === `${ROOT}index.html` || PRECACHE_PATHS.has(url.pathname);
  if (!own) return;

  if (request.mode === 'navigate') {
    const network = fetch(request).then((response) => saveCopy('./', response));
    event.waitUntil(network.catch(() => undefined)); // aunque se muestre la guardada, la nueva queda lista
    event.respondWith((async () => {
      try {
        const fresh = await Promise.race([network, wait(NETWORK_TIMEOUT_MS)]);
        if (fresh) return fresh;
      } catch {
        // sin internet: se usa la versión guardada
      }
      return (await caches.match('./')) || network;
    })());
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request).then((response) => saveCopy(request, response))),
  );
});
