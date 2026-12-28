"""Run with a localhost checkout server and Python Playwright (no real data/API)."""
from datetime import datetime, timezone, timedelta
from os import getenv
from playwright.sync_api import sync_playwright, expect

url = getenv("MIKKE_TEST_URL", "http://127.0.0.1:8769/")
key = "mikke.prototype.v1"

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=getenv("CHROMIUM_PATH", "/usr/bin/chromium"), args=["--no-sandbox"])
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, timezone_id="Asia/Tokyo", reduced_motion="reduce")
    ctx.route("**/*", lambda route: route.continue_() if route.request.url.startswith(url) else route.abort())
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(url)
    page.evaluate("""() => {
      state.settings.introduced = true;
      state.settings.kinakoUnlocked = true;
      state.settings.kinakoMode = true;
      const at = Date.now() - 86400000 * 10;
      state.shownReward = "keep";
      state.records = [{id:"keep",type:"focus",name:"既存の集中",points:5,at,duration:300000},
                       {id:"keep-sleep",type:"bed",name:"おやすみ",at}];
      save();
    }""")
    page.reload()
    expect(page.locator("#login-bonus")).to_be_visible()
    expect(page.locator("#login-bonus li")).to_have_count(7)
    page.locator("#login-bonus [data-action=login-close]").click()
    nav = page.locator("#nav button")
    assert nav.all_text_contents() == ["おへや", "タイマー", "チャット", "ルーティン", "記録"]
    page.locator("#nav [data-k=talk]").click()
    expect(page.locator("#k-chat.is-open")).to_be_visible()
    page.locator("#k-chat-close").click()
    page.locator("#nav [data-page=routine]").click()
    assert not page.get_by_role("button", name="寝る時間", exact=True).count()
    page.locator("#nav [data-page=records]").click()
    page.get_by_role("button", name="寝る時間", exact=True).click()
    expect(page.get_by_role("heading", name="目標時刻")).to_be_visible()
    page.locator("#nav [data-page=home]").click()
    page.get_by_role("button", name="ログインボーナス").click()
    sibling = ctx.new_page()
    sibling.goto(url)
    expect(sibling.locator("#login-bonus")).to_be_visible()
    # Send both claim events in one browser context before either tab refreshes.
    page.evaluate('document.querySelector("[data-action=login-claim]").click()')
    sibling.evaluate('document.querySelector("[data-action=login-claim]").click()')
    expect(page.locator(".login-balance")).to_contain_text("6 pt")
    expect(sibling.locator(".login-balance")).to_contain_text("6 pt")
    assert page.evaluate(f'JSON.parse(localStorage.getItem("{key}")).records.filter(x=>x.type==="login-bonus").length') == 1
    if target := getenv("MIKKE_TEST_SCREENSHOT"):
        page.screenshot(path=target)
    sibling.close()
    page.locator("#login-bonus [data-action=login-close]").click()
    page.reload()
    expect(page.locator("#total")).to_have_text("6")
    assert not page.locator("#login-bonus").is_visible()

    page.locator("#nav [data-page=timer]").click()
    page.locator('[data-action=pick-timer][data-id=watch]').click()
    page.locator('[data-action=start-timer][data-id=watch]').click()
    page.evaluate('state.stopwatch.since = Date.now() - 5000')
    page.locator('[data-action=finish-watch]').click()
    expect(page.locator("#total")).to_have_text("6")
    page.locator('[data-action=start-timer][data-id=watch]').click()
    page.evaluate('state.stopwatch.since = Date.now() - 300010')
    page.locator('[data-action=finish-watch]').click()
    expect(page.locator("#total")).to_have_text("7")
    page.locator("#nav [data-page=routine]").click()
    page.locator("[data-action=start-routine]").click()
    page.locator("[data-action=complete-step]").click()
    page.locator('[data-action=routine-step-mode][data-id=manual]').click()
    page.locator("[data-action=complete-step]").click()
    expect(page.locator("#total")).to_have_text("8")
    page.locator("[data-action=start-routine]").click()
    page.locator("[data-action=complete-step]").click()
    page.locator('[data-action=routine-skip-current]').click()
    expect(page.locator("#total")).to_have_text("8")
    page.evaluate("""() => {
      const now = Date.now();
      const minutes = [5, 19, 20, 39, 40, 59, 60];
      const expected = [1, 1, 2, 2, 3, 3, 4];
      if (minutes.some((m, i) => focusPoints(m * minute) !== expected[i])) throw Error("集中ポイントの境界");
      state.presetRun = {id:"new-focus", phase:"work", end:now - 1, span:300000,
                         preset:{name:"新しい集中", rest:0}};
      reconcile(now);
      finishFocus(now);
      commitAndRender();
    }""")
    expect(page.locator("#total")).to_have_text("9")
    expect(page.locator("#reward .reward-points")).to_contain_text("＋1 pt")
    page.locator("#reward").get_by_role("button", name="記録を見る").click()
    expect(page.get_by_text("新しい集中", exact=True)).to_be_visible()
    expect(page.get_by_text("既存の集中", exact=True)).to_be_visible()
    expect(page.get_by_text("ログインボーナス", exact=True)).to_be_visible()
    page.evaluate("state.settings.kinakoMode = false; commitAndRender()")
    assert nav.all_text_contents() == ["おへや", "タイマー", "ルーティン", "おやすみ", "記録"]
    page.evaluate("state.settings.jukenMode = true; commitAndRender()")
    assert nav.all_text_contents() == ["おへや", "タイマー", "ルーティン", "受験", "記録"]
    page.evaluate("state.settings.kinakoMode = true; commitAndRender()")
    expect(page.get_by_role("button", name="受験", exact=True)).to_be_visible()
    page.clock.set_fixed_time(datetime.now(timezone.utc) + timedelta(days=1))
    page.locator("#nav [data-page=home]").click()
    page.get_by_role("button", name="ログインボーナス").click()
    page.locator("#login-bonus [data-action=login-claim]").click()
    expect(page.locator(".login-stamps .is-stamped")).to_have_count(2)
    expect(page.locator(".login-balance")).to_contain_text("10 pt")
    assert not errors, errors
    print("PASS: 390px navigation, agent chat, retained sleep, original/exam modes, daily multi-tab lock, stopwatch, routines, and existing records")
