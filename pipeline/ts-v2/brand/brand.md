# Traders Station: standing brand rules
- Logo: brand/logo.png (neon green T + candlesticks on black, tagline "Learn & Earn")
- Handle: @traders_station____
- Theme: dark/black background, neon green #39FF14-ish accents, red/green candles
- Voice (26 Dec 2026): Speko google-tts:gemini-3.8-flash-tts, hi-IN, energetic, natural pace, until the Speko credit is used up; then AI Awaaz "My Voice" (the user's clone), voice_id AIA-3F8Q-DX7F-EC97, model v2, hi-IN, speed 1. Details: MEMORY.md START HERE rule 3
- Every video: same length + line order as the reference, original script (Stakes > Big Question > Head Fake > Re-hook)
- SFX + motion graphics + background music
- Maps with country flags when countries are mentioned
- NO borders, frames, safe-zone boxes or squares around the content
- AI label ON, post as Trial Reel (only after user approves the final cut)

## Added 12 Dec 2026 (user feedback)
- SAFE ZONE (1080x1920): keep all text and graphics inside top 220 px / bottom 450 px / sides 35 px, i.e. x 35–1045, y 220–1470. Never draw the safe-zone guide itself.
- Do NOT put "AI-generated voice" (or any AI text) on screen. AI disclosure = Instagram's AI label toggle only.
- Voice pacing: natural speed, never speed up the voice. If it runs long, trim words (or let the video run longer) rather than speeding up.

## Competitors (added 13 Dec 2026)
- @dhruvbatra.ai (Dhruv Batra): main competitor. Use for competitor analysis: hooks, formats, posting cadence, top reels, and gaps Traders Station can own.

## Reel workflow v2 (added 13 Dec 2026, applies from reel 5 onward)
- 4 versions per reference, each with its own verbal + on-screen text hook AND its own look:
  - A: Map explainer with a comic look (paper-sticker cutouts, halftone, ink outlines, camera moves over a dark map)
  - B: Sci-fi toon (neon space, starfield, thick cartoon outlines, cyan/magenta glow, hologram cards)
  - C: HD-2D (pixel-art city diorama, nearest-neighbour pixels, depth-of-field blur, bloom, light shafts)
  - D: Midcentury toon main look (1950s flat shapes, atomic starbursts, boomerangs, limited teal/mustard/coral palette, paper grain) + Microgame accent (quick "do this!" prompts, countdown timer bar, bouncy instructions)
- All four keep the Swiss-motion type grid (headline + word-by-word captions) and Traders Station chrome.
- A1 hook A/B test: 3 versions go out as Trial Reels, 1 version goes on the main feed. User picks which.
- A2 avoid restrictions: when the user uploads, they pinch-to-zoom out slightly and add a frame in the Instagram app before posting (done by the user in-app; the videos themselves stay border-free).
- Use images from the reference reel, but NEVER include the reference creator's face or body: check every extracted frame and clip.
- Scripting: Stakes > Big Question > Head Fake > Re-hook (loop after loop). Same length and line order as the reference.

## House SFX setup (added 13 Dec 2026, applies to every video from reel 10 onward)
Source: the user's reference reel https://www.instagram.com/reel/DgwzmMAuJ8y/ (a sound-design guide). Clean copies live in brand/sfx/ (load with brand/sfx/house_sfx.py; listen to brand/sfx/house_sfx_demo.wav).
- Unexpected moments, shock reveals, big numbers: **Vine Boom** (vine_boom.wav)
- Pop-ups (cards, tags, stickers, highlighted captions): **Click** or **Quick Whoosh** (click.wav / quick_whoosh.wav)
- The hook (first beat): **Deep Whoosh** (deep_whoosh.wav)
- Building hype before a reveal: **Riser** (riser.wav), ending exactly on the reveal
- Transitions between scenes/beats: **Camera Shutter** (camera_shutter.wav)
- Engagement (quiz answers, polls, check/cross marks): **Right** / **Wrong** (right.wav / wrong.wav)
- Library sounds: vidIQ SFX library (boom-vine-01, click-mouse-release-01, whoosh-elastic-projectile-thwip-01, whoosh-med-low-01, ding-text-message-chime-01, fun-wrong-buzzer-01). Riser and camera shutter are synthesized in-house.
- Background music stays separate: the procedural per-version bed, or a track the user sends for that reel.

### SFX additions (added 13 Dec 2026 from reel https://www.instagram.com/reel/Dg22NDcPXTH/, a "7 sound effects viral editors use" guide). They join the house kit and apply wherever the moment comes up:
| Moment | Sound | File |
|---|---|---|
| Zoom in / zoom out (map zoom, camera push, punch-in on a chart) | **Swish Whoosh** | swish_zoom.wav |
| An element lands on screen | **Mouse Click** (same as the house click) | click.wav |
| Text being typed on screen (typewriter captions, search bar, headline typing in) | **Keyboard Typing**, trimmed to the typing length | keyboard_typing.wav |
| Clean transition | **Camera Shutter** (same as house) | camera_shutter.wav |
| Building suspense | **Riser** (same as house), ending on the payoff | riser.wav |
| Money, earnings, profit, price, ₹/$ amounts, P&L | **Cash Register** | cash_register.wav |
| Revealing something (answer, chart, name, result) | **Magic Reveal** | magic_reveal.wav |
Rules when two setups overlap: shocking or unexpected reveals and huge numbers keep **Vine Boom**; neutral or positive reveals use **Magic Reveal**. A big money number can take both, with the cash register first and the boom under it. Don't stack more than 2 SFX on one beat, and leave at least ~0.4 s between pop-up clicks.
Sources: vidIQ library whoosh-air-swish-compact-01 and fun-cha-ching-01. Keyboard typing is synthesized in-house. Magic reveal is an in-house chime/shimmer over boom-dramatic-reveal-01.

## Music-by-mood setup (added 13 Dec 2026, applies from reel 10 onward)
Source: the user's reference reel https://www.instagram.com/reel/DdXP2FTOhfj/ (a "which songs for which video" guide). Short mood references live in brand/setup2/ref_*.mp3.
| Video type | Songs |
|---|---|
| Informational (explainers, news breakdowns: most Traders Station reels) | New Computers – Girlfriends · Not Like Us – Kendrick Lamar · Blade Runner 2049 (soundtrack) |
| Challenge (quiz / guess / test-yourself, e.g. version D) | Summer – Antonio Vivaldi · As Time Flies – Ty's Music · Feeling Blue – Caleb A. |
| Motivational (trader mindset, discipline, comeback stories) | Flashing Lights – Kanye West · I Wanna Be Yours – Arctic Monkeys · Experience – Ludovico Einaudi |
| Deep (serious / emotional: war, border, history, loss) | comet – Frank Saint · Ylang Ylang – FKJ · Dimensions – Arcade Fire |
How to apply it:
- These are commercial, copyrighted songs, so they are NOT baked into the file. Add the song in the Instagram app from its audio library when posting; that is the licensed route and avoids muting.
- For every reel, deliver ONLY the full-mix videos (A, B, C since 15 Dec 2026: voice + SFX + soft in-house bed). No "_nomusic" exports (user request, 14 Dec 2026: "dont need 8 video"). The recommended song is optional: add it in-app and lower the original audio if needed.
- Each reel's post_captions.md names the mood and the recommended song for each version (A/B/C usually take the reel's own mood; D quiz takes Challenge).
- If the user sends a specific track for a reel, that track wins (as in reel 9).
- 15 Dec 2026: the user sent https://www.instagram.com/reel/DdcQ6xhOOQ5/ ("Save this Sounds for Coming Videos for background music"). Same 4-mood guide, same 12 songs as above, so the table stands. Saved locally in brand/music/DdcQ6xhOOQ5/ (ref.mp4, bgm.mp3 = full reel audio, clips/<mood>_<song>.mp3 = one ~2 s clip per song, under the reel's voice-over). Copyrighted audio: keep it local, never push it to the public GitHub repo. For coming videos: name the matching song for every version in post_captions.md and add it in-app (licensed) when posting; keep the in-house soft bed in the file.

## Background music method (user, 25 Dec 2026: "Use the Background Music Method in Our every Video ... Do not use same sound in every video Go in Proper Sequence method After Deciding what we are making"). Replaces the mood setup above from reel 79.
Source: https://www.instagram.com/reel/DZiCxgXBrZC/ (songs grouped by video type). Steps for EVERY reel:
1. Decide what the video is: vlog, emotional, educational, engaging (news or story) or ad.
2. Take the NEXT bed of that type: `python3 tools/beds.py next <type> <reel>`. It logs the turn in brand/music_sequence.json. Never the same sound in two reels in a row.
3. The one bed is used in ALL 7 versions (M, A-F) of that reel.
4. Name the matching song of the guide in post_captions.md. It can be added in the Instagram app.
| Type | Songs, in turn |
|---|---|
| Vlog | I Wanna Be Yours · Surround Sound · Lost · Paper Planes · Space Cadet · Tell Em |
| Emotional | Hotline Bling · Gibran Alcocer · Dark Red · Walking on a Dream · Low Key Glide · Runaway |
| Educational | Not Like Us · Money So Big · Vampire Heart · Like That · 20 Min · Hell and Back |
| Engaging | Thank You · Young Folks · Million Dollar Baby · Heart on My Sleeve · 1901 · Memory Reboot |
| Ad | New Home · Je te laisserai · Home · Another Love · Frank Saint · Plage Coquillage |
The songs are commercial, so they are never baked into a file or pushed. The files carry our own original beds (tools/beds.py: 5 types x 6 beds). Mix level: music volume 0.075 in mix.sh (these beds are about 11 dB louder than the old ones).

## Neon cover style (user, 25 Dec 2026: "Made such Covers for All Comming Videos"). Every version of every reel from 79.
Maker: `node tools/neon.cjs covers3d/reelN.cjs`. It needs @fontsource/montserrat unpacked in covers3d/package. Output goes to covers3d/out/N_V.jpg, and export_repo.py puts it in each folder as cover.jpg (and cover_main.jpg for M).
- Near-black green background, faint grid, small floating teal rupee signs.
- Bold italic white headline in 2 lines, tilted up; key words in gold, red, teal or green, or on a filled pill; teal swoosh under it; yellow ticks top right.
- One big glossy neon object: bank, hooded figure, jar of coins, calendar, phone, boarding pass, clipboard, shield, magnifier.
- Optional row of 3-4 small neon tiles, then one gold or teal pill with the punch line.
- Our own drawings and our logo only. Never another creator's mascot, logo, handle or day tag. Keep everything inside y 240-1680 (the profile grid crop).

## Font-pair setup (added 13 Dec 2026 from reel https://www.instagram.com/reel/DeVKbIFOOy0/, applies from reel 10 onward)
The reel shows 4 "use this with this" pairs: a bold display face for the big word, plus a contrasting accent face (script or serif) in yellow. The originals are paid fonts, so we use the closest free (Google Fonts, OFL) matches. Files are in brand/fonts/kit/: copy them into web/fonts/ and include kit/fonts.css. The preview is brand/fonts/font_pairs_card.png.
| Version | Pair in the reel | Our fonts (CSS family) | Use |
|---|---|---|---|
| A map explainer | Druk Wide + Helvetica | Archivo 900, stretch 125% (DRUK) + Inter 400/700 (HELV) | DRUK for headlines, numbers, map labels; HELV for captions |
| B sci-fi toon | Modern + Constane | Unbounded 800 (MODERN) + Mrs Saint Delafield (CONSTANE) | MODERN for headlines and captions; CONSTANE for one accent word |
| C HD-2D | Optitimes + Sloop | Cormorant Garamond 500 (OPTI) + Pinyon Script (SLOOP) | OPTI for headlines; SLOOP for the accent word; captions in OPTI 600 |
| D midcentury quiz | Vanguard + Athelas | Barlow Condensed ExtraBold Italic (VANG) + Crimson Pro 400 (ATHE) | VANG for the question, options and score; ATHE for the setup line and captions |
Rules:
- The signature move is the lockup: the big display word, with the accent word overlapping its lower edge in yellow (#f5c518), offset to the right.
- Use it for hooks, headline reveals and the end card. No more than one lockup per beat.
- Script faces (CONSTANE, SLOOP) are only for 1–2 accent words. Never use them for captions, numbers or flag/map labels, which have to stay readable at a glance.
- Captions keep the `*word*` yellow highlight in each version's caption font.
- Swiss-motion behaviour (snap-in, grid alignment, tight tracking on display faces) stays. Only the faces change. Inter Tight + Anton are retired for new reels.

## Versions change (added 15 Dec 2026, user: "from now on only generate A B AND C , do not generate D")
- From reel 19 onward make ONLY 3 versions per reference: A (map explainer, feed), B (sci-fi toon, trial), C (HD-2D, trial). No D (midcentury toon / quiz) version.
- Deliver only the 3 full-mix videos. post_captions.md has A, B, C only.

## Personal account (added 15 Dec 2026, user: "I will start posting on my personal account for personal branding")
- Account: @arshad_76__. Theme: founder journey (building Traders Station, the trader community, creator life). Faceless, AI voice (same voice and settings as Traders Station).
- On-screen chrome for these films: "A" monogram avatar + @arshad_76__ (no Traders Station logo or handle). Production rules from this file still apply (safe zone, no borders, no AI text on screen, AI label ON, house SFX, soft in-house bed, song by mood named in post_captions, Hinglish captions).
- Content rules ONLY for @arshad_76__: the "Hook bank" and "Share-first strategy" sections below. Traders Station reels keep their own workflow (Stakes > Big Question > Head Fake > Re-hook, versions A–C) and do not use them.
- The two accounts are separate: rules the user gives for one account are not applied to the other unless the user says so.
- Looks: whatever the user names per film (reel 24 = six looks A–F). The A–C rule above is for Traders Station reels.
- Same approval rule: nothing is posted without the user's OK on that exact post.

## Hook bank (added 15 Dec 2026 from the user's reference reel https://www.instagram.com/reel/DfH6n1lu1E4/, "7 most viral hooks")
User: "Use these hooks for next videos." **Applies ONLY to the personal account @arshad_76__.** Do NOT apply to @traders_station____ (user, 15 Dec 2026: "Dont apply anything to Traders Station account. This is different account").
The 7 hook formulas (as spoken in the reference, Hinglish):
1. **Secret:** "Main ye batana toh nahi chahta tha, par…"
2. **Hard-won:** "Maine ye sab bahut dhakke kha ke seekha hai."
3. **Not taught:** "Ye baat shayad aapko school mein nahi sikhayi gayi hogi, par…"
4. **Time shortcut:** "Mujhe ye samajhne mein 10 saal lag gaye, par main aapko ye 1 minute mein samjha dunga."
5. **Almost quit:** "Main bas haar maanne wala tha, par tabhi maine ye try kar liya."
6. **Contrarian:** "Ye baat aapki seekhi hui har cheez ki bilkul ulti hai."
7. **Effort:** "Aap believe nahi karoge ki isme kitni mehnat lagi hai."
The reference's CTA: "Abhi comment karo aur link seedha aapke DM mein aa jayega" (comment a keyword, get the link by DM).

How to use them:
- Every new reel opens with one of these 7 formulas, adapted to the topic (the verbal hook AND the on-screen hook text). Each version (A/B/C…) gets a DIFFERENT formula, so the trial reels A/B-test the hooks.
- Record in post_captions.md which formula number each version used, so hook performance can be compared later.
- Keep every claim true: #2, #4, #5 and #7 are personal-experience claims ("10 saal", "dhakke kha ke", "haar maanne wala tha"); use them only if they're true for the user (ask if unsure). #1, #3 and #6 are always safe.
- Trading-ready examples:
  1. "Main ye batana toh nahi chahta tha, par zyada tar traders stop-loss galat jagah lagate hain."
  2. "Maine ye sab bahut loss kha ke seekha hai: position size kaise decide karte hain."
  3. "Ye baat aapko school mein nahi sikhayi gayi: FD pe asli return kitna hota hai."
  4. "Jo samajhne mein logon ko saalon lagte hain, wo main aapko 1 minute mein samjha dunga: option premium kaise girta hai."
  5. "Main trading chhodne wala tha, par tabhi maine journal likhna shuru kiya."
  6. "Ye baat aapki seekhi hui har cheez ki ulti hai: zyada trades = kam profit."
  7. "Aap believe nahi karoge, is ek chart ke peeche kitni research hai."
- Keyword CTA option for the end card: "Comment '<WORD>' karo, details DM mein bhej dunga" (only if the user will actually send something by DM).

## Share-first strategy (added 15 Dec 2026 from the user's reference reel https://www.instagram.com/reel/DfZlgCCB3Hw/)
User: "Follow this strategy from next videos." **Applies ONLY to the personal account @arshad_76__.** Do NOT apply to @traders_station____.
The idea (from the reel): don't make content for likes and comments. Make it so the viewer SENDS it to someone else, and the
reason people send things is that it makes THEM look smart: "dekh, tujhe ye bhi nahi pata tha" (sending it as a friendly dig).
Ask for every reel: "how does this make my viewer feel smart, so they forward it?" Shares are what take an account from 0 to 100 fast.

How to apply it to every reel:
1. **Pick a "send-worthy" insight:** one specific, surprising, checkable fact or rule most people get wrong
   (e.g. "FD ka asli return 4.9% hai, 7% nahi", "SL ko average karna = account khatam"). Not a vague motivational line.
2. **Make the viewer the smart one:** the viewer learns it in seconds and can now correct a friend. Talk about "zyada tar log / tumhara dost" getting it wrong,
   never about the viewer being dumb. (Friendly teasing only; never shame a group, a person or a real creator.)
3. **One "share moment" on screen:** a single frame that works alone as a screenshot/forward (the number, the rule, the before/after),
   with a House SFX reveal (magic_reveal or vine_boom).
4. **Share CTA instead of "like/comment":** the end card and the caption ask for a send, e.g.
   "Ye us dost ko bhejo jo abhi bhi ___ karta hai" / "Us trader ko tag karo jo SL nahi lagata" / "Send this to your trading buddy 📤".
   A comment-keyword CTA (from the hook bank) is still fine for community/lead posts like reel 24.
5. **Hooks:** combine with the hook bank. Formulas #3 (not taught in school) and #6 (opposite of what you learned) fit share-first best.
6. **Measure shares:** when reviewing trial reels, rank versions by shares (and sends per reach) first, then saves, then views; likes/comments last.
7. post_captions.md for every reel states the send-worthy insight, the share moment (timestamp), and the share CTA used.

## Six-pack per topic (added 15 Dec 2026, user: "From now on, Topic 1: 6 different hooks use 6 different style that I shared u, with also background music")
**Applies ONLY to the personal account @arshad_76__.** Traders Station keeps its own A–C workflow.
- Every new topic = **6 versions**. Each version has a **different hook** (6 of the 7 hook-bank formulas, picked to fit the topic) AND a **different style**:
  A comic-history · B midcentury-toon · C sci-fi-toon · D rubber-hose · E cel-anime-80s · F manga-panels (the six looks of reel 24; renderer `pipeline/ts-v2/reels/reel24/web/film.js`).
- Same body script, share moment and CTA across the six; only the hook (voice + opening scene + caption first line) and the look change.
- **Background music in every version, clearly audible**: an in-house bed per look (its own tempo and instruments), ducked under the voice but not buried
  (bed at about 0.32 in the mix, up from 0.20). Copyrighted mood songs are still only added in the Instagram app, never baked in or pushed.
- Log in post_captions.md which hook went with which style; rank the six trials by shares first.
- Personal-claim hooks (#2, #4, #5, #7) only if true for the user (ask if unsure).

## Colour combo rule (@arshad_76__, from 17 Dec 2026; user: "Use this Colour Layout For next Creations")
Ref: instagram.com/reel/DhCAJssBzLS ("The Color Test": same title, only the colour changed, 3x views; the eye goes to the highest contrast).
Only 3 combos for covers, hook cards, caption highlight pills and title cards:
- RED + WHITE: bg #E10600, text #FFFFFF, edge #FFFFFF
- BLACK + WHITE: bg #0A0A0A, text #FFFFFF, edge #FFFFFF
- YELLOW + BLACK: bg #FFF800 (this exact yellow), text #0A0A0A, edge #0A0A0A
Six-pack mapping (each combo on two different looks, so colour is tested apart from look):
A red · B yellow · C black · D red · E yellow · F black. Flat solid cards (no gradient/glow) for these elements; the rest of each look stays as is.
Template: pipeline/ts-v2/reels/reel33/web (tl_V.json "combo": red|black|yellow -> CMB in film_main.js). Preview: pipeline/ts-v2/brand/colour_combos_preview.jpg
