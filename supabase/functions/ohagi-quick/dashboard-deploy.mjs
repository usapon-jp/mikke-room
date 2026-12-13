"use strict";
(() => {
  const normalize = v => typeof v === "string" ? v.normalize("NFKC").replace(/[\u200B-\u200D\u2060\uFEFF]/g, "").trim() : "";
  const secret = /パス[\s\W_]*(?:ワード|コード)|暗証番号|認証コード|合言葉|秘密鍵|復旧コード|マイナンバー|クレジットカード|カード番号|(?:api|access|refresh|private)[\W_]*(?:key|token|キー)|bearer|password|passcode|credential|AIza[\w-]{8,}|sk[-_][\w-]{8,}|gh[pousr]_[\w]+|sb_secret_[\w-]+|eyJ[\w-]+\.[\w-]+|-----BEGIN|\b\d{6}\b/i;
  const personal = /[A-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[A-Z0-9.-]+\.[A-Z]{2,}|(?:〒\s*\d{3}\s*-?\s*\d{4}|\b\d{3}-\d{4}\b)|(?:\+81[\s().ー－—−‐‑-]*|0)(?:[\s().ー－—−‐‑-]*\d){9,10}(?!\d)|\b(?:\d[ -]?){12,18}\d\b|(?:住\s*所|氏\s*名|本\s*名|学校名|電話番号|連絡先|生年月日|メールアドレス|宛名|お届け先|配送先|注文番号)\s*[:：=]|(?:都|道|府|県|市|区|郡|町|村)[^\s、。]{0,22}\d{1,4}(?:丁目|番地|[-―])|[一-龯ぁ-んァ-ヶ]{2,}(?:小学校|中学校|高等学校|保育園|幼稚園)|(?:私|わたし|ぼく|僕|娘|息子|母|父|夫|妻|子ども|家族)(?:の)?(?:名前|学校|住所)|(?:娘|息子|子ども|旦那|夫|妻|母|父|家族)(?:の|が|は|に|と)[^。\n]{0,22}(?:ちゃん|くん|さん|先生|小学校|中学校|高校|住所|電話|受験|病院|通って)/i;
  function check(v) {
    const q = normalize(v);
    if (secret.test(q)) return "secret";
    if (personal.test(q)) return "personal";
    // URLs with query parameters/credentials can carry private tokens.
    if (/https?:\/\/[^\s<>"'。]+[?@#][^\s<>"'。]*/i.test(q)) return "personal";
    if (/^(?:https?:\/\/)?[^\s]+\.(?:google\.com|googleusercontent\.com)\/(?:file|drive|document|spreadsheets)\//i.test(q)) return "personal";
    return "";
  }
  function decide({text, mode, isPrivate, hasFiles, task}) {
    const q=normalize(text);
    if (/^ここから内緒の話(?:です|だよ)?(?=$|[\s。!、:])/.test(q)) return "lock";
    if (/^内緒の話おしまい[。!]*$/.test(q) && isPrivate) return "unlock";
    if (isPrivate) return "private";
    if (check(q)==="secret") return "secret";
    if (mode==="mac" || task) return "mac";
    if (hasFiles) return "attachment";
    return check(q) || (q ? "gemini" : "empty");
  }
  globalThis.ohagiRoute=Object.freeze({check,decide,normalize});
})();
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

Deno.serve(makeHandler({ env: name => Deno.env.get(name) }));
