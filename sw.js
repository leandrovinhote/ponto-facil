const CACHE = "ponto-facil-v1";

const ARQUIVOS = [
    "./",
    "./index.html",
    "./css/style.css",
    "./js/camera.js",
    "./js/gps.js",
    "./js/storage.js",
    "./js/script.js"
];

self.addEventListener("install", evento => {
    evento.waitUntil(
        caches.open(CACHE)
            .then(cache => cache.addAll(ARQUIVOS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", evento => {
    evento.waitUntil(
        caches.keys()
            .then(chaves => {
                return Promise.all(
                    chaves
                        .filter(chave => {
                            return chave.startsWith("ponto-facil-")
                                && chave !== CACHE;
                        })
                        .map(chave => caches.delete(chave))
                );
            })
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", evento => {
    if (evento.request.method !== "GET") {
        return;
    }

    evento.respondWith(
        caches.match(evento.request)
            .then(resposta => {
                return resposta || fetch(evento.request);
            })
    );
});