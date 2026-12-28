/* RedImpulso PWA: no almacena perfiles, sesiones, mensajes ni publicaciones. */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || request.mode !== "navigate" ||
      !request.url.startsWith(self.registration.scope)) return;
  // Siempre usa la red cuando está disponible; así no se congela el index antiguo.
  event.respondWith(fetch(request).catch(() => new Response(
    '<!doctype html><html lang="es-AR"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#14234b"><title>RedImpulso · Sin conexión</title><style>body{font:16px system-ui,sans-serif;margin:0;background:#f5f7fb;color:#14234b;display:grid;min-height:100vh;place-items:center;padding:24px;box-sizing:border-box}main{max-width:420px;background:#fff;border:1px solid #e5eaf2;border-radius:20px;padding:28px;text-align:center}h1{font-size:24px;margin:0 0 12px}p{color:#68748a;line-height:1.6}a{display:inline-block;background:#3569d4;color:white;text-decoration:none;padding:12px 24px;border-radius:11px;font-weight:750}</style><main><h1>RedImpulso</h1><p>No pudimos conectar. Revisá tu conexión para acceder a tus publicaciones y mensajes.</p><a href="">Reintentar</a></main></html>',
    {status:503, headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}}
  )));
});
