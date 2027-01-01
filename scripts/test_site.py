"""Showcase checks: every component page shows its own preview, search works, bad storage is harmless.

    pip install playwright && playwright install chromium
    python scripts/test_site.py
"""
import asyncio
import functools
import http.server
import threading
from pathlib import Path

from playwright.async_api import async_playwright

WORKERS = 6


class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 256


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


async def check_page(browser, url, slug, width, pack):
    """Opens one component in a fresh page, so a preview cannot lean on files another one loaded."""
    context = await browser.new_context(viewport={"width": width, "height": 860})
    await context.route("**://fonts.g*/**", lambda r: r.abort())
    page = await context.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e).splitlines()[0]))
    await page.add_init_script(f"localStorage.setItem('reduikit.pack', '{pack}')")
    await page.goto(f"{url}#/components/{slug}", wait_until="load")
    try:
        await page.wait_for_function("document.querySelector('#demo')?.innerHTML.length > 40", timeout=8000)
        await page.wait_for_timeout(250)
        state = await page.evaluate("""() => { const d = document.querySelector('#demo'); return {
            missing: d.innerText.includes('No preview'), wide: d.scrollWidth - d.clientWidth,
            page: document.documentElement.scrollWidth - innerWidth } }""")
        if state["missing"]:
            errors.append("no preview")
        if state["wide"] > 2 or state["page"] > 1:
            errors.append(f"too wide by {max(state['wide'], state['page'])}px")
    except Exception as e:
        errors.append(str(e).splitlines()[0])
    await context.close()
    return [f"{slug} ({width}px, {pack}): {e}" for e in errors]


async def check_search(browser, url):
    page = await browser.new_page(viewport={"width": 1440, "height": 860})
    await page.goto(url + "#/components/radar")
    shown = "[...document.querySelectorAll('#list a')].filter(a => a.offsetParent).length"
    everything = await page.evaluate(shown)
    await page.fill("#q", "toast")
    few = await page.evaluate(shown)
    await page.fill("#q", "")
    again = await page.evaluate(shown)
    assert 0 < few < 10 < everything == again, (everything, few, again)
    assert await page.evaluate("""() => { const a = document.querySelector('#list [aria-current]').getBoundingClientRect(),
        l = document.querySelector('#side').getBoundingClientRect(); return a.top >= l.top && a.bottom <= innerHeight }"""), "current item is out of sight"


async def check_junk_storage(browser, url):
    page = await browser.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    await page.add_init_script("localStorage.setItem('reduikit.pack', '{oops')")
    await page.goto(url + "#/components/button")
    assert await page.locator("#demo button").count() > 0 and not errors, errors


async def main(url):
    failed = []
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        await page.goto(url)
        slugs = await page.evaluate("Object.keys(REDUIKIT.components)")
        for check in (check_search, check_junk_storage):
            try:
                await check(browser, url)
                print("PASS", check.__name__)
            except Exception as e:
                failed.append(f"{check.__name__}: {str(e).splitlines()[0]}")
        jobs = [(s, w, k) for w, k in ((1440, "Paper"), (390, "Safelight")) for s in slugs]
        queue = iter(jobs)

        async def work():
            for slug, width, pack in queue:
                failed.extend(await check_page(browser, url, slug, width, pack))

        await asyncio.gather(*(work() for _ in range(WORKERS)))
        await browser.close()
    print(f"{len(slugs)} components, {len(jobs)} page checks, {len(failed)} failed")
    for f in failed:
        print("FAIL", f)
    return 1 if failed else 0


if __name__ == "__main__":
    handler = functools.partial(Quiet, directory=str(Path(__file__).resolve().parents[1]))
    server = Server(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    raise SystemExit(asyncio.run(main(f"http://127.0.0.1:{server.server_port}/site/")))
