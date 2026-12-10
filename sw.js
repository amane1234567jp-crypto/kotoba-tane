/* ことばのたね の ウェブ版は 2026-12-11 に おわった（アプリに なった）。
   前に ウェブ版を ひらいた 端末に のこっている この Service Worker は、次に 更新を たしかめたときに
   保存版（キャッシュ）を ぜんぶ けして、自分も 消える。 */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  try { for (const k of await caches.keys()) await caches.delete(k); } catch (err) { }
  await self.registration.unregister();
  try { for (const c of await self.clients.matchAll({ type: "window" })) c.navigate(c.url); } catch (err) { }
})()));
