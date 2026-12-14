// My Truck Loads PWA worker. Never cache driver data, authenticated requests or cloud responses.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||request.mode!=='navigate'||new URL(request.url).origin!==self.location.origin)return;
  event.respondWith(fetch(request).catch(()=>new Response(
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>My Truck Loads - Offline</title><body style="font:16px system-ui;background:#171717;color:#fff;padding:24px;max-width:500px;margin:auto"><h1>My Truck Loads</h1><h2>You are offline</h2><p>Reconnect to the internet to open the load log. Your existing saved records have not been changed.</p><a style="color:#ffb5b5" href="/">Try again</a></body></html>',
    {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
  )));
});
