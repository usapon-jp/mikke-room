import test from "node:test";
import assert from "node:assert/strict";
import { makeHandler } from "../supabase/functions/ohagi-quick/handler.mjs";
const origin = "https://fixture.invalid", owner = "01234567-89ab-cdef-0123-456789abcdef";
const cfg = {
  OHAGI_WEB_ORIGIN: origin, OHAGI_FREE_ENABLED: "1", OHAGI_OWNER_UID: owner,
  SUPABASE_URL: "https://auth.fixture.invalid", SUPABASE_ANON_KEY: "fixture",
  OHAGI_GEMINI_API_KEY: "not-a-real-key", OHAGI_GEMINI_MODEL: "gemini-fixture",
};
const sample = "クリスマスのブラウザゲームを楽しそうに紹介する文を2案";
function harness(overrides = {}, uid = owner, upstreamStatus = 200) {
  const calls = [];
  const handler = makeHandler({ env: k => ({...cfg, ...overrides})[k], request: async (url, options) => {
    calls.push({ url: String(url), ...options });
    return String(url).includes("/auth/") ? Response.json({id:uid}) :
      Response.json({steps:[{type:"model_output",content:[{type:"text", text:"架空の返事"}]}],
        usage:{total_input_tokens:180,total_output_tokens:150,private:"must not copy"}},{status:upstreamStatus});
  } });
  const call = (body = JSON.stringify({text:sample}), headers = {}) => handler(new Request("https://edge.fixture.invalid", { method:"POST", body,
    headers:{ origin, authorization:"Bearer fake-session", "content-type":"application/json", ...headers } }));
  return { calls, call };
}
test("only the selected current message crosses to Gemini; returns usage counts", async () => {
  const h = harness(); const r = await h.call();
  assert.deepEqual(await r.json(), {reply:"架空の返事",usage:{total_input_tokens:180,total_output_tokens:150}});
  const [, upstream] = h.calls;
  assert.equal(upstream.url,"https://generativelanguage.googleapis.com/v1beta/interactions");
  const payload=JSON.parse(upstream.body);
  assert.equal(payload.input,sample);
  assert.equal(payload.store,false);
  assert.deepEqual(Object.keys(payload).sort(),["generation_config","input","model","store","system_instruction"]);
  assert.doesNotMatch(upstream.body,/fake-session|not-a-real-key|history|files/);
  assert.equal(upstream.headers["x-goog-api-key"],"not-a-real-key");
  assert.equal(upstream.headers.authorization,undefined);
  assert.equal(upstream.redirect,"error");
});
test("disabled, untrusted origin and no session refuse before forwarding", async () => {
  for (const [overrides, headers, want] of [[{OHAGI_FREE_ENABLED:"0"},{},503],[{}, {origin:"https://wrong.invalid"},403],[{}, {authorization:""},401]]) {
    const h=harness(overrides);
    assert.equal((await h.call(undefined,headers)).status,want);
    assert.equal(h.calls.length,0);
  }
});
test("another signed-in account cannot send", async () => {
  const h=harness({}, "11111111-1111-1111-1111-111111111111");
  assert.equal((await h.call()).status,403); assert.equal(h.calls.length,1);
});
test("extra fields, attachments, history, wrong payload sizes rejected", async () => {
  for (const object of [{id:2}, {text:sample,history:["fake"]}, {text:sample,files:["fake"]}, {text:" ".repeat(12)}, {text:"あ".repeat(4200)}, {text:"あ".repeat(10000)}, null, []]) {
    const h=harness(); assert.ok([400,413].includes((await h.call(JSON.stringify(object))).status)); assert.equal(h.calls.length,1);
  }
});
test("family, IDs, address, children, phone and credentials blocked both before network and at relay", async () => {
  const {decide}=globalThis.ohagiRoute;
  for(const text of [
    "架空市架空町1-1", "架空市架空町3丁目", "名前：ではなく 本名: 架空太郎", "架空第二小学校の先生に話して",
    "娘の名前はゆずです", "娘のゆずちゃんについて", "宛名：架空さん", "電話は０９０ー１２３４ー５６７８",
    "fake@example.invalid", "API キー: fake", "認証コード 123456", "ここから内緒の話。架空太郎",
    "https://example.invalid/public?auth=not-secret"
  ]) {
    assert.notEqual(decide({text,mode:"gemini"}),"gemini",text);
    const h=harness(); assert.equal((await h.call(JSON.stringify({text}))).status,422,text); assert.equal(h.calls.length,1);
  }
});
test("private lock, attachments, ordinary Mac and public topics stay distinct", () => {
  const {decide}=globalThis.ohagiRoute;
  assert.equal(decide({mode:"gemini",text:"ゲーム紹介の案",hasFiles:true}),"attachment");
  assert.equal(decide({mode:"mac",text:"APIキー: 架空abcdef"}),"secret");
  assert.equal(decide({mode:"gemini",text:"ここから内緒の話。架空太郎"}),"lock");
  assert.equal(decide({mode:"gemini",text:"ゲーム紹介の案",isPrivate:true,task:true}),"private");
  assert.equal(decide({mode:"gemini",text:"内緒の話おしまい",isPrivate:true}),"unlock");
  assert.equal(decide({mode:"mac",text:"いつもの会話"}),"mac");
  for (const text of [sample,"投稿の文章を考えて","https://usapon-jp.github.io/mikke-room/ を紹介して","学校向けの文房具を企画したい"]) {
    assert.equal(decide({mode:"gemini",text}),"gemini",text);
  }
});
test("upstream failure never retried or sent to Mac", async () => {
  const h=harness({},owner,500); assert.equal((await h.call()).status,502); assert.equal(h.calls.length,2);
});
