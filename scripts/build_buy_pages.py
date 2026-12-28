"""Builds react/src/data/buyPages.json: today's voucher (rate, amounts, rules)
for every /buy/<slug>/ page, exactly as GET /hubble/brand gives it.

scripts/prerender.mjs draws each buy page from it, so a slow phone sees the
discount, the price and the rules straight away instead of a logo and then a
bare title (28 Dec 2026: 10 seconds to the price). The live rate replaces it
as soon as it arrives, and nothing can be bought before that.

Run daily by .github/workflows/refresh-shop-pages.yml:
    uv run scripts/build_buy_pages.py
"""

import json
import re
import sys
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "react" / "src" / "data" / "buyPages.json"
API = "https://dealo-backend.onrender.com"
# A shop that couldn't be read keeps its last entry this long, then goes back
# to the plain page. Same limit as SEED_DAYS in react/src/lib/buySeed.js.
KEEP_DAYS = 3


def slug_of(name: str) -> str:
    """Same rule as buy_slug() in src/services/hubble_service.py."""
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")


def read(slug: str) -> dict | None:
    """The live voucher; {} when Hubble doesn't sell it today; None on error."""
    try:
        with urllib.request.urlopen(f"{API}/hubble/brand?" + urllib.parse.urlencode({"slug": slug}), timeout=30) as r:
            data = json.load(r)
    except Exception as exc:  # noqa: BLE001 — one shop must not stop the rest
        print(f"  {slug}: {exc}", file=sys.stderr)
        return None
    return data["brand"] if data.get("available") and data.get("brand") else {}


def main() -> None:
    catalogue = json.loads((ROOT / "src" / "data" / "hubble_catalogue.json").read_text())
    slugs = sorted({slug_of(b["name"]) for b in catalogue})
    previous = json.loads(OUT.read_text()) if OUT.exists() else {}
    today = date.today()
    oldest = (today - timedelta(days=KEEP_DAYS)).isoformat()

    with ThreadPoolExecutor(6) as ex:
        found = dict(zip(slugs, ex.map(read, slugs)))

    failed = [s for s, b in found.items() if b is None]
    if len(failed) > len(slugs) // 4:
        sys.exit(f"stopped: {len(failed)} of {len(slugs)} vouchers could not be read; nothing written")
    pages = {}
    for slug, brand in found.items():
        if brand:
            pages[slug] = {"checked": today.isoformat(), "brand": brand}
        elif brand is None and previous.get(slug, {}).get("checked", "") >= oldest:
            pages[slug] = previous[slug]
    OUT.write_text(json.dumps(pages, indent=1, ensure_ascii=False) + "\n")
    print(f"wrote {len(pages)} of {len(slugs)} buy pages ({len(failed)} not read) -> {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
