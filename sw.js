// Old Pay Planner worker: the app now lives in app/. This clears the old cache and removes itself.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^payplanner-v/.test(x)).map(x=>caches.delete(x)))).then(()=>self.registration.unregister()));});
