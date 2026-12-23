# Handoff brief: @arshad_76__ reels (short version of MEMORY.md)

Paste this into a new chat. Full history: `MEMORY.md` in this repo (arshshaikh264-creator/traders-station-media).

## Accounts
- **@arshad_76__**: personal brand, faceless AI-voice finance reels. vidIQ platformAccountId `29437730042558335`. Everything on vidIQ for this account is pre-approved (no need to ask).
- **@traders_station____**: a DIFFERENT account. Never post Arshad content there.

## Standing rules
- Time: Indian time zone (IST), 12-hour format.
- Posting: Instagram **Trial Reels** (MANUAL graduation), AI label ON, allowDeferral true. Max ~12 posts/day, 1 per hour.
- Each reel: versions A–F, each with one hook type (❓ curiosity, 🔄 pattern-break, 🤫 secret, ⚠️ warning, 🎯 targeted, ⚖️ comparison) and one sales effect. Zoom out each Trial version a little.
- Look: Traders Station "ts-v2" theme (dark, kinetic captions). The bike explainer look is only for the trading-day series.
- No "AI" text on screen, no borders/boxes, nothing important below y≈1450. No hand movement (except the presenter reel r57, where the user asked for it).
- Voice: Speko Gemini hi-IN (our older voice), MEDIUM pace, never sped up. No voice cloning of real people.
- Facts: check every number against primary/reliable sources; write `build/SOURCES.md`. Unverified claims on screen get "CLAIM · CONFIRM NAHI HUA". No buy/sell calls, stock tips, promised returns or broker promotion. "Educational only, not investment advice."
- References: re-create in our own theme. Use reference visuals, but never the reference creator's face.
- Privacy: don't commit reference videos/images, dp.jpg, or the user's own photos (photos stay private, scratchpad only).
- Git: don't force-push or rewrite history. After every creation, update MEMORY.md and push.
- Quote costs before paid tools.

## Upload/post flow (vidIQ)
1. `vidiq_video_upload` with `https://raw.githubusercontent.com/arshshaikh264-creator/traders-station-media/main/<path>` → uploadId
2. `vidiq_social_post_draft_create` (INSTAGRAM, the account id above, isAiGenerated true, trialParams MANUAL, publishAt "...+05:30", allowDeferral true)
3. `vidiq_social_post_publish` (postId, revision)
- Failed ("retriesExhausted"): retry free via draft_update + publish. "reconciliationRequired": don't republish; ask the user to check the account.
- To change a scheduled post: draft_update with replaceScheduled true, then publish the new revision.

## Recent reels (all in `reels/`)
- r54 e-challan scam, r55 MCX evening timings, r56 Nifty 22 Dec recap (A–F all live 23 Dec).
- r57 presenter recap (Arshad on screen, Wav2Lip lip-sync, preview only, NOT posted). Waiting for the user's own talking clip to lip-sync instead of the photo.
- r58 Gold "3 events" (US CPI 13 Jan, Fed 26–27 Jan, US–Iran war/crude).
- r59 MSEDCL (Mahavitaran) IPO explainer.

## Schedule (IST, Trials, one per hour)
- Wed 23 Dec: r56 A–F 7 AM–12 PM (all live); r53 A–F 1–6 PM
- Thu 24 Dec: r50 A–F 9 AM–2 PM; r52 A–F 3–8 PM
- Fri 25 Dec: r54 A–F 9 AM–2 PM; r55 A–F 3–8 PM
- Sat 26 Dec: r48 D/E/F 9–11 AM; r47 C/F 12–1 PM; r46 A/D/E/F 2–5 PM; r51 B/E/F 6–8 PM
- Sun 27 Dec: r58 A–F 9 AM–2 PM; r59 A–F 3–8 PM
- Status checks are set 15 min after each block ends (e.g. 6:15 PM Wed, 2:15/8:15 PM Thu–Sun). r51 C and D are "reconciliationRequired" (user to check).
- Post IDs: `pipeline/arshad-trials/queue.json`.

## Open items
- r57: user will send a 30–60 s clip of himself talking; lip-sync it to our voice in the same edit style.
- Offers not yet answered: highlight covers; a daily presenter-recap format.
