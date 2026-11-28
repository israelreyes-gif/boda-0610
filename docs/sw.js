// Service worker: primero la red; si no hay conexión, la copia guardada.
const CACHE = "boda-v1";

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((claves) => Promise.all(claves.filter((c) => c.startsWith("boda-") && c !== CACHE).map((c) => caches.delete(c))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const { request } = e;
  // Solo los ficheros de la app; la API nunca se guarda.
  if (request.method !== "GET" || !request.url.startsWith(self.registration.scope)) return;
  e.respondWith(
    fetch(request, { cache: "no-cache" })
      .then((respuesta) => {
        if (respuesta.ok) {
          const copia = respuesta.clone();
          e.waitUntil(caches.open(CACHE).then((c) => c.put(request, copia)));
        }
        return respuesta;
      })
      .catch(async () => (await caches.match(request, { ignoreSearch: true })) || Response.error()),
  );
});
