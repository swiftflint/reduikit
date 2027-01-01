"""Uses every preview the way a visitor would: watches it move, then presses each of its controls.

    pip install playwright && playwright install chromium
    python scripts/test_motion.py          all previews
    python scripts/test_motion.py 1/2      the first of two halves, to run side by side

Fails on any script error, and on any component from site/red/anim.js whose picture never changes.
Also lists the other previews that stay still until you touch them, for a person to review.
"""
import asyncio
import functools
import sys
import threading
from pathlib import Path

from playwright.async_api import async_playwright

from test_site import Quiet, Server

WORKERS = 6
SNAP = """() => { const d = document.querySelector('#demo'); const c = [...d.querySelectorAll('canvas')].map(x => { try { return x.toDataURL() } catch (e) { return '' } }).join();
    const moving = d.getAnimations({ subtree: true }).filter(a => a.playState === 'running').length;
    return { c, html: d.innerHTML, moving } }"""


async def look(page):
    return await page.evaluate(SNAP)


async def use(browser, url, slug, must_move):
    context = await browser.new_context(viewport={"width": 1280, "height": 900})
    await context.route("**://fonts.g*/**", lambda r: r.abort())
    page = await context.new_page()
    errors, still, dead = [], False, False
    page.on("pageerror", lambda e: errors.append(f"{slug}: {str(e).splitlines()[0]}"))
    try:
        await page.goto(f"{url}#/components/{slug}", wait_until="load")
        await page.wait_for_function("document.querySelector('#demo')?.innerHTML.length > 40", timeout=8000)
        await page.wait_for_timeout(200)
        moved, before = False, await look(page)
        for _ in range(4):
            await page.wait_for_timeout(300)
            after = await look(page)
            if after["c"] != before["c"] or after["html"] != before["html"] or after["moving"]:
                moved = True
                break
        if not moved and "<canvas" in before["html"]:
            # GPU canvases cannot be read from script, so compare real pictures before calling it still.
            demo = page.locator("#demo")
            first = await demo.screenshot()
            for _ in range(3):
                await page.wait_for_timeout(900)
                if await demo.screenshot() != first:
                    moved = True
                    break
        still = not moved
        if must_move and still:
            errors.append(f"{slug}: does not move")
        # Press every control once, and push every slider to its end.
        reacted = await page.evaluate("""async () => { const d = document.querySelector('#demo'), wait = (t) => new Promise(r => setTimeout(r, t)), start = d.innerHTML; let changed = false;
            const n = Math.min(d.querySelectorAll('button, [role=slider], input, a, [tabindex="0"]').length, 24);
            for (let i = 0; i < n; i++) { const e = d.querySelectorAll('button, [role=slider], input, a, [tabindex="0"]')[i]; if (!e || e.disabled || e.type === 'file') continue;
                if (e.type === 'range') { e.value = e.max; e.dispatchEvent(new Event('input', { bubbles: true })); } else if (e.tagName === 'INPUT') { e.focus(); } else { e.addEventListener('click', (v) => v.preventDefault(), { once: true }); e.click(); }
                await wait(25); changed = changed || d.innerHTML !== start; }
            await wait(120); return { n, changed: changed || d.innerHTML !== start }; }""")
        target = page.locator("#demo").locator("button, [role=slider], textarea, input, canvas, p, span")
        # A plain display (a chart, a key cap, a list of facts) has nothing to press, so still is right.
        if still and not reacted["changed"] and await target.count():
            # Made for a real pointer or keyboard: hover, drag and type, looking for any change on the way.
            demo = page.locator("#demo")
            target = target.first
            await target.scroll_into_view_if_needed(timeout=5000)
            box = await target.bounding_box()
            x, y = box["x"] + min(box["width"] / 2, 30), box["y"] + box["height"] / 2
            await page.mouse.move(2, 2)
            shots = [await demo.screenshot()]
            await page.mouse.move(x, y, steps=4)
            await page.wait_for_timeout(200)
            shots.append(await demo.screenshot())
            await page.mouse.down()
            await page.mouse.move(x + 140, y + 12, steps=8)
            await page.wait_for_timeout(250)
            shots.append(await demo.screenshot())
            await page.mouse.up()
            await target.focus()
            await page.keyboard.type("red")
            shots.append(await demo.screenshot())
            dead = len(set(shots)) < 2
    except Exception as e:
        errors.append(f"{slug}: {str(e).splitlines()[0]}")
    await context.close()
    return errors, slug if still else None, slug if dead else None


async def main(url, part, parts):
    errors, still, dead = [], [], []
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page()
        await page.goto(url)
        slugs = await page.evaluate("Object.keys(REDUIKIT.components)")
        slugs = slugs[part - 1::parts]
        animated = set(await page.evaluate("Object.keys(REDUIKIT.components).filter(s => REDUIKIT.components[s].file.length && REDUIKIT.components[s].signature.match(/, (t|at): f32/))"))
        queue = iter(slugs)

        async def work():
            for slug in queue:
                e, s, d = await use(browser, url, slug, slug in animated)
                errors.extend(e)
                still.extend([s] if s else [])
                dead.extend([d] if d else [])

        await asyncio.gather(*(work() for _ in range(WORKERS)))
        await browser.close()
    print(f"{len(slugs)} previews used, {len(animated & set(slugs))} must animate, {len(slugs) - len(still)} moving on their own, {len(errors)} errors")
    for e in errors:
        print("FAIL", e)
    print("still until touched:", " ".join(sorted(still)))
    print("never react:", " ".join(sorted(dead)) or "none")
    return 1 if errors else 0


if __name__ == "__main__":
    part, parts = (int(n) for n in (sys.argv[1] if len(sys.argv) > 1 else "1/1").split("/"))
    handler = functools.partial(Quiet, directory=str(Path(__file__).resolve().parents[1]))
    server = Server(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    raise SystemExit(asyncio.run(main(f"http://127.0.0.1:{server.server_port}/site/", part, parts)))
