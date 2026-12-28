#!/usr/bin/env python3.11
"""Apply only Maximize's rates from a collected feed file (see
maximize_feed_collector.js). Like refresh_gyftr_rates.py: rate, payment method
and date read; terms and amounts stay with the full refresh.

    python3.11 scripts/apply_maximize_rates.py FEED.json [--gone ID,ID]

--gone: card ids no longer on Maximize's own list; they stop being shown.
"""
import argparse
import json
import sys
from datetime import date
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from import_maximize_feed import to_raw  # noqa: E402

PATH = Path(__file__).resolve().parent.parent / "src" / "data" / "maximize_master.json"


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("feed")
    ap.add_argument("--gone", default="")
    args = ap.parse_args()
    feed = json.loads(Path(args.feed).read_text())
    gone = set(filter(None, args.gone.split(",")))
    master = json.loads(PATH.read_text())
    read = moved = off = 0
    for brand in master.values():
        for p in brand.get("products") or []:
            gid = str(p.get("source_url") or "").rsplit("/", 1)[-1]
            resp = feed.get(gid)
            if gid in gone or (resp and resp.get("status") == 404):
                off += p.get("status") != "inactive"
                p["status"] = "inactive"
                continue
            if not resp or resp.get("status") != 200:
                continue
            data = json.loads(resp["text"]).get("data")
            if not data:
                continue
            rates = {m: v["discount_pct"] for m, v in to_raw(data)["payment_method_rates"].items()}
            if not rates:
                continue
            best = max(rates.items(), key=lambda kv: kv[1])
            if abs(best[1] - (p.get("best_discount_pct") or 0)) >= 0.01:
                moved += 1
                print(f"  {brand['brand_name']}: {p.get('best_discount_pct')}% -> {best[1]}%")
            p["discounts"] = rates
            p["best_payment_method"], p["best_discount_pct"] = best
            p["last_scraped"] = date.today().isoformat()
            if data.get("stockAvailability") is False or data.get("active") is False:
                p["status"] = "inactive"
            read += 1
    print(f"{read} cards read, {moved} rates moved, {off} switched off")
    PATH.write_text(json.dumps(master, indent=2, ensure_ascii=False) + "\n")


main()
