// 수업 타이머 오프라인 작동 파일 — 수정본을 올릴 때 VERSION 숫자를 올리세요.
const VERSION = 'v41';
const CACHE = 'class-timer-' + VERSION;
const FILES = ['./', './index.html', './manifest.webmanifest', './fonts/jua.css', './chunbong.png', './chunbong_full.png', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('class-timer-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// 글꼴 파일 등은 처음 쓸 때 저장해 두었다가 오프라인에서도 사용
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.pathname.endsWith('.apk')) return; // 설치 파일은 저장하지 않고 항상 새로 받음
  // 화면 파일(index.html)은 인터넷이 되면 항상 최신본을 먼저 받고, 오프라인이거나 3초 안에 다 받지 못하면 저장본을 씀
  if (u.origin === location.origin && (u.pathname.endsWith('/') || u.pathname.endsWith('/index.html'))) {
    const saved = () => caches.match(e.request, { ignoreSearch: true });
    const fresh = fetch(e.request, { cache: 'no-store' }).then(res => res && res.ok ? caches.open(CACHE).then(c => c.put(e.request, res.clone())).catch(() => {}).then(() => res) : res);
    e.waitUntil(fresh.catch(() => {})); // 늦게라도 받으면 저장해 두고 다음에 열 때 씀
    e.respondWith(Promise.race([
      fresh.then(res => res.ok ? res : saved().then(r => r || res), saved),
      new Promise(ok => setTimeout(ok, 3000)).then(saved).then(r => r || fresh)
    ]));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => {
    if (res && res.ok && new URL(e.request.url).origin === location.origin) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  })));
});
// 알림창의 버튼·알림 탭 처리
self.addEventListener('notificationclick', e => {
  const act = e.action; e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    if (act === 'toggle' || act === 'reset' || act === 'wavecancel') { cs.forEach(c => c.postMessage({ type: act })); if (!cs.length) return self.clients.openWindow('./'); return; }
    const c = cs[0]; if (c && c.focus) return c.focus(); return self.clients.openWindow('./');
  }));
});
