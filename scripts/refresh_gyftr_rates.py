#!/usr/bin/env python3.11
"""Re-read only Gyftr's rates, from its public brand feed (no browser, no login).

The full voucher refresh (VOUCHER_REFRESH.md) re-collects terms, amounts and
stock too. This touches only the rate, the payment method it comes from and the
date it was read, so shop pages do not sit under weeks-old Gyftr prices.

    python3.11 scripts/refresh_gyftr_rates.py [--dry-run]
"""
import json
import sys
from concurrent.futures import ThreadPoolExecutor
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from scrape_voucher_terms import GYFTR_BRAND_LIST, GYFTR_DETAIL, get_json  # noqa: E402

PATH = Path(__file__).resolve().parent.parent / "src" / "data" / "gyftr_master.json"


def rates(slug: str) -> dict | None:
    try:
        data = get_json(GYFTR_DETAIL.format(slug=slug))["data"]
    except Exception as exc:  # noqa: BLE001 — an unread card keeps its old date
        print(f"  {slug}: {exc}", file=sys.stderr)
        return None
    out = {}
    for m in (data.get("pgmodes") or []) + (data.get("pgdis") or []):
        pct = m.get("pg_discount", m.get("brand_pg_discount"))
        if m.get("pg_name") and pct not in (None, ""):
            out[m["pg_name"]] = float(pct)
    return out or None


def main() -> None:
    master = json.loads(PATH.read_text())
    live = {b["slug"] for b in get_json(GYFTR_BRAND_LIST)["data"]["brands"]
            if b.get("is_published") and b.get("is_visible")}
    slugs = [s for s in master if s in live]
    with ThreadPoolExecutor(4) as ex:
        found = dict(zip(slugs, ex.map(rates, slugs)))
    read = moved = 0
    for slug, new in found.items():
        if not new:
            continue
        for p in master[slug].get("products") or []:
            best = max(new.items(), key=lambda kv: kv[1])
            if abs(best[1] - (p.get("best_discount_pct") or 0)) >= 0.01:
                moved += 1
                print(f"  {master[slug]['brand_name']}: {p.get('best_discount_pct')}% -> {best[1]}%")
            p["discounts"] = new
            p["best_payment_method"], p["best_discount_pct"] = best
            p["last_scraped"] = date.today().isoformat()
            read += 1
    print(f"{read} cards read, {moved} rates moved, {len(master) - len(slugs)} not on Gyftr's live list (switched off)")
    # A card Gyftr no longer lists cannot be re-read, so it stops being shown.
    for slug in set(master) - set(slugs):
        for p in master[slug].get("products") or []:
            p["status"] = "inactive"
    if "--dry-run" not in sys.argv:
        PATH.write_text(json.dumps(master, indent=2, ensure_ascii=False) + "\n")


main()
