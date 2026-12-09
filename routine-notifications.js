"use strict";

self.addEventListener("notificationclick", event => {
  event.notification.close();
  const scope = self.registration.scope;
  event.waitUntil((async () => {
    const windows = await clients.matchAll({ type: "window", includeUncontrolled: true });
    const app = windows.find(window => window.url.startsWith(scope));
    if (app) return app.focus();
    return clients.openWindow(scope);
  })());
});
