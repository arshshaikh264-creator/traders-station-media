#!/bin/bash
# Quick test of the validator on the real reels of 24-25 Dec 2026. Needs reels/*/notes.md and caption.txt.
cd "$(dirname "$0")"; V="python3 ../validator.py candidates.json --now 2026-12-26T02:00:00Z --json"
ok(){ [ "$2" = "$3" ] && echo "ok   $1" || { echo "FAIL $1: got '$2', want '$3'"; bad=1; }; }
g(){ python3 -c "import json,sys;d=json.load(sys.stdin);print($1)"; }
ok "nothing picked without a judge" "$($V | g "d['pick']")" None
J=$($V --judge judge.json)
ok "picks the only new topic" "$(g "d['pick']" <<<"$J")" DhYFDrwpQo9
ok "7 of 8 skipped, pinned ignored" "$(g "(len(d['reels']),sum(r['status']=='SKIP' for r in d['reels']))" <<<"$J")" "(8, 7)"
ok "stock picks skipped" "$(g "[r['notes'][0] for r in d['reels'] if r['reel']=='DhVxUyGzKj5'][0]" <<<"$J")" "stock picks"
exit ${bad:-0}
