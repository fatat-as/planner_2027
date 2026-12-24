const C = 'planner-v1';
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    const k = r.clone(); caches.open(C).then(x => x.put(e.request, k)).catch(() => {}); return r;
  }).catch(() => caches.match(e.request)));
});
