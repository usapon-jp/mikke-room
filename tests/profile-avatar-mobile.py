"""Run against a localhost checkout in a fresh browser, with synthetic records."""
from os import getenv
from playwright.sync_api import sync_playwright, expect
url = getenv("MIKKE_TEST_URL", "http://127.0.0.1:8769/")
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=getenv("CHROMIUM_PATH", "/usr/bin/chromium"), args=["--no-sandbox"])
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    ctx.route("**/*", lambda r: r.continue_() if r.request.url.startswith(url) else r.abort())
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(url)
    page.evaluate("""() => {
      state.settings.introduced = true;
      state.settings.name = "うさぽん";
      state.records = [{id:"keep", type:"focus",name:"既存の記録",points:12,at:Date.now()-864000000,duration:300000}];
      state.shownReward = "keep";
      save();
    }""")
    page.reload()
    if page.locator("#login-bonus").is_visible():
        page.locator("#login-bonus [data-action=login-close]").click()
    avatar = page.locator(".brand-medallion .mikke-profile-avatar")
    expect(avatar).to_have_count(0)
    opener = page.get_by_role("button", name="お名前とおへやの設定")
    opener.tap()
    pic = page.locator("[data-avatar-file]")
    pic.set_input_files("assets/mikke-icon-512.png")
    expect(page.locator("[data-avatar-preview] img")).to_be_visible()
    page.get_by_role("button", name="戻る", exact=True).tap()
    expect(avatar).to_have_count(0)
    opener.tap()
    pic.set_input_files("assets/mikke-icon-512.png")
    expect(page.locator("[data-avatar-preview] img")).to_be_visible()
    page.get_by_role("button", name="保存", exact=True).tap()
    expect(avatar).to_be_visible()
    expect(page.locator("#total")).to_have_text("12")
    assert page.evaluate("""() => state.settings.name === "うさぽん" && state.records[0].id==="keep" """)
    expect(avatar).to_have_js_property("naturalWidth", 64)
    page.reload()
    if page.locator("#login-bonus").is_visible():
        page.locator("#login-bonus [data-action=login-close]").click()
    expect(avatar).to_be_visible()
    opener.tap()
    pic.set_input_files({"name":"bad.png","mimeType":"image/png","buffer":b"not an image"})
    expect(page.get_by_text("画像を開けなかったよ。")).to_be_visible()
    expect(page.locator("[data-avatar-preview] img")).to_be_visible()
    page.get_by_role("button", name="外す", exact=True).tap()
    page.get_by_role("button", name="保存", exact=True).tap()
    expect(avatar).to_have_count(0)
    expect(page.locator("#total")).to_have_text("12")
    assert not errors, errors
    print("avatar mobile: optional; preview/cancel; upload; persist; invalid; remove; existing name, records and points preserved")
