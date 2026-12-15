// sw.js - Offline Field Cache for NRCS Conservation Field Guide
var CACHE_NAME = "nrcs-tafa-v281";
var ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./data-resource-concerns.js",
  "./data-practices.js",
  "./data-capp.js",
  "./data-cppe.js",
  "./data-payment-schedules.js",
  "./data-flowcharts.js",
  "./rates-config.js",
  "./data-scenarios.js",
  "./app.js",
  "./manifest.json"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function (event) {
  if (event.request.url.indexOf("sw.js") !== -1) return;
  event.respondWith(
    fetch(event.request)
      .then(function (response) {
        var copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(event.request, copy);
        });
        return response;
      })
      .catch(function () {
        return caches.match(event.request);
      })
  );
});
