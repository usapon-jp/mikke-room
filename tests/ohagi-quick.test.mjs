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

const jpeg=Buffer.from([255,216,255,224,0,16,74,70,73,70,0,1]).toString("base64");
const mp4=Buffer.from([0,0,0,20,102,116,121,112,105,115,111,109,0,0,0,0,105,115,111,109]).toString("base64");
const groundOutput = {steps:[
  {type:"google_search_result",result:[{search_suggestions:'<div><a href="https://www.google.com/search?q=Live2D">Live2D</a></div>'}]},
  {type:"model_output",content:[{type:"text",text:"公式マニュアルに基づく案",annotations:[{type:"url_citation",url:"https://docs.live2d.com/",title:"公式"}]}]}
],usage:{total_input_tokens:7,total_output_tokens:9}};
function richer(results = []) {
  const calls=[];
  const handler=makeHandler({env:k=>({...cfg,OHAGI_SEARCH_ENABLED:"1"})[k],request:async (url,options)=>{
    if(String(url).includes("/auth/")) return Response.json({id:owner});
    calls.push(JSON.parse(options.body));
    return Response.json(results.shift()||{steps:[{type:"model_output",content:[{type:"text",text:"架空の読取結果"}]}],usage:{}});
  }});
  return {calls,send:obj=>handler(new Request("https://edge.fixture.invalid",{method:"POST",headers:{origin,authorization:"Bearer fake","content-type":"application/json"},body:JSON.stringify(obj)}))};
}
test("image and MP4 are inline to Gemini, with no lookup or stored file",async()=>{
  for(const [mime,data,type] of [["image/jpeg",jpeg,"image"],["video/mp4",mp4,"video"]]) {
    const r=richer();
    assert.equal((await r.send({text:sample,media:{mime,data}})).status,200);
    assert.deepEqual(r.calls[0].input,[{type:"text",text:sample},{type,mime_type:mime,data}]);
    assert.equal(r.calls[0].tools,undefined);
    assert.equal(r.calls[0].store,false);
  }
});
test("invalid formats, extra media fields, wrong signature and PII never forward",async()=>{
  for(const [text,media,want] of [[sample,{mime:"image/svg+xml",data:jpeg},415],[sample,{mime:"image/jpeg",data:mp4},415],
    [sample,{mime:"image/jpeg",data:jpeg,file:"secret"},415],["住所: 架空町", {mime:"image/jpeg",data:jpeg},422],
    [sample,{mime:"video/mp4",data:"A".repeat(5600000)},413]]) {
    const r=richer(); assert.equal((await r.send({text,media})).status,want); assert.equal(r.calls.length,0);
  }
});
test("research after a screenshot sends only short extracted public keywords to Google Search",async()=>{
  const r=richer([{steps:[{type:"model_output",content:[{type:"text",text:"検索語: Live2D 立ち絵 パーツ分け\n架空の読取"}]}],usage:{total_input_tokens:20}},
    groundOutput]);
  const response=await r.send({text:"これやりたい、調べて",media:{mime:"image/jpeg",data:jpeg},search:true});
  assert.equal(response.status,200); const b=await response.json();
  assert.equal(b.usage.total_input_tokens,27); assert.equal(b.grounding.sources[0].title,"公式");
  assert.equal(r.calls[0].tools,undefined);
  assert.match(r.calls[1].input,/Live2D/);
  assert.equal(typeof r.calls[1].input,"string");
  assert.doesNotMatch(JSON.stringify(r.calls[1]),new RegExp(jpeg.replace(/[+]/g,"\\+")));
  assert.deepEqual(r.calls[1].tools,[{type:"google_search"}]);
});
test("sensitive extracted query cannot start search",async()=>{
  const r=richer([{steps:[{type:"model_output",content:[{type:"text",text:"検索語: 架空小学校 娘\n架空の読取"}]}],usage:{}}]);
  const resp=await r.send({text:"これ調べて",media:{mime:"image/jpeg",data:jpeg},search:true});
  const answer=await resp.json();
  assert.equal(r.calls.length,1); assert.match(answer.reply,/検索はしていない/); assert.equal(answer.grounding,undefined);
});
test("text search requires grounding artifacts, not invented links",async()=>{
  const r=richer(); assert.equal((await r.send({text:"Live2Dの公式資料を調べて",search:true})).status,502);
  assert.deepEqual(r.calls[0].tools,[{type:"google_search"}]);
});
test("public X permalink is normalized and given only to explicit public search tools",async()=>{
  const h=richer([groundOutput]);
  const response=await h.send({text:"この元投稿を読んで https://x.com/fixture/status/12345678901?s=20&t=demo",search:true});
  assert.equal(response.status,200);
  assert.match(h.calls[0].input,/https:\/\/x.com\/fixture\/status\/12345678901$/);
  assert.doesNotMatch(h.calls[0].input,/demo|\?/);
  assert.deepEqual(h.calls[0].tools,[{type:"google_search"},{type:"url_context"}]);
});
test("public X handle and topic can find original without transmitting screenshot to search",async()=>{
  const h=richer([{steps:[{type:"model_output",content:[{type:"text",text:"検索語: X @fixture Live2D 立ち絵\n架空の読取"}]}]},groundOutput]);
  const r=await h.send({text:"これやりたい、元を調べて",media:{mime:"image/jpeg",data:jpeg},search:true});
  assert.equal(r.status,200);
  assert.match(h.calls[1].input,/site:x.com @fixture Live2D/);
  assert.equal(typeof h.calls[1].input,"string");
});

const pair=(id,text,reply)=>[{id,from:"user",text},{id:"quick-"+id,from:"ohagi",text:reply}];
const displayQuestion=pair("toy","フィギュア買ったよ","どこに飾るの？");
const undecided="悩んでるんだよね";
test("a short reply reaches the model with the display question, never persisted as a nested transcript",async()=>{
  const text=ohagiRoute.withContext(undecided,displayQuestion);
  const h=harness();
  assert.equal((await h.call(JSON.stringify({text}))).status,200);
  const payload=JSON.parse(h.calls[1].body);
  assert.match(payload.input,/フィギュア買ったよ.*どこに飾るの？.*悩んでるんだよね$/s);
  assert.equal(payload.store,false);
  assert.equal(displayQuestion[0].text,"フィギュア買ったよ");
});
test("context keeps at most three complete turns in order and respects the wire limit",()=>{
  const rows=["古い","一番","二番","三番"].flatMap(id=>pair(id,id,"返事"));
  const text=ohagiRoute.withContext("続けて",rows);
  assert.doesNotMatch(text,/古い話題|利用者":"古い/);
  assert.match(text,/一番.*二番.*三番/);
  const large="あ".repeat(3999);
  assert.equal(ohagiRoute.withContext(large,rows),large);
});
test("search, quotes, media, unpaired messages and private text do not resurface",()=>{
  assert.equal(ohagiRoute.withContext("調べて",displayQuestion,true),"調べて");
  for(const rows of [[],[displayQuestion[0]],pair("x","引用：別チャット","はい"),
    pair("x","［画像］猫","写真だね"),pair("x","いい？","a@example.com"),
    pair("x","ここから内緒の話","はい"),pair("x","テスト","認証コード"),
    [displayQuestion[0],{...displayQuestion[1],id:"another"}]]){
    assert.equal(ohagiRoute.withContext(undecided,rows),undecided);
  }
});
