"""Synthetic Android-sized Chrome navigation through the existing Mikke app and actual service worker."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from os import environ
from threading import Thread
from playwright.sync_api import sync_playwright, expect

class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args): pass

server=ThreadingHTTPServer(("127.0.0.1",0),partial(Handler,directory=str(Path(__file__).resolve().parents[1])))
Thread(target=server.serve_forever,daemon=True).start()
origin=f"http://127.0.0.1:{server.server_port}/"
calls=[]
def reply(r):
    if r.request.url.startswith(origin):
        r.continue_()
    else:
        calls.append(r.request.url)
        r.abort()

with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=environ.get("CHROMIUM_PATH","/usr/bin/chromium"),args=["--no-sandbox"])
    c=b.new_context(viewport={"width":390,"height":844},has_touch=True,is_mobile=True,
                    user_agent="Mozilla/5.0 (Linux; Android 15) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36")
    c.add_init_script("""globalThis.supabase={createClient:()=>({
        auth:{
          onAuthStateChange:()=>{},
          getSession:async()=>({data:{session:sessionStorage.getItem('guest') ? null : {user:{id:'fixture-A'}}}})
        },
        rpc:async(name,args)=>{
          if(name==='kinako_chat') sessionStorage.setItem('send',JSON.stringify(args));
          return {data:{tasks:[],messages:[]},error:null};
        },
        functions:{invoke:async(name,{body})=>{
          const sends=JSON.parse(sessionStorage.getItem('mock-sends')||'[]');
          sends.push({name,body}); sessionStorage.setItem('mock-sends',JSON.stringify(sends));
          return {data:{reply:"受け取ったよ（テスト）"},error:null};
        }},
        storage:{from:()=>({})}
      })};""")
    c.route("**/*",reply)
    p=c.new_page(); p.goto(origin)
    p.evaluate("""() => {
      state.settings.introduced=true; state.settings.kinakoUnlocked=true; state.settings.kinakoMode=true;
      state.records=[{id:'my-record',type:'focus',duration:300000,points:1,at:Date.now()-86400000}];
      state.shownReward='my-record';
      save();
    }""")
    if p.locator("#login-bonus").is_visible(): p.locator("#login-bonus [data-action=login-close]").click()
    p.reload()
    p.on("console", lambda m: print(m.type,m.text,flush=True) if m.type=="error" else None)
    p.evaluate("navigator.serviceWorker.ready.then(()=>true)")
    p.reload()
    p.wait_for_function("navigator.serviceWorker.controller !== null",timeout=6000)
    def share(text, valid=True):
        with p.expect_navigation():
            p.evaluate("""([text,valid]) => {
              const f=document.createElement("form"); f.method="POST"; f.action="./receive-watch-voice";
              const input=document.createElement("input"); input.name="watchVoice";
              input.value=(valid?"mikke-watch-v1:"+crypto.randomUUID()+":":"invalid:")+text;
              f.append(input); document.body.append(f); f.submit();
            }""",[text,valid])
        expect(p.locator("#k-chat")).to_have_class("k-chat-sheet is-open")
    sample="ピヨちゃん <b>このまま表示</b>"
    share(sample)
    card=p.locator("#k-watch-draft")
    expect(card).to_be_visible(timeout=7000)
    expect(p.locator("#k-watch-text")).to_have_text(sample)
    assert not p.locator("#k-watch-text b").count()
    assert "m5draft" not in p.url and "ピヨ" not in p.url
    box=p.locator("#k-chat-text")
    p.locator("#k-chat").evaluate("(el) => Promise.allSettled(el.getAnimations().map(a=>a.finished))")
    box.fill("書きかけ")
    p.get_by_role("button",name="入力欄に入れる").tap()
    expect(box).to_have_value("書きかけ"); expect(card).to_be_visible()
    expect(p.locator("#k-chat-sub")).to_contain_text("書きかけを残してあるよ")
    box.fill("")
    p.get_by_role("button",name="入力欄に入れる").tap()
    expect(box).to_have_value(sample); expect(card).to_be_hidden()
    assert p.evaluate("sessionStorage.getItem('mock-sends')") is None
    p.locator(".k-send-btn").tap()
    expect(p.locator("#k-chat-log")).to_contain_text("受け取ったよ（テスト）")
    sent=p.evaluate("JSON.parse(sessionStorage.getItem('mock-sends'))")
    assert len(sent)==1 and sent[0]["name"]=="ohagi-quick" and sample in sent[0]["body"]["text"]
    assert p.evaluate("sessionStorage.getItem('send')") is None
    assert p.evaluate("state.records.some(x=>x.id==='my-record')")
    share("受け付けない",False); expect(card).to_be_hidden()
    p.evaluate("sessionStorage.setItem('guest','1')")
    share("未ログイン"); expect(card).to_be_hidden()
    print("PASS: actual Service Worker POST; owner gate; exact text; no HTML injection or URL text; draft preservation; saved record; no auto-send; malformed denied")
    b.close()
server.shutdown()
