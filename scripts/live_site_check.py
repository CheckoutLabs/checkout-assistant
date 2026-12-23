"""Daily check that the live site does what Dealo promises (23 Dec 2026).

Product search broke for every product on Render and nobody noticed until a
shopper typed "bluestone"; Hamleys' page said "online too" when the card is
in-store only. This runs real searches against the live backend and the live
shop pages every morning and reports anything that is wrong, in plain words.

    python scripts/live_site_check.py [--out report.md] [--json result.json]

Exit code 0 always; result.json says whether a person is needed.
"""
from __future__ import annotations

import argparse
import json
import sys
import time
import urllib.parse
import urllib.request
from datetime import datetime, timezone

API = "https://dealo-backend.onrender.com"
SITE = "https://getdealo.in"

# Shop names a shopper types: each must open the price comparison for that shop.
SHOPS = {
    "puma": "Puma", "hamleys": "Hamleys", "bluestone": "BlueStone", "blue stone": "BlueStone",
    "mmt": "MakeMyTrip", "make my trip": "MakeMyTrip", "myntra": "Myntra", "swiggy": "Swiggy",
    "nykaa": "Nykaa", "ajio": "AJIO", "zomato": "Zomato", "croma": "Croma",
}
# Products: each must come back with listings, not an error.
PRODUCTS = ["iphone 15", "nike shoes", "bluestone ring", "boat airdopes", "samsung galaxy s24"]
# What a card's own terms say, which every page must repeat.
LABELS = {
    "hamleys": {"must": ["In stores only", "Full-price items only"], "never": ["Online only"]},
    "puma": {"must": ["In stores only"], "never": ["Online only"]},
}
PAGES = {
    "hamleys": {"never": ["Online and in Hamleys stores", "Use it online or in person at Hamleys"]},
}


def get(url: str, body: dict | None = None, timeout: int = 90) -> tuple[int, str]:
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body else None,
                                 headers={"Content-Type": "application/json", "User-Agent": "dealo-live-check"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode("utf-8", "replace")
    except Exception as e:  # noqa: BLE001
        return 0, str(e)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out")
    ap.add_argument("--json")
    a = ap.parse_args()
    problems: list[str] = []
    ok = 0
    get(f"{API}/health", timeout=120)  # wake the server

    for q, want in SHOPS.items():
        code, text = get(f"{API}/shop-search?" + urllib.parse.urlencode({"q": q}))
        try:
            d = json.loads(text)
        except ValueError:
            d = {}
        if code != 200 or not d.get("found") or (d.get("brand") or "").lower() != want.lower():
            problems.append(f"Typing **{q}** should open {want}'s comparison; got {d.get('brand') or 'nothing'} (status {code}).")
            continue
        ok += 1
        rule = LABELS.get(q)
        if rule and d.get("step") == "compare":
            rows = d["options"][0]["platforms"]
            dealo = next((r for r in rows if r["platform"] == "Dealo"), rows[0])
            labels = [c["label"] for c in dealo["catches"]]
            for m in rule["must"]:
                if m not in labels:
                    problems.append(f"**{want}** ({dealo['platform']}) should say \"{m}\"; it says {labels}.")
            for n in rule["never"]:
                if n in labels:
                    problems.append(f"**{want}** ({dealo['platform']}) wrongly says \"{n}\".")

    for q in PRODUCTS:
        code, text = get(f"{API}/search", {"query": q}, timeout=120)
        try:
            d = json.loads(text)
        except ValueError:
            d = {}
        if code != 200 or d.get("error") or not d.get("candidates"):
            problems.append(f"Product search for **{q}** failed: {(d.get('error') or text)[:120]!r} (status {code}).")
        else:
            ok += 1
        time.sleep(1)

    for slug, rule in PAGES.items():
        code, text = get(f"{SITE}/brands/{slug}/")
        if code != 200:
            problems.append(f"Shop page /brands/{slug}/ did not load (status {code}).")
            continue
        for n in rule["never"]:
            if n in text:
                problems.append(f"Shop page /brands/{slug}/ wrongly says \"{n}\".")
        ok += 1

    now = datetime.now(timezone.utc).strftime("%d %b %Y %H:%M UTC")
    report = (f"# Live site check, {now}\n\n" +
              ("All good: every search and page checked works.\n" if not problems else
               f"**{len(problems)} problem(s) on getdealo.in:**\n\n" + "\n".join(f"- {p}" for p in problems) + "\n") +
              f"\n{ok} checks passed.\n")
    print(report)
    if a.out:
        open(a.out, "w").write(report)
    if a.json:
        json.dump({"needs_a_person": bool(problems), "problems": problems, "checked_at": now}, open(a.json, "w"))
    sys.exit(0)


if __name__ == "__main__":
    main()
