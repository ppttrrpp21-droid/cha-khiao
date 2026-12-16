// ทำให้ติดตั้งเป็นแอปได้ + เล่นออฟไลน์ได้ (ดึงเวอร์ชันใหม่จากเน็ตก่อนเสมอ)
const CACHE = "chakhiao-v2";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match("/")))
  );
});