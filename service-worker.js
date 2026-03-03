self.addEventListener("install", event => {
  event.waitUntil(
    caches.open("lifesystem").then(cache => {
      return cache.addAll([
        "index.html",
        "style.css",
        "script.js"
      ]);
    })
  );
});