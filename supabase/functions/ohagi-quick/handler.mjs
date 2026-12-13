import "../../../kinako/ohagi-route.js";
const URL = "https://generativelanguage.googleapis.com/v1beta/interactions";
const UUID = /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i;
export function makeHandler({ env, request = fetch }) {
  return async req => {
    const origin = req.headers.get("origin");
    const expected = env("OHAGI_WEB_ORIGIN");
    const headers = {
      "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "vary": "Origin",
      "access-control-allow-headers": "authorization, apikey, content-type, x-client-info, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
      "access-control-allow-methods": "POST, OPTIONS",
    };
    const out = (status, value) => new Response(JSON.stringify(value), { status, headers });
    if (!expected || origin !== expected) return out(403, { error: "origin" });
    headers["access-control-allow-origin"] = expected;
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (req.method !== "POST") return out(405, { error: "method" });
    if (env("OHAGI_FREE_ENABLED") !== "1") return out(503, { error: "disabled" });
    const owner = env("OHAGI_OWNER_UID"), base = env("SUPABASE_URL"), anon = env("SUPABASE_ANON_KEY");
    const auth = req.headers.get("authorization");
    if (!owner || !UUID.test(owner) || !base || !anon || !auth?.startsWith("Bearer ")) return out(401, { error: "sign-in" });
    if (!req.headers.get("content-type")?.startsWith("application/json")) return out(415, { error: "format" });
    try {
      const r = await request(new globalThis.URL("/auth/v1/user", base), {
        headers: { authorization: auth, apikey: anon }, redirect: "error", signal: AbortSignal.timeout(6000),
      });
      if (!r.ok || (await r.json()).id !== owner) return out(403, { error: "account" });
      // Bounded body: reject all extra fields and ensure payload is just a template id.
      const body = req.body?.getReader();
      if (!body) return out(400, { error: "request" });
      let len = 0, raw = "", dec = new TextDecoder("utf-8", { fatal: true });
      while (true) {
        const { value, done } = await body.read();
        if (done) break;
        len += value.byteLength;
        if (len > 26000) { await body.cancel(); return out(413, { error: "size" }); }
        raw += dec.decode(value, { stream: true });
      }
      let bodyJson;
      try { bodyJson = JSON.parse(raw + dec.decode()); } catch { return out(400, { error: "request" }); }
      const text = bodyJson?.text;
      if (!bodyJson || typeof bodyJson !== "object" || Object.keys(bodyJson).length !== 1 ||
          typeof text !== "string" || !text.trim() || text.length > 4000) return out(400, { error: "request" });
      const decision = globalThis.ohagiRoute.decide({ text, mode: "gemini" });
      if (decision !== "gemini") return out(422, { error: "private" });
      const key = env("OHAGI_GEMINI_API_KEY"), model = env("OHAGI_GEMINI_MODEL");
      if (!key || !/^gemini-[a-z0-9-]{2,80}$/.test(model || "")) return out(503, { error: "setup" });
      const upstream = await request(URL, {
        method: "POST", redirect: "error", signal: AbortSignal.timeout(15000),
        headers: { "content-type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          model, input: text, store: false,
          system_instruction: "あなたはおはぎ。親しみやすい短めの日本語で答える。現在の質問だけが届く。前の会話や個人情報を推測しない。外部の検索・操作をしたとは言わない。",
          generation_config: { max_output_tokens: 1000, thinking_level: "low" },
        }),
      });
      if (!upstream.ok) return out(502, { error: "gemini" });
      const value = await upstream.json();
      const reply = (value.steps || []).filter(s => s.type === "model_output")
        .flatMap(s => s.content || []).filter(p => p.type === "text" && typeof p.text === "string")
        .map(p => p.text).join("\n").trim();
      if (!reply) return out(502, { error: "gemini" });
      const u = value.usage || {};
      return out(200, { reply, usage: Object.fromEntries(
        ["total_input_tokens", "total_output_tokens", "total_thought_tokens", "total_cached_tokens"]
          .filter(k => Number.isSafeInteger(u[k]) && u[k] >= 0).map(k => [k, u[k]])) });
    } catch {
      return out(502, { error: "unavailable" });
    }
  };
}
