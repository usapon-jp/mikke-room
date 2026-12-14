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

/* Same-origin Android share target. Keep transcripts in memory, never in a URL or cache. */
const watchDrafts = new Map();
const watchScope = new URL(self.registration.scope);
const watchTarget = new URL('receive-watch-voice', watchScope);
const watchTTL = 60_000;

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'POST' || request.url !== watchTarget.href) return;
  event.respondWith((async () => {
    const redirect = target => Response.redirect(target.href, 303);
    const home = new URL(watchScope);
    home.searchParams.set('ohagi', '1');
    try {
      if (request.mode !== 'navigate' || ['cross-site', 'same-site'].includes(request.headers.get('sec-fetch-site')) || !request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')) return redirect(home);
      const body = await request.text();
      if (body.length > 100_000) return redirect(home);
      const params = new URLSearchParams(body);
      const [key] = params.keys();
      if (params.size !== 1 || key !== 'watchVoice') return redirect(home);
      const parts = /^mikke-watch-v1:([a-zA-Z0-9-]{36}):([\s\S]+)$/.exec(params.get('watchVoice') || '');
      if (!parts || !parts[2].trim() || parts[2].length > 4000) return redirect(home);
      for (const [nonce, draft] of watchDrafts) if (draft.expiry <= Date.now()) watchDrafts.delete(nonce);
      if (watchDrafts.size >= 4) return redirect(home);
      const nonce = crypto.randomUUID();
      // Bind to the exact resulting client when available, otherwise fail closed.
      if (!event.resultingClientId) return redirect(home);
      watchDrafts.set(nonce, {text: parts[2].trim(), client: event.resultingClientId, expiry: Date.now() + watchTTL});
      home.searchParams.set('m5draft', nonce);
      return redirect(home);
    } catch { return redirect(home); }
  })());
});
self.addEventListener('message', event => {
  if (event.data?.type !== 'consume-watch-draft' || !event.ports?.[0] || typeof event.source?.url !== 'string') return;
  const port = event.ports[0];
  const source = new URL(event.source.url);
  const nonce = event.data.nonce;
  const draft = watchDrafts.get(nonce);
  if (!draft || draft.client !== event.source.id || source.origin !== watchScope.origin || source.pathname !== watchScope.pathname) {
    port.postMessage(null); return;
  }
  watchDrafts.delete(nonce);
  port.postMessage(draft.expiry > Date.now() ? {text:draft.text} : null);
});
