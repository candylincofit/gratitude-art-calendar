// 離線快取：第一次打開就把頁面、資料與所有畫作存起來，之後沒網路也能看。
// 改了任何檔案（新增畫作、改文字）記得把 VERSION 加一，手機才會換成新版。
const VERSION = 'v2';
const CACHE = `gratitude-${VERSION}`;
const FILES = ["./", "index.html", "data.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "img/adam.jpg", "img/almond.jpg", "img/ambassadors.jpg", "img/arnolfini.jpg", "img/athens.jpg", "img/babel.jpg", "img/ballet.jpg", "img/bath.jpg", "img/bedroom.jpg", "img/bierstadtyos.jpg", "img/boating.jpg", "img/cafe.jpg", "img/carnation.jpg", "img/cradle.jpg", "img/delft.jpg", "img/earlyspring.jpg", "img/folies.jpg", "img/fuji.jpg", "img/galette.jpg", "img/gleaners.jpg", "img/gothic.jpg", "img/harvesters.jpg", "img/haywain.jpg", "img/hunters.jpg", "img/impression.jpg", "img/irises.jpg", "img/jatte.jpg", "img/kiss.jpg", "img/lacemaker.jpg", "img/liberty.jpg", "img/lilies.jpg", "img/magpie.jpg", "img/meninas.jpg", "img/milkmaid.jpg", "img/mona.jpg", "img/mucha.jpg", "img/nightwatch.jpg", "img/oxbow.jpg", "img/parasol.jpg", "img/pearl.jpg", "img/poppies.jpg", "img/prodigal.jpg", "img/rainsteam.jpg", "img/rainy.jpg", "img/rhone.jpg", "img/scream.jpg", "img/sierra.jpg", "img/starry.jpg", "img/stgeorges.jpg", "img/street.jpg", "img/sunflowers.jpg", "img/supper.jpg", "img/swing.jpg", "img/temeraire.jpg", "img/travelers.jpg", "img/venus.jpg", "img/vgself.jpg", "img/wanderer.jpg", "img/wave.jpg", "img/wheatcrows.jpg", "img/whistler.jpg"];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

// 頁面與資料：先拿網路上的新版，沒網路才用快取；圖片與字型：先用快取
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const isPage = request.mode === 'navigate' || url.pathname.endsWith('.js') || url.pathname.endsWith('.webmanifest');
  if (isPage && url.origin === location.origin) {
    event.respondWith(
      fetch(request)
        .then((response) => { const copy = response.clone(); caches.open(CACHE).then((cache) => cache.put(request, copy)); return response; })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('index.html')))
    );
    return;
  }
  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request).then((response) => {
      if (response.ok || response.type === 'opaque') { const copy = response.clone(); caches.open(CACHE).then((cache) => cache.put(request, copy)); }
      return response;
    }))
  );
});
