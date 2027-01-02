# Traders Station: memory / handoff for a new chat

Paste this file's link into a new chat and say "read this first". The full rules are in
[`pipeline/ts-v2/brand/brand.md`](pipeline/ts-v2/brand/brand.md): read that next.

_Last updated: 25 Dec 2026 (night)._

## TRADERS STATION: START HERE (video session, newest rules; these win over older lines below)
1. The user sends a reference reel link. Claude makes an original version: same length and line order, facts checked. MAIN RULE (user, 26 Dec 2026, "follow this rule on Traders Station too"; replaces "own visuals only"): use the reference reel's own images and clips in our videos, shown in our theme; leave out a picture that shows a wrong fact; own visuals fill the rest. Traders Station carousels too (user, later on 26 Dec 2026), see the Carousels line below. No creator face, logo, mascot, handle or series tag; no comment-to-DM, no personal buy or apply lines.
2. NEWEST RULE (user, 26 Dec 2026, BOTH pages; replaces every older "7 versions" or "A-F" line in this file): each new reel = 4 versions only. M (main page, the creator's same hook) + A, B, C (Trial, each with a different spoken hook). B and C also have their own scripts. No D, E or F: this lowers the load. Hook types are in the table below. M uses the reference's EXACT hook, in our voice.
   - LEVEL 5 HOOK FOR EVERY M, BOTH pages (user, 28 Dec 2026: "Use the Level 5 Hooks Strategy for M videos", reel DhfrSlYA9iK; newer than "the reference's EXACT hook"). Take the reference's own hook as the base (level 1, same topic and angle) and lift it: level 2 + a number, level 3 + curiosity (an open loop that the video really closes near the end), level 4 + symptom (the viewer's own problem, said to them), level 5 + proof (why listen: only a real, checkable source or number, such as NSE data or a SEBI rule; never an invented "5,000 patients" type claim). Say it in about 7 to 9 seconds. Example (reel 101): "Budget se pehle sochte ho, kaun se share dekhun? NSE data ke saath, ye rahe 4 sector ke 19 share! Par aakhir wali galti, mat karna!" A, B and C keep their own different hooks.
   - REAL WAR AND LEADER CLIPS ARE WELCOME, BOTH pages (user, 2 Jan 2027: "also do not hessitate to use the real clips on any war or leader that was used by other creator", "only creator image and video should not be captured in our videos"): when a creator's reel shows real footage or photos of a war or a leader, use them, above all in A and B. Only the creator's own face and video (and, as before, logo, handle, title and captions) stay out. Show the footage as it is: no changed face, words or actions, and only with the event and date it really belongs to. Old footage carries a small "File footage" label, a clip that looks AI-made or from another event is left out.
   - VERSION M = ANIMATED CARTOON, VERSION B = OLDER LOOK, BOTH pages (user, 31 Dec 2026: "Replace B style with M", "Only style rest everything will be same"; asked, the user chose "M cartoon, B purana look" for that night's 3 topics and all new videos). M is drawn and animated like our covers: thick black outlines, flat bright colours, people who blink and talk. B and A stay in each page's older look, C is the film-clip look. Script, voice, hook, music, captions and sounds do not change. Tools: pipeline/ts-v2/tools/toonvid (engine.cjs, kit.cjs, mkit.cjs, one m<reel>.cjs per reel) with toon3.sh (Traders Station) and pipeline/arshad-trials/story/toonm.sh (both pages).
   - VERSION A = PREMIUM 3D, BOTH pages, NEWEST (user, 2 Jan 2027: "For A version use 3d style , i dont want generaic 3d models , it should look premium and proper animation should be followed , try to change camera angle , give more cuts , video should be professionally done"). It replaces the older flat look of A from the next new reel on. Own detailed 3D models made for the topic, real materials and light, the camera angle changes at every cut, a new shot about every 1 to 2 seconds, things move with weight (ease in, overshoot, settle). No ready-made icons or plain blocks. Script, voice, music, safe zone and captions rules stay. M (cartoon) and B (film clips) stay as they are. Tools: pipeline/ts-v2/tools/b3d. EVERY topic gets its A in 3D, not only the biggest one (user, 2 Jan 2027: "i want all videos in 3d of A Version"). Render setting that keeps the look and is fast enough: 648x1152, 4 samples, denoised, scaled to 1080x1920 with light sharpening (about 2.4 seconds a frame when nothing else runs). A videos finished before this rule stay as they are.
   - VERSION B (film clips), PICTURE ORDER, BOTH pages, NEWEST (user, 3 Jan 2027 IST: "In B version B roll , try to use as realistic images and videos as possible , first preference is references video only"): first the reference video's own real clips and photos (never the creator, title, captions, logo or handle); only where it has none, other real-looking film clips that show exactly what is said. No drawn or AI-looking pictures in B.
   - VERSION C = CINEMATIC B-ROLL, BOTH pages (user, 30 Dec 2026: "From now on C version will be use the Cinematic B roll Style"). C keeps its own script and its own spoken hook; its picture is full-screen real film clips (free Pexels clips and the usable clips of the reference, never the creator), slow camera moves, soft dissolves, film look, one key line at a time. M, A and B stay in each page's usual style (Traders Station: older format). The user saw the sample (Arshad r110 C) and approved the look on 30 Dec 2026: "yes thik hai". Tool: pipeline/arshad-trials/story/broll.py. The clips are never pushed.
   - NO CLIP REPEAT, C videos, BOTH pages together (user, 30 Dec 2026: "1 same image or Clip cannot be used for next 5 clips", corrected the same day: "I asked you about C videos and set once rule that says the clip or image should not repeated for 10 video"): a clip or image used in one C video does not come back in the next 10 C videos, and is never shown twice in one video. The list of what each C video used is pipeline/arshad-trials/story/clips_used.json; broll.py reads it, stops on a repeat and adds the new video. Push the list with every reel. Find new clips for every C video. This replaces "within the next 5 shots" wherever that is still written, the scheduled task's text included.
   - SAFE ZONE, ALL versions, BOTH pages (user, 30 Dec 2026: "Remember the videos should be the safe zone for all versions"): everything readable (handle, titles, boards, captions, small line) stays inside x 35-1045, y 220-1470 of 1080x1920. The Arshad engine (story/index.html) had the handle above it and the caption and small line below it up to r110: fixed on 30 Dec 2026. Check a frame with the box before every push; never draw the box in the video.
   - COMMENT A WORD, GET A FREE PDF BY DM, Traders Station only (1 Jan 2027: the user said "i have auto dm setup with any keywords" when asked; replaces the old comment-to-DM ban): at most 2 reels a week end with "neeche <WORD> comment karo, DM mein bhejunga". Only when the PDF is ready and sent to the user. One easy word per reel, written large on screen and in the caption. POST SUCH A REEL ONLY AFTER the user has set that word and its PDF in their auto-DM and tested it; notes.md must start with the word and this condition. All other reels keep the normal comment line. First PDF: demat charges checklist, word DEMAT. Ready 1 Jan 2027 with its PDF: folder reels/2027-01-01-demat-ke-3-charge-dm-pdf-m (reel 125 M with the keyword ending). It may take the place of 2027-01-01-demat-ke-3-charge-m (14 January 9 AM) once the user says the word DEMAT works in their auto-DM; until then the older one stays. Never post both.
3. Voice, BOTH pages (user, 26 Dec 2026: "first lets speko balanced utilized , then will switch"). NOW: Speko google-tts:gemini-3.8-flash-tts, hi-IN, energetic, natural pace, until the Speko credit already on the account is used up; never top up. Check the balance before each reel: if it cannot cover every version of that reel, make the whole reel with the second voice, never two voices in one reel. SWITCHED on 28 Dec 2026: the Speko credit left no longer covers a reel, so from Arshad r92 and TS reel 98 on, every new reel uses AI Awaaz "My Voice" (the user's clone), voice_id AIA-3F8Q-DX7F-EC97, model v2, hi-IN, speed 1. Tool: AI Awaaz connector, generate_speech. Script in Devanagari with English trading terms in English; at most 20,000 characters per audio; the plan's own characters only. Download from app.aiawaaz.io (link lasts 24 h). The voice as a whole stays at its own normal speed. Check the transcript for dropped or wrong words. If AI Awaaz cannot be reached, tell the user; do not switch to another voice. Reels already made keep their voice.
   - NEWEST VOICE, BOTH pages (user, 31 Dec 2026: "Ok voice is good", "Use this voice for all creation"; replaces Speko, "My Voice" and the STANDARD VOICE line below): AI Awaaz "New Voice" (the user's clone), voice_id AIA-CKSK-WC79-ZVRC, model v2, hi-IN, default speed, for every new video. WITH emotion again (user, same night: "very plain and fast pacing", "No emotions or voice modulation"): full talk-like sentences, tags like [curious], [worried], [excited], [confident], [happy], [calm] at the start of a line, natural pauses kept (longest about 0.4 s), medium pace. Reels already made keep their voice.
   - STANDARD VOICE, BOTH pages (user, 29 Dec 2026: "Please remove the voice modulation of yours , and generate it standard"): this replaces the emotion tags (26 Dec) and the even-speed step (28 Dec). Plain sentences with normal punctuation, no [tags], no added pauses, no evenvoice, no pacereel.py or pacearshad.py. Speed setting: the default, for the whole reel. 0.85 was tried on 29 Dec and the user said "the pacing is also too slow" and that the voice "sounds like an AI". So write the script the way a person talks: full flowing sentences joined with "aur", "par", "ab", "toh", not chopped two-word lines. The user heard samples and said "Use My clonned voice from Ai Awaaz". Transcribe long parts in pieces (story/hearchunk.py), because whisper skipped the middle of 40-second parts.
   - BACKGROUND MUSIC MUST BE HEARD, BOTH pages (user, 29 Dec 2026: "background sound is missing"): the music was in the mix but about 20 dB under the voice. The mix scripts now put it at -20 LUFS with light ducking, about 9 dB under the voice. Measure it with story/bedlevel.sh and do not lower it.
   - NO NOISES IN THE MUSIC, BOTH pages (user, 2 Jan 2027: "In Some of reels background there is some disturbing noices that are irritating aswell as not appropriate"): in some creators' songs the voice remover left chopped bits of the voice, and the level-evening made them louder, so they sounded like grunts and animals. Every music bed is checked with `python3 pipeline/ts-v2/tools/noisecheck.py <music>::<seconds>` BEFORE the mix; BAD means another song. Never use again as they are: Dhnj4X, DhnhP, DhlHab, DhmMl, DhqA_h, DhpzjU, Dhj_l, Dhid, Dhhp, DhmF, DheqW, DhiW, DhmnfT, Dhjl, DhkO, DhhkJ, Dhkl, DhlDP, DhlD, Dhh6 (Share), DhnPT, DhnP-T, Dhjy, Dhh4g, Dhpe9a, DhqPMw, DhqL5d. Clean: DhA, DhAJJ, Dhh4w, DhmjlS, Dhm9m, DhnEU5, DhmeNm, Dhkk, Dhkk7, DhiM9, DhiA2, DgZY, Dhme, Dhpyh6, Dg7h, Dhj4, Dhjz, DhkY, DhlTPu, DhmX6, Dhk-q, Succession, Strategy, LTCG, Fibonacci, Neoclassical, LuxAeterna, Bharose.
     Fixed on 2 Jan 2027 (same file names, same picture, voice and length, only the music is new). Traders Station: 111 M C, 112 A C, 113 M C, 114 A, 115 A C, 117 C, 118 C, 119 A C, 122 M C, 123 M C, 124 C, 125 M A and the DEMAT DM M, 126 M A, 128 M B, 129 M B. Arshad: r107 M, r112 C, r113 C, r114 M, r115 M, r116 M A C, r119 C, r120 M C, r121 A, r122 M A, r123 C, r124 M A C, r125 A, r127 A, r128 M A, r129 A B, r130 A. Music names written in older sections for these are out of date. Copies booked in vidIQ before this still hold the old sound.
   - CREATOR'S MUSIC FOR A, B AND C TOO, BOTH pages (user, 30 Dec 2026, asked "creator's music or library": "creator ka"; replaces every "A to F use a library bed" line below and in the scheduled task): M, A, B and C each use a song from the page's own list of creators, voice removed, a different song per version where there are enough. A library track only when no creator song can be had, and then say so.
   - REFERENCE MUSIC FOR M, BOTH pages (user, 29 Dec 2026: "use the same background music that reference video have, or the same creator that has been used"): take the reference reel's own music with the voice removed (audio-separator), lift and clean it, and check that a very quiet leftover is really music (steady notes in the spectrum). If there is none, music from another reel of the same creator, and only then a library track. Never push the separate music file.
   - MEDIUM PACE AND RIGHT NAMES, BOTH pages (user, 29 Dec 2026: "the pronounce of some stock name was not proper", "You are also going very fast , pace should be medium"; newer than the 6.1 above): normal speed is now about 5.2 syllables a second (tools/pace.py, MEDIUM), pauses kept up to 0.36 s. Write every stock name, company name and short form in Devanagari by its sound (आर एच पी, एस एम ई, आई आर एफ सी), never in English capitals. Listen check with tools/hear.py; if it places a name at a wrong time, measure it with tools/vad.py and set it with tools/fixwords.py.
   - WATCH-TIME CHECK, every new reel, BOTH pages (user, 30 Dec 2026, on reel DhkK_UMT01l about the watch-time graph: "Check this and do correction wherever need"). Insights 24 to 30 Dec: about 55% of viewers left in the first 3 seconds, median watch 9 to 10 s. So: (1) HOOK: the strangest fact or number is the first thing said, and the whole opening title and the main number or picture are on screen from frame 1 (readable on mute), held at least 2 s, not waiting for the spoken word. (2) BUILD-UP: tease the last point in the hook, and cut every pause of the voice to about 0.2 s with `pipeline/video-tools/tight.py` before the words are timed (words are not sped up). (3) PAYOFF: it answers the first line, comes last just before the comment and follow line, and never starts with "finally" / "aakhirkaar". About 35 to 45 s is enough when the topic allows. M keeps the creator's hook idea; only its order changes.
   - HOOKS LIKE A FRIEND TALKING, BOTH pages (user, 1 Jan 2027, "yes" to Claude's plan after the video youtu.be/91CPPZmiPpk): A, B and C open with a line a friend would say, or straight with a number. The viewer is a stranger: the line must work for somebody who has never seen the page. NEVER open with "Zyada log nahi jaante ki" (61% left in 3 seconds, other Traders Station hooks 50 to 56%; only 8 reels) in any version, this replaces that example in the older hook tables below. M keeps the creator's hook idea and the Level 5 strategy; if the creator's own line is that one, keep the idea and say it plainly.
   - SUNDAY REPORT, BOTH pages (same "yes"): every Sunday top 5, flop 5 and a Part 2 (new angle, new facts) of the best topic of each page.
   - THE COMMENT LINE, BOTH pages (user, 28 Dec 2026: "Comment sound very Off in every video"; the user heard 4 samples and chose number 4): the closing line is written "नीचे कमेंट करो, और follow कर लो" (कमेंट in Hindi letters, never "Comment" or "Comment mein batao"), on screen "NEECHE COMMENT karo", at the same loudness as the rest, with NO click or pop on that word. FILES REPLACED the same night in the same folders, only the ending changed: Traders Station asset-allocation-4-bucket (M, A, C) and Arshad trading-journal-win-rate, lot-size-50-pips, support-resistance-kya-hai, nakli-website-cybersquatting, mutual-fund-rapid-fire, fibonacci-kya-hai (every version that has a comment line). Social Media Manager: a copy already uploaded to a scheduler still has the old line; upload the new file for anything not posted yet.
4. Look: dark theme A, logo and handle, no borders or boxes. No "AI" text on screen. 1080x1920, 60 fps, -14 LUFS. HIGH QUALITY AND THE WHOLE REFERENCE PICTURE, BOTH pages (user, 28 Dec 2026: "please improve the Qulity of Video , Enhance it should not Look Average", "the cropped images and videos references looks like cut-out or cropped ... try to capture the 100% reference image", "with very high quality"): show the reference's scene whole and full screen, no box, no crop, no cut-out; paint out only its titles, captions, handle and the creator. Traders Station: OLDER FORMAT BACK (user, 29 Dec 2026: "I want our Older Format", then "Theme will be older but the Quality should be best", "You can use the reference images and Videos of reference if you want", "The font colour and Style will be as usual"): plain near-black page, flat green, yellow, red or blue titles, big clean drawings, charts and cards made by us (tools/patch_sc.js), built with old.sh. The glow look of reels 98 to 106 (hq/hq.py, tools/hqfull.py, glossy 3D objects, metal titles) is not used any more. Ask the user before changing the look. Arshad: cut.py of r93, in that page's own style.
5. Covers, BOTH pages, from 29 Dec 2026 on (user: "Try to Make Cover Like This", "From here on"): own cartoon drawing with thick black outlines and flat bright colours, very big two-line title (white, then one colour), brush underline, short sub-line; one per version (tools/toon.cjs with s1.cjs and s2.cjs). The neon and 3D covers are the old style. @arshad_76__ goes out through vidIQ, which has NO cover field: Instagram shows the video's first frame on the grid. So the designed cover must sit on the first 3 frames of every upload (user, 28 Dec 2026: "Cover is not going as per plan"). fin.sh does it for new reels; for any other file run pipeline/arshad-trials/story/cover_first.sh in.mp4 cover.jpg out.mp4. Mains to swap in vidIQ: queue.json `_cover_fix_2026_12_28`.
6. (OLD for new reels since 30 Dec 2026, see CREATOR'S MUSIC FOR A, B AND C above; the volume and the never-push rule still hold.) Music: decide the video type first, then take the next bed of that type (tools/beds.py). ONE bed for all versions of a reel ("Use the same Background Sound for All Version"), never the same sound in two reels in a row. (The "different track per version" rule further down belongs to @arshad_76__.) NEW (user, 26 Dec 2026): this one bed is for A to F. M uses the creator's exact hook and, if the creator's video has background music, that same music (voice removed, tools/refmusic.py), "only for M version". Never push the separate music file.
7. post_captions.md with M and A-F: caption, Keywords line, 5+ hashtags, fact base, song name.
8. Push to reels/<date>-<slug>-<v>/, send the videos to the user, add one line to this file. STOP there: the Social Media Manager decides the order and schedule. Do not post, schedule or touch schedule.json.
- Reel creators for this page (user): paisaclassroom, stocklifters, finance.bros.in, amx_trader, genzfinancer, chartlifters, and rochit__singh with TWO underscores (added by the user, 30 Dec 2026: "Add this creator to Trader station", "For reel"; reels only, not carousels). pallavtradetactics added by the user on 2 Jan 2027 ("Add this creator To traders Station"), for reels. investwvinay was taken off the list by the user on 2 Jan 2027 ("remove investwvinay").
- **ONE VIDEO ONLY (user, 27 Dec 2026, latest word): the mixed stock photo and stock video style was only for the community reel (Arshad r90, Traders Station 96). Do not use it in any other video on either page until the user says so. Everything else goes on as before: each page's own usual style, and the reference reel's own images and clips (never the creator).** 
- QUOTE REELS, both pages (user, 30 Dec 2026): tweet look on white (picture, name, handle, quote), quotes in English, longer, from real books, book and writer named at the end. They go on the MAIN FEED as a REEL with matching music inside, never as an image post or Trial. Blue tick only for a page Instagram shows as verified (Traders Station yes, arshad_76__ no, 30 Dec 2026). Every quote is matched word for word with the book's own text. Source: pipeline/quote-reels. READY for the manager: reels/2026-12-30-traders-station-quote-reels and reels/2026-12-30-arshad-quote-reels, 3 each, evergreen, one at a time. New ones: ONE A DAY on each page (user, 31 Dec 2026: "it should go everyday"; a day is 3 main reels, 1 carousel, 1 quote; replaces "hafte mein 2-3"). Numbers 4 to 10 for 3 to 9 January: reels/2026-12-31-traders-station-quote-reels and reels/2026-12-31-arshad-quote-reels, READY. Next number 11, needed by 9 January.
  LENGTH 3 seconds (user, 1 Jan 2027: "Make the Quote post To 3 Sec"; before that 3 to 5). Export 3.1 s, because Instagram refuses a reel under 3 s. Whole quote on screen from the first frame. All waiting ones (Traders Station 2-10, Arshad 2-10) are cut to it at the same times; skip a silent start of the music.
- PLACED 31 Dec 2026 (manager chat): Traders Station reels 115 to 117 are in schedule.json. RE-CHECK BEFORE POSTING: nifty-gap-january-record m (Fri 1 Jan 7:30 PM) and a (Wed 6 Jan 10:30 AM) only while Nifty has stayed above 24,296; phone-emi-lock m Fri 1 Jan 6 PM. Arshad GST M (Fri 1 Jan 2 PM) and A (Wed 6 Jan 12:30 PM, both in vidIQ): FIXED 1 Jan, the President signed on 31 Dec 2026, so the "manzoori baaki" line was cut out of both videos and the captions say it is signed (CGST changes start 1 April 2027).
- PLACED 31 Dec 2026, 8:30 PM (manager chat): Traders Station 119 (2026-ke-6-scam) and 120 (itr-miss-last-date) are in schedule.json: ITR m Sat 2 Jan 6 PM, 6 scams m Sun 3 Jan 6 PM (chhote-traders and etf-vs-index-fund m moved to Tue 12 Jan 9 AM and 6 PM). Arshad r119 to r121 are scheduled in vidIQ (times in queue.json): IPO 2027 M Sat 2 Jan 8 PM (SWP M moved to Wed 13 Jan 10 AM). RE-CHECK BEFORE POSTING: Arshad IPO 2027 M and A (Sun 10 Jan 12 PM) if one of the seven IPOs gets a date or price; C (Fri 8 Jan 11 PM) if Zepto brings its IPO back. ITR m and a last use 25 March 2027, or stop if the government moves the 31 December date.
- M VIDEO EMOTIONS (user, 31 Dec 2026, both pages, from reel 118 on): the cartoon character shows feelings with added effects, not only bigger eyes: sweat for fear, hearts and sparkles for happy, and so on. Tool: pipeline/ts-v2/tools/toonvid/emo.cjs, 8 kinds (darr, khush, lalach, gussa, dukh, shock, confuse, idea); use in 4 to 6 places a reel, timed to the voice.
- PLACED 1 Jan 2027 (manager chat): Traders Station reels 121 (M 13 Jan 9 AM) and 122 (M 7 Jan 9 PM) in schedule.json; dukaan M moved to 12 Jan 9 PM. Arshad r122 M 15 Jan 2 PM, r123 M 3 Jan 2 PM (commodity-evening M moved to 14 Jan 8 PM), all in vidIQ. Arshad r124 M 15 Jan 10 AM (full 59 s video from commit c405758; before the RBI decision of 5 February). 2:20 PM check: reel 123 (5 January Gann date) M main Sat 2 Jan 9 PM, B Sun 3 Jan 10:30 PM, A Tue 5 Jan 8 AM, C Wed 6 Jan 10 AM; jane-street M moved to 13 Jan 6 PM; reel 124 (bank account on rent) M 13 Jan 9 PM and 125 (demat charges) M 14 Jan 9 AM, their Trials 9 to 11 Jan; Defence D out of hold, 12 Jan 8 AM (one more try).
- TRADERS STATION TRIALS REFUSED IN BLOCKS (Windsor, "An unexpected error has occurred. Please retry your request later."): 31 Dec 4:05 to 7:34 PM (4 tries) and again 1 Jan from 2:05 PM (2 tries, two different reels). Main reels and carousels keep working, Account Status was green on 31 Dec, Arshad's Trials (vidIQ) keep working. Cause not known; the number of posts in 24 hours was different each time. What is done: no repeated tries, one test (1 Jan: 5:32 PM, sme-ipo C); if it works the evening Trials go out, if not they move to free days and the next test is the next morning (worked at 6:13 AM on 1 Jan). The 5:34 PM test on 1 Jan was refused too: evening Trials moved to 3, 6 and 10 Jan, next test 2 Jan 8 AM. On 1 Jan only 6 Trials had gone out when it began, so 18 a day is not being reached on this page.
- Done up to reel 140 (M, A, B, C each); 101 budget-2027-watchlist-19-share is a request of the user (their own Budget 2027 watchlist), APPROVED by the user on 30 Dec 2026 and READY in folders 2026-12-30-budget-2027-watchlist-19-share-m, -a, -b, -c: best in January, well before Budget 2027 (about 1 February, not notified yet); prices are dated on screen (28 and 29 Dec 2026), recheck them for anything posted after 20 January. M and A the 19 shares with prices, B how far each is below its 1-year high, C the last budget day in the film-clip look. M, A and B use real pictures only because the user asked for that on this reel; it is not the new style. Next reel number: 141. 139 aam-se-share-price (Dhsa5i9Oc6M, 3 Jan 2027, folders 2027-01-03-…): M and B READY, evergreen. 140 loan-ke-saath-insurance-mana (DhsksEAAlNX): M and B READY, best in January 2027. The A of 139 and 140 is a premium 3D video and is pushed when its render is finished (the folder ending in -a is missing until then). 137 itr-4-badlaav (DhsNq06gQiX): READY, best January to March. 138 trading-ya-investing (Dhr2HS2BbzC): READY, evergreen. 133 to 138 are M, A, B (B = cinematic B-roll look). 135 neft-imps-rtgs-upi (DhsSBy9JTK8): READY, evergreen. 136 ek-sip-nahi-3-sip (DhsV5xGJL0J): READY, evergreen. 133 iran-monday-tel-90 (Dhrx54kgPT2, 2 Jan 2027, folders 2027-01-02-…-m, -a, -b): READY, M and A only before Monday 4 January 2027 9:15 AM IST after reading the latest news, B while oil and war are in the news. 134 monday-4-ishaare (Dhr2DIyBdY2): READY, M and A only before Monday 4 January 9:15 AM IST, B is a made-up story and evergreen. 130 pani-puri-stall-se-share (DhrZ0NSJ0NP, 2 Jan 2027, folders 2027-01-02-…-m, -a, -b): READY, evergreen. 131 2027-ki-4-paisa-aadatein (DhrqN1jBa5y): READY, best in January. 132 highway-4-sarkari-kaagaz (Dhrq1FUANyz): READY, evergreen. All three are M, A, B (B = cinematic B-roll look). 128 trading-ek-joote-se (DhqL5dZJaA0, 2 Jan 2027, folders 2027-01-02-…-m, -a, -b): READY, evergreen. 129 5-candle-rang-ka-dhokha (DhqPMwgOtoW): READY, evergreen. Both are M, A, B, where B is the cinematic B-roll look. 126 trading-5-rupaye-ki-patang (Dhpe9atukGF, 1 Jan 2027, folders 2027-01-01-…): READY, kite story for Makar Sankranti, best BEFORE 14 January 2027. 127 5-sarkari-finance-internship (DhpiYonBuKl): READY, DATED: post M and A BEFORE 7 January 2027 (SEBI form 1 to 7, NITI Aayog form 1 to 10 of each month; or again in the first week of February after a fresh check); B (fake internship offers) and C are fine any day. 123 gann-5-january-10-saal-test (stocklifters DhpG2UZzZNn, 1 Jan 2027, folders 2027-01-01-…): READY, post BEFORE 5 January 2027 (our own test on 10 Januaries; C, the confirmation-bias cut, is fine later). 124 bank-account-rent-mule (finance.bros.in DhpCbWdhT8y): READY, evergreen; C rests on one news report, police still checking, so look again before posting C after 20 January. 125 demat-ke-3-charge (genzfinancer DhpKNi1oQFx): READY, evergreen; check the Zerodha and Groww price pages again after 31 January. Keep M and A of each reel some days apart (same body). 121 naya-income-tax-act-2027 (genzfinancer Dhnj4X8JvbG, 1 Jan 2027, folders 2027-01-01-…): READY, evergreen till the Budget of 1 February 2027, then check. M (cartoon with emotion effects) uses another genzfinancer song, its reference has almost no music. 122 ipo-allotment-271-chance (amx_trader Dhnlgk6u_F4, 1 Jan 2027): READY, best 1 to 8 January 2027 (Conceptia lists on 4 January), later fine as an explainer; no word on listing gains. 120 itr-miss-last-date (finance.bros.in DhnEU5UgQwj, 31 Dec 2026, folders 2026-12-31-…): READY. All four speak as if 31 December has passed: post from 1 January 2027, not before. M (cartoon with emotion effects) and A: SMS rule and ITR correction fee, last use 25 March 2027. B the extra tax meter of the updated return (example of Rs 20,000), C film clips. 119 2026-ke-6-scam (finance.bros.in Dhm9mzIhc_l, 31 Dec 2026, folders 2026-12-31-…): READY. M (cartoon with emotion effects) and A: six scams of 2026, best in the first two weeks of January. B the three tricks behind every scam, C the true Delhi digital-arrest case (film clips): evergreen. 118 business-5-sarkari-websites (finance.bros.in DhmX6yChy15, 31 Dec 2026, folders 2026-12-31-…): READY, evergreen. M (cartoon with emotion effects) and A: Udyam, MSME ODR, TReDS, GeM, CBIC notice check. B the 45-day payment rule. C selling to the government on GeM. 117 nifty-gap-january-record (stocklifters DhlTPufTZzY, 31 Dec 2026, folders 2026-12-31-…): READY. M (cartoon) and A: Nifty gap of 336 points and the January record, numbers up to the 30 Dec close, best within a week; do NOT post them once Nifty has fallen into the gap (below 24,296). B gap explained with tomatoes, evergreen. C 5 market dates, post before 12 January 2027. 116 phone-emi-lock-rbi-niyam (1 point of amx_trader DhlHab4upDQ, 31 Dec 2026, folders 2026-12-31-…): READY, best on or right after 1 January 2027, the day the RBI rule starts; evergreen after that. M (cartoon) and A the limits of an EMI phone lock and ₹250 an hour for a wrong lock; B the story of Raju and 3 steps up to the RBI Ombudsman; C film clips, 4 questions before signing. 115 aadhaar-app-biometric-lock (idea finance.bros.in Dhk-qHDhNi5, 31 Dec 2026, folders 2026-12-31-…): READY, evergreen. M (cartoon) and A the Aadhaar App, its history and the biometric lock; B a copied thumb can take money from a bank, 3 steps; C film clips, what happens to an Aadhaar photocopy, 4 habits. 114 new-year-card-apk-scam (idea finance.bros.in DhkY2FTh7bj, 30 Dec 2026, folders 2026-12-30-…): READY and URGENT: M and A only make sense on 30 and 31 December, 1 January at the latest; after that do not post them. C (fake party pass and hotel booking, film clips) in party or holiday season; B (APK installed by mistake, 5 things in 10 minutes) is evergreen. 113 candle-se-aage-delta-footprint (idea chartlifters Dhj_lgTAAHl, 30 Dec 2026, folders 2026-12-30-…): READY, evergreen. M and A how a trader reads who is buying and selling, footprint chart and delta, three red candles at a support with falling selling (example numbers, no guarantee, stop loss); B two same candles with a different delta, look at NIFTY futures not the index; C the film-clip look. "Homma, candles" is told as "kaha jaata hai" because it is debated. 112 annual-report-5-page (idea finance.bros.in DhjzIwPhl9h, 30 Dec 2026): READY, evergreen. M and A five pages to read before buying a share (auditor, management, cash flow, related party, contingent liability); B profit ₹100 crore but cash not in, cash flow statement over 3 years (example numbers); C the film-clip look. M of both uses the reference reel's own music, A, B, C other creator songs. 111 sme-ipo-profit-buyer-kaun (30 Dec 2026, folders 2026-12-30-…, from amx_trader Dhibzm3Oxyu): READY, evergreen, best in a few days; check M and A again once SEBI's 1 share lot rule is in force. 107 to 111 are in the older format with cartoon covers (29 Dec 2026); the files of 107 and 108 were REPLACED in the same folders, so a copy taken before that is the old glow version: use the new file. 110 ipo-fail-paisa-kahan (29 Dec 2026: M and A an IPO that fails to get 90% is cancelled, the money was only blocked and is freed; B SEBI board's four SME IPO changes of 22 Dec 2026, approved but not yet in force: before posting M or B check whether SEBI has notified them; C money still blocked after no allotment, three checks). 109 naukri-ke-saath-5-kaam (29 Dec 2026: M and A five kinds of side work next to a job, company policy first; B part time task scam, call 1930; C tax on side income; evergreen; M uses the music of an older reel of the same creator). 108 dukaan-ke-5-money-rules (idea genzfinancer Dhh3crwB5vh, 29 Dec 2026: M and A five money rules from a shop, padta, 1.5% a month is 18% a year, separate accounts, assets first, keep your word like a CIBIL score; B no-cost EMI still costs about ₹685 in GST and fee on our ₹2,500 interest example; C CTC ₹6 lakh is about ₹42,800 a month in hand in our example; evergreen; M uses the reference reel's own music). 107 mutual-fund-pehla-sawaal (idea genzfinancer DhhpxeUB2Q9, 29 Dec 2026: M and A choose the fund by when the money is needed, not by last year's return; B a 38% fall needs a 61% rise, Nifty took about 10 months in 2020 and about 3 years after 2008; C tax on a ₹2 lakh profit, equity fund ₹9,375 or debt fund ₹60,000 in the 30% slab, recheck C after the Budget of 1 Feb 2027; M uses the reference reel's own music). 106 fd-todi-paisa-kata (idea genzfinancer DhhYlYgB_fX, 29 Dec 2026: M and A one ₹3 lakh FD broken after 2 years costs about ₹6,600, FD ladder instead; B SBI rates from 15 Dec 2026, a 5 to 10 year FD at 6.05% pays less than 2 to 3 years at 6.65%, recheck the rates after 15 Jan 2027; C loan against FD, part withdrawal, maturity date before breaking an FD; M's music is from an older reel of the same creator). 105 paise-ke-6-rules (idea genzfinancer DhhICGIhwo0, 29 Dec 2026: M and A six money rules with the SEBI FY26 F&O figure of 87.7% in net loss; B why UPI does not hurt and 3 things to do; C one question before lending to a friend; evergreen; M's music is from an older reel of the same creator because this one has none). 104 shriram-food-ipo-check (idea amx_trader DhhRIYjOiUt, 29 Dec 2026: M and A lot price, the ₹780 guess and falling profit; B the China stop and big-customer risk from the RHP; C 83% trading and where the IPO money goes; DATED: M only until 30 December 2026, the last day of the IPO; A was re-made on 30 Dec and says the IPO has closed: post it before the listing on 4 January 2027; no apply or avoid view, no grey market price). 103 pm-surya-ghar-portal-4-january (idea stocklifters DhgAi0ho085, 29 Dec 2026: M and A the portal date, subsidy and 31 March deadline; B subsidy by kilowatt; C the new 7 day and 30 day rules; DATED, best before 4 January 2027). 102 conceptia-ipo-paisa-se-pehle (idea amx_trader Dhf5YlTunaL, 29 Dec 2026: M and A what the RHP says against the listing gain guess; B SME IPO rules; C 4 things in an RHP; DATED: M and A must go out before 30 December 2026, the last day of the IPO; no apply or avoid view). 100 asset-allocation-4-bucket (idea paisaclassroom Dhe7841si0p, 28 Dec 2026: M and A the four buckets equity, debt, gold, cash; B rebalancing with a 60/30/10 example; C two friends and a 40% fall; all numbers are examples, no advice; evergreen, any day). 99 ipo-2026-report-card (idea finance.bros.in DheyHZlgqTy, 28 Dec 2026; the year's 128 IPOs: M and A the report card, B buying on the listing day, C who put in the most money and how to read the P/E; best before mid January; no buy, sell or apply advice). tools/patchseg.sh renders one short part of a finished reel again and joins it in, without rendering the whole reel. 98 oswal-cables-ipo-kamaai-karz (idea amx_trader DheqWI4uyNY, 28 Dec 2026; first reel in the HQ look with whole reference scenes, and with the even speaking speed; DATED: the IPO is open 28 to 30 December, so M and A must go out before the evening of 30 December; B is about debt, C about the SEBI word on GMP; no GMP number is shown, and it is no apply or avoid advice). 97 jio-payments-bank-17-minute (genzfinancer DhdSLLdJBQB, 28 Dec 2026: ₹3.63 crore in 17 minutes through a software vendor; B is about mule accounts, C about the RBI alert; M, A and C are news, post within 2 to 3 days). 96 traders-community-photo-story (the user asked for the Arshad page's photo and video community reel on this page too, 27 Dec 2026; first reel of this page with full-screen stock photos and clips behind its own layout; same scripts, new voice; keep it days apart from 88, whose M opens with nearly the same hook, and not on the same day as reels/2026-12-27-arshad-community-photo-story; JOIN comments need a reply with the link; look made with d96.py, patch_x96.js and bg96.py in pipeline/ts-v2/tools, stills and renders with NOZ=1; stock photos and clips are not in this public repo). 95 sarkari-app-store-farzi-apk (idea finance.bros.in DhcobqlALTY; the government's own app store apps.gov.in and fake APK files; M and A are news, best in the next few days; B and C stay useful later). 94 fraud-paisa-wapas-rbi-niyam (idea amx_trader DhcXuYmuuPh; RBI money-back rule for fraud from 1 January 2027; M opens with the December bank attacks, best before or around 1 Jan 2027; A, B, C work through January; not scheduled by the maker). 93 70-off-naye-shopping-niyam (idea finance.bros.in DhcLRhog5eH; new e-commerce rules from 1 January 2027; M and A are news, best before or around 1 Jan 2027; B is the maths of a fake discount, C the complaint steps with 1915; not scheduled by the maker). Latest: 79 five-banks-cyber-attack, 80 transline-ipo-company-zero (IPO closes 30 Dec 2026), 81 flight-cancel-refund-rights, 82 365-day-saving-challenge (best before 1 Jan 2027), 83 ayushman-70-plus-free-cover, 84 mercury-to-gold-claim (moving news: check for a new lab result before posting). 85 sona-1-lakh-ke-neeche (best before 27 Jan 2027; check the gold rate first). 82 to 85 were not posted or scheduled by the maker; order is up to the Social Media Manager. 88 chhote-traders-community-join (user sent reel DhU5hX0C6fz for both pages; every version says comment JOIN, so someone must reply with the group link). 89 whatsapp-sim-binding-rule (idea finance.bros.in DhaYsk3gu5Z; M and A say "from 1 January", so best before 1 Jan 2027; C is about the scam message and stays useful later). 90 jane-street-expiry-kahani (Jane Street on expiry day; keep every number as "SEBI ke mutabik" and say the case is open; recheck the case before posting after January 2027). 91 gold-kharidne-ke-4-tarike (4 ways to buy gold; evergreen, but recheck the GST rate and whether new Sovereign Gold Bonds have started again). 92 cheque-kaise-bharein (idea amx_trader DhZ0-c4u_iW; its cheque pictures used, cropped; B says the viral "1 January 2027" cheque book message is fake, so B is best around 1 Jan 2027; M, A and C are evergreen).
- **MUSIC CONTINUES FROM SLIDE TO SLIDE (user, 30 Dec 2026: "for carusol Music needs to continued with each slide and not to get it restart").** One long song is cut into parts that follow each other, so slide 2 carries on where slide 1 ended: `python3 pipeline/carousel/music_flow.py <bed id like educational-5, or a song file> <out dir> <slide 1> <slide 2> ...` makes slide-1-music.mp4, slide-2-music.mp4 and so on (about 15 s each, whole bars) and checks them. Do NOT use music_all.sh any more: it put the same first 15 seconds on every slide. Every slide still has music; push them all and post them all as `video_url` items, never as `image_url`. Limit: each slide is its own video, so a fast swipe jumps ahead in the song.
- Carousels (user, 26 Dec 2026): made from stockmarket_times and business.standard only (aismmarkets moved to the Arshad page (user, 28 Dec 2026: "ok shift 2 to arshad for carousels")), in the locked carousel theme. Use the reference images of that creator's post as the photo scenes, cropped so no logo, handle, text or face shows (user, 26 Dec 2026: "Hope u will be using the reference images of specific creator like we do earlier"); own 3D art only fills the gaps. Finished sets are in `carousels/<date>-<topic>/` (slides, caption, notes), source and rules in `pipeline/carousel/README.md`. The Social Media Manager schedules them, at most one a day, 12:00 PM IST. Every carousel needs music (user, 26 Dec): `pipeline/carousel/music.sh` turns slide 1 into a 15 s video with the next in-house bed. Days, music and posts are in `carousels/schedule.json`: 26-30 Dec booked by the "TS post" tasks, bank-cash-crunch 31 Dec 12 PM (re-check its numbers first; today only if Vedanta is moved to 31 Dec). Next free day: 1 Jan. Carousel 2 READY: `carousels/2026-12-27-upi-fraud-1701-crore` (UPI fraud numbers and the 1 January RBI payout rule; best posted by the first week of January).
- Carousel 9: carousels/2027-01-03-rbi-new-notes (READY, stockmarket_times DhsqevCk-LP, best in the first half of January 2027). Arshad's carousel of the day: carousels/2027-01-03-arshad-soya-hua-account (READY, topic of aismmarkets Dhrk2DIFhd9, own drawings, any day in January).
- Carousel 8: carousels/2027-01-02-import-duty-cuts (READY, topic of business.standard Dho8aWFn8Ql, best in the first half of January 2027). Arshad's carousel of the day: carousels/2027-01-02-arshad-atm-band (READY, topic of aismmarkets DhqYWRJgZN0, own drawings, any day in January).
- Carousel 7: carousels/2027-01-01-dalal-street-2026 (READY, from stockmarket_times DhnsHBKkscd, a year-end recap, best 1 to 7 January 2027). Arshad's carousel of the day: carousels/2027-01-01-arshad-ipo-lock-in (READY, topic of aismmarkets DhmpDVio912, own drawings, best in January, at the latest before 24 March 2027).
- Carousel 6: carousels/2026-12-31-yes-bank-smbc-deal (READY, from stockmarket_times Dhk78SuAOT0, best in the first days of January, at the latest before the vote on 23 January 2027; the deal is not done yet). Arshad's carousel of the day: carousels/2026-12-31-arshad-sector-returns-2026 (READY, topic of aismmarkets DhkAzAuo0YC, own drawings, NSE index data to 30 December, best 31 Dec to 7 Jan).
- Carousel for 30 Dec 2026: carousels/2026-12-30-railway-bill-penalties (READY, from stockmarket_times DhiPL4GAHNF, best 30 Dec to 2 Jan; 1 Jan 2027: NOT posted, the President signed it on 31 Dec and it is in force; slides and caption CORRECTED on 1 Jan, booked Mon 4 Jan 12 PM. UPI fraud carousel went out on 1 Jan instead). Arshad's carousel of the day: carousels/2026-12-30-arshad-fii-vs-sip (READY, topic of aismmarkets DhhAjbeo9mJ, own drawings, best before 5 Jan).
- Carousel for 29 Dec 2026: carousels/2026-12-29-china-ai-hackers-lesson (READY, from stockmarket_times Dhfhtcdkl4P, best 29 to 31 Dec). Arshad's carousel of the day: carousels/2026-12-29-arshad-bank-data-4-locks (READY, from aismmarkets DhephbEo7qM; check first whether Bank of Baroda has said anything new).
- Carousel for 28 Dec 2026: carousels/2026-12-28-bank-app-down-5-things (READY, timely: best 28 or 29 Dec; check first whether Saraswat Bank's app is back).
- Video tools (user, 26 Dec 2026: "Install All Repos And Use it wherever required"): which tool for what, and the reinstall script, in `pipeline/video-tools/README.md`. Free transcripts: `pipeline/video-tools/transcribe.py`.
- Pull with rebase before every push (another session pushes too). Copyrighted audio and personal details never go in this public repo.

## Who / what
- Instagram account: **@traders_station____** ("Traders Station · Learn & Earn"), Hindi/Hinglish trading and personal-finance reels.
- Workflow: the user sends a reference reel link, and Claude makes an **original** Traders Station version of it (own script, facts checked, the reference's own images and clips used by START HERE rule 1).
- **Personal account (since 15 Dec 2026): @arshad_76__**, the user's own account for personal branding.
  - Theme: **founder journey** (building Traders Station, trader community, creator life), **faceless, AI voice** (same voice as START HERE rule 3).
  - Films for it show **@arshad_76__** on screen (avatar monogram "A"), not the Traders Station logo/handle.
  - Keep the two apart: Traders Station explainers go on @traders_station____; personal-brand films go on @arshad_76__.
  - (Old rule "never post to @arshad_76__" is lifted for personal-brand content only.)
  - **The accounts are separate.** Rules the user gives for @arshad_76__ are NOT applied to Traders Station (user, 15 Dec 2026: "Dont apply anything to Traders Station account. This is different account").
  - @arshad_76__-only content rules (details in brand.md): **Hook bank** (7 hook formulas from reel DfH6n1lu1E4; a different one per version, logged in post_captions.md; personal claims only if true)
    and **Share-first strategy** (from reel DfZlgCCB3Hw: one send-worthy insight that makes the viewer feel smart, a screenshot-able share moment, a share CTA "ye us dost ko bhejo jo…"; rank trial reels by shares first).
  - **Six-pack per topic (from 15 Dec 2026, @arshad_76__ only):** every new topic = 6 versions, each with a DIFFERENT hook (6 of the 7 hook-bank formulas)
    AND a DIFFERENT style (A comic-history, B midcentury-toon, C sci-fi-toon, D rubber-hose, E cel-anime-80s, F manga-panels), each with its own clearly
    audible in-house background music bed (≈0.32 in the mix). Details: brand.md → "Six-pack per topic".
- Post nothing, on either account, without the user's explicit approval of that exact post.

## POSTING PLAN FROM SUN 27 DEC 2026 (approved by the user on 26 Dec; replaces the caps, the 3-hour main slots and the Arshad times in the 25 Dec plan below)
- **NEWEST, user, evening of 26 Dec 2026: 15 to 18 TRIALS A DAY ON EACH PAGE** (mains and carousel on top), in rounds: A of every topic, then B of every topic, then C, then D-F of older topics; a topic never repeats within 24 hours of its last post on that page, main and carousel included (plan 25 hours or more). Nothing ready is held: D, E, F are lined up too (user: "Dont hold them Lined up them aswell , but topic should not repeat in last 24 Hours"). One an hour, never 12, 3 or 6 AM.
- JOIN / WhatsApp invite reels: user, 27 Dec 2026 evening: "Group is open". This replaces "both groups are full" (26 Dec); these reels stay at their planned times.
- **3 MAINS A DAY ON EACH PAGE from Mon 28 Dec 2026** (user, 27 Dec: "Start 3 mains tomorrow"): Traders Station 9 AM, 3 PM, 7 PM; Arshad 10 AM, 2 PM, 8 PM. Best 3 topics a day; only 2 if there is no good third. Review after one week (3 Jan). Mains in stock last to Sun 3 Jan on both pages, plus Traders 3 PM and Arshad 2 PM on Mon 4 Jan. Lined up 27 Dec 8:20 PM: Traders RBI fraud refund rule M Tue 29 Dec 3 PM, sarkari app store M Wed 30 Dec 3 PM; Arshad Nifty laal saal M Tue 29 Dec 2 PM, silver FOMO M Wed 30 Dec 2 PM, demat M Sun 3 Jan 10 AM.
- Traders Station: mains (M) 9 AM, 3 PM and 7 PM; carousel 12 PM with music; Trials 7, 8, 10, 11 AM, 12, 1, 2, 4, 5, 6, 8, 9, 10, 11 PM. Times: pipeline/trial-reels/schedule.json.
- Arshad: mains 10 AM, 2 PM and 8 PM (different main times for each page); Trials 7, 8, 9, 11 AM, 12, 1, 3, 4, 5, 6, 7, 9, 10, 11 PM; one Arshad carousel a day about 5:30 PM with music when one is READY. Times: queue.json "_moves_2026_12_26_e". Both pages are filled to 15 Trials a day for 27 Dec to 2 Jan (3 Jan: Traders Station 11, Arshad 7).
- STOCK: 15 Trials a day uses 5 new topics a day per page (A, B, C each). Stock ends on 3 Jan 2027, so new topics are needed from then on.
- Lined up 27 Dec 2026, 2:20 PM check: reel 93 (70% off rules) M main Tue 29 Dec 9 AM, B Wed 30 Dec 10:30 AM, C Fri 1 Jan 1:30 PM, A Sat 2 Jan 3:30 PM; SEBI 1-share M moved to Thu 31 Dec 7 PM (later moves: see schedule.json). Arshad r86 (YES Bank) M main Mon 28 Dec 8 PM, B Tue 29 Dec 9:30 PM, A Wed 30 Dec 10:30 PM, C Fri 1 Jan 12:30 PM.
- STORIES, NEWEST (user, 31 Dec 2026: "The story that you are posting is not correct I want posted Content to share on story"; chose reminders): Claude posts NO Stories on either page. The user shares the live post by hand in the Instagram app (share button, Add to story); the task "Story share reminders (both pages)" reminds them once after each main feed post, carousels included, never for Trials. pipeline/stories/stories.json records each reminder. This replaces the older Stories line below.
- STORIES (user, 26 Dec 2026): every main feed post, carousels included, also goes on that page's Story. Traders Station: task 'Stories for main feed posts' (9:20 AM, 12:20, 7:20, 9:20 PM), pipeline/stories/. Story limit 60 s, so longer reels are cut at a pause. No added text line on any Story ('Poora video hamare page par dekho' and the like: user said avoid it, 26 Dec 2026). Arshad (Windsor account 17841445971713416, connected 26 Dec 2026): same task, 1:20 PM and 8:20 PM; feed posts still go through vidIQ. Trials never go on Story.
- If Instagram gives a warning ("Try again later", Trials at 0 views for 12+ hours, Account Status not green), halve everything for 48 hours.
- Order: deadlines and dated news first, then strongest topics. Mercury to gold is moving news: check for a new lab result before each post.
- Arshad main (1 PM, then 8 PM): Sun 27 bank cyber attack, Transline IPO; Mon 28 COVID is back, SME IPO; Tue 29 MedTech, RBA gold; Wed 30 US job, MCX evening; Thu 31 bank cash, 2027 predictions; Fri 1 Jan cash at home, Lok Adalat; Sat 2 LIC, SWP; Sun 3 six websites, WhatsApp; Mon 4 1 PM Nifty Wednesday. Next free: Mon 4 Jan 8 PM.
- Traders Station next free main: Mon 4 Jan 9 AM. Reels 82-84 are scheduled. Trials: see the order rule below.
- **NO ARSHAD VIDEOS ON YOUTUBE (user, 27 Dec 2026: "Dont Post Arshad Videos On Youtube").** This ended the 26 Dec rule that Arshad M reels go on the Traders Station channel. The daily 1:41 PM upload task is switched off. Five uploaded Shorts were kept private (not deleted); three from 26 Dec are still public until the user decides. See pipeline/arshad-trials/youtube.json.
- **TRIAL ORDER RULE, both pages (user, evening of 26 Dec 2026):** rounds as above; this replaced the 3-days-apart rule of that afternoon. Known risk: Instagram limited nse-vs-jio-ipo-c on 26 Dec ("looks like something you've shared before") because only its first seconds differed from B and M. If the warning comes again, halve both pages for 48 hours and tell the user. Traders Station topics from 24 Dec have 3 bodies (M/A/D, B/E, C/F), older ones 1; Arshad topics have 1, except the newest (bank cyber, US job, six websites, LIC, SWP, predictions, Lok Adalat), which have 3.
- Video sessions: for new topics make M, B and C three really different videos (own script, voice and slides). A, D, E, F with only a new hook are repeats.
- HOLD LIST CLEARED (user, 26 Dec 2026: "Ok Line Up All 35 Versions", "Also the evergreen versions"): 25 of the 35 have times in schedule.json, 31 Dec to 8 Jan; 21 evergreen E/F versions moved up to a week later to make room. 8 were not lined up because the same video is already live (same audio, same frames, only a slight zoom): loan-list-b, sasta-share-b, top10-companies-a, govt-schemes-v3-b, 10-mutual-fund-types-a and -b, 7-money-rules-a, sip-3-mistakes-a; and trading-from-zero-day01-main has no video. 2026-12-16-trader-group-single showed the "Trade with Arshad" character, so it was not for Traders Station. DELETED on the user's word, same evening ("Delete all not Lined Up videos and there data"): the whole folders (video, caption, covers, notes) of these 10. Their names stay in "skip" so nothing posts or remakes them; "hold" is empty. Do not restore them. SKIP FOLDERS (user, 26 Dec 2026: "delete the 64 older folders if its already uploaded on Insta on Youtube"): checked all 64 against both. Only 21-december-gann-date-a and atomberg-ipo-a are live on both, so only those two folders were deleted. Then, on the user's word ("Ok delete that 35 and there data"), also the 35 that were on Instagram only: Arshad group-open (8), trader-community a, c-f, trading-zero a-d, four-order a-d and f, day01-v2 a-f, day01-trading-zero; Traders Station gann-date b, c, atomberg-ipo b-d, hormuz-attack-indian-crew-c. Do not restore them. Then the last 27 skip folders too ("Yes delete these 27 aswell"), so no skipped folder has files left: Arshad trader-group a-f, trader-community-b, trading-zero e, f, four-order-e, day01-v2-street, 2026-12-21-arshad-day03 (videos, captions, covers; all 7 were sent to Instagram on 21 Dec) and 15 Traders Station folders without video. Last commit that still has them: 01b722d. groups-full-new-groups-a/b/c (6, 7, 8 Jan) say both groups are full: the user confirmed on 26 Dec 2026: "Yes both Groups are really full", so they go out as planned. DELETED on the user's word, 26 Dec 2026 ("Remove or delete the IPO or Date Based videos from Github now"): the videos of 12 held versions that will never be posted: 21-december-gann-date a-c, atomberg-ipo a-d, oyo-ipo-7-terms a-c, ipo-breakout-3-stocks-c, sagar-defence-ipo-m. Same evening ("Delete the Old news also"), 11 more: hormuz-attack-indian-crew-c, india-us-deal-tariff-edge-c, india-us-trade-deal-b, iran-oil-hormuz-crude-c, samba-tunnel-d and v2-d, emergency-memoir-v2-c and d, mid-air-refueling-3d-a, 1024-trader-scam-c, 5-stocks-near-breakout-a. Captions, covers and notes stay; they are in posted.json "skip". Do not restore them. Check a version's hook and caption for dated words (agle saal, New Year, IPO dates) before choosing its time.

## SOCIAL MEDIA MANAGER PLAN (both accounts, 25 Dec 2026, 1:45 PM IST, newest)
**NEWEST (user, 27 Dec 2026: "Go as per your suggestions"), both pages:** the best 2 new topics a day get the main feed; the M of every other topic goes out as a TRIAL (Traders Station: -m folder in "slots"; Arshad: queue name ends "-M-as-trial"), no Story. Up to 18 Trials a day in total. News jumps the queue, evergreen takes the first free days. About 5 new topics a day per page. This replaces "All M go on the main page" below.

User rule: the manager decides which video goes first after checking topic, hook and content. All M go on the main page every 3 hours from 3 PM on 25 Dec (9 AM, 12, 3, 6, 9 PM IST; never 12, 3 or 6 AM). A-F go on Trial at the manager's times, as many a day as Instagram's limit allows. Applies to @traders_station____ and @arshad_76__, kept separate.
- Daily caps set by the manager: Traders Station 16 Trials, Arshad 14 Trials (8 AM-9 PM, 1 an hour), plus 5 main page posts each (and 1 Traders Station carousel). If posts start failing or hang on "preparing", go back to 12 Trials.
- Order logic: deadlines and dated prices first, then money rules, fraud and savings topics, evergreen lessons next, community/WhatsApp calls last. One version of a topic per day on Traders Station.
- Traders Station: times are in pipeline/trial-reels/schedule.json. sagar-defence-ipo-m deleted (IPO closed 24 Dec).
- Arshad main page: Fri 25 Dec 3 PM Zerodha/Acko, 6 PM UPI MDR (r68), 9 PM Dal Lake fire (r69); Sat 26 9 AM 2027 holidays, 12 PM e-challan, 3 PM 10 smallcaps (r72), 6 PM gold 3 dates, 9 PM MSEDCL; Sun 27 9 AM Nifty Wednesday, 12 PM RBA gold, 3 PM Transline IPO (r73). 6 PM SME IPO, 9 PM bank cash. Mon 28 9 AM COVID is back (r70). 12 PM MedTech sector (r71), 3 PM MCX evening. 6 PM WhatsApp CTA. Next free: Mon 28 9 PM.
- Arshad Trials: COVID B-F moved up to Sat 9 PM and Sun-Wed 8 AM. UPI MDR (r68): A Fri 25 9 PM, B-E Sun-Wed 9 PM, F Thu 31 12 PM, all scheduled. Dal Lake (r69): A Fri 25 10 PM, B-F Sat 26 12, 1, 3, 4, 5 PM; the 2 traders-group and 3 WhatsApp Trials from those slots moved to Thu 31 1-5 PM. COVID is back (r70, corrected v2): A Sat 26 2 PM, D Sun 27 3 PM, E Tue 29 3 PM, B Wed 30 3 PM, C Thu 31 8 AM, F Thu 31 6 PM; the e-challan and MCX Trials from those slots moved to Thu 31 7, 8, 9 PM and Fri 1 Jan 9 AM. Fri 1 Jan: 8 AM MedTech D, 9 MCX E, 10 MedTech B, 12 PM A, 2 F, 4 C, 6 E. 10 smallcaps (r72) Fri 1 Jan: D 11 AM, B 1 PM, A 3, C 5, F 7, E 9 PM. Transline IPO (r73): Mon 28 A 11 AM, C 1 PM, D 6 PM; Tue 29 E 11 AM, B 1 PM, F 6 PM; the Trials from those slots moved to Fri 1 Jan 8 PM (holidays C) and Sat 2 Jan 8 AM holidays E, 9 RBA C, 10 SME rules D, 11 bank cash D, 12 PM RBA E. Next free Trial slot: Sat 2 Jan 1 PM. Top 5 swing: 7 versions still held.
- User, 25 Dec: SEO keyword trick on every reel. Claude writes 6-8 real search terms per topic (no ChatGPT), saved in pipeline/trial-reels/keywords.json; pipeline/trial-reels/keyword_text.py adds them as small faint text at the bottom, and Traders Station captions carry a Keywords line. Traders Station: the hourly task does it. Arshad: main page reels use the *_M_kw.mp4 copies; Trials scheduled before 25 Dec 3 PM do not have it. Run the script on every new Arshad reel before upload.
- User, 25 Dec: check GitHub first before posting main or Trial, so the latest reel is not missed. The manager checks at 8:20 and 11:20 AM, 2:20, 5:20 and 8:20 PM IST.
- Video sessions: when a reel is ready, set its status to "ready" in ready_for_manager. This replaces the older slot lists below.

## STANDING RULE: this session only makes videos (@arshad_76__, 25 Dec 2026, newest)
User: "You just have to make video and send it to Github / Social Media Manager will Decide which will Go first and Sceduling".
- Make the video, covers and captions, push to reels/<folder>/, add it to `ready_for_manager` in pipeline/arshad-trials/queue.json. Stop there.
- Do NOT schedule, move or post new reels. This replaces the older slot and order rules for new reels.
- Posts already scheduled before this rule stay as they are unless the user or manager changes them.

## Standing rules (short version; brand.md wins if they differ)
- **Versions (from 21 Dec 2026, replaces the A–C rule):** ONE look only, theme **A** (dark map-explainer kit, DrukX/Inter). Every reel gets **7 hook versions, M + A–F**, same body, different opening hook (hook audio, hook title HOOKH, hook visuals HOOKE, captions):
  | Ver | Hook type | Paired effect | Example |
  |---|---|---|---|
  | M | Curiosity gap (opening title + cover) → main feed | Because | "Zyada log nahi jaante ki…, aur ye bahut easy hai" |
  | A | Relevant question | Confirmation bias | "Aapko bhi lagta hai na ki…?" |
  | B | Identity framing | Barnum | "Agar aap beginner ho jo…, ye reel aapke liye hai" |
  | C | A vs B | Illusion of control | "BUY ya SELL?" |
  | D | Contrarian take (calm tone) | Reactance | "[Popular method] sabse slow tareeka hai. Compare karte hain." |
  | E | Problem-solution | Unit bias | "Sabse simple tareeka, bina [painful step] ke" |
  | F | Percentile ladder | Optimism bias | "Agar aap X aur Y samajh gaye, aap top 50% beginners mein ho" |
  - M = main feed reel (its frame at 2 s is the cover); A–F = Trial Reels.
  - Pipeline: version letter only picks hook/timeline; look comes from `?look=` (default A) in web/index.html. listreel VERS default MABCDEF; run_reel.sh renders 4 at a time. spec.py needs HOOK/HOOKH/HOOKE keys M,A,B,C,D,E,F and audio/hook{M..F}.wav.
  - Reels 55–57 were made under the old A/B/C rule.
  - **Each version applies its effect everywhere** (hook voice, HOOKH title, HOOKE visuals, caption + CTA), not just the hook words. Full rules and honesty guards: `brand/hook_effects.md` (from the "psychology that sells" cards, reference58 DhKvvLUhY0h; that link was a framework, not a topic).
- **Deliverables:** only the full-mix videos, no "_nomusic" copies. Plus a `post_captions.md` per reel.
- **Length and order:** same length and line order as the reference. Never speed up the voice; cut words instead.
- **Script:** Stakes → Big Question → Head Fake → Re-hook. Facts must be verified; flag anything unconfirmed.
- **Voice:** Speko until its credit is used up, then AI Awaaz "My Voice" (the user's clone), voice_id AIA-3F8Q-DX7F-EC97, model v2, hi-IN, speed 1, natural pace (START HERE rule 3).
- **Look:**
  - Dark theme, logo, @traders_station____ handle.
  - No borders, frames or "safe-zone" boxes.
  - Keep content inside y≈700–1200 (captions sit around y 1290).
  - No "AI" text on screen. Use Instagram's AI-label toggle instead (always ON).
  - Show a map with flags whenever a country is mentioned.
- **Every reel gets:** house SFX kit, motion graphics, and a soft in-house background music bed (−14 LUFS).
- **Mood songs:** Informational / Challenge / Motivational / Deep. The table is in brand.md (from reels DdXP2FTOhfj and DdcQ6xhOOQ5).
  - These are copyrighted, so they are never baked into the file and never pushed to this public repo.
  - Name the song in post_captions; the user adds it in the Instagram app.
- **GitHub:** every creation is saved in this repo (`reels/<date>-<slug>-<v>/`, sources in `pipeline/ts-v2/reels/reelN/`).
- **Privacy:** never put the user's personal details (e.g. email) in the repo or in requests to outside services.

## Pipeline (code in `pipeline/ts-v2/`)
1. `tools/newreel.sh N`: clone the template into reelN.
   - Canvas 2D scenes in `web/scenes.js`; geo map JSON; kits kitA/B/C.
2. **Voice:** Speko synthesize the body plus each hook, then `tools/grab_tts.py`; after the Speko credit is used up, AI Awaaz generate_speech and curl the audio_url (START HERE rule 3).
   - Transcribe with word timestamps to get caption timing.
   - Optional cuts: `cut.py` → `audio/cuts.json`.
3. `build_tl.py`: captions (BODY0 + HOOK per version) → `web/tl_V.json`.
4. Write `web/scenes.js` (BEATS, heads, draw per beat).
   - Check with `stills.sh V`, which makes the contact sheet `stills/sheetV.jpg`.
5. `audio/synthN.py V`: procedural music bed + house SFX.
6. `tools/run_reel.sh N`: render A–C (Playwright frame-by-frame, 30 fps, 1080×1920) and mix at −14 LUFS.
7. `tools/push_reel.sh N slug "title"`: export to `reels/`, commit, push.
   - Traders Station source now exports to `pipeline/ts-v2/reels/ts-reelN/` (the plain `reelN/` numbers 24/25 are the @arshad_76__ session's).
8. **List reels shortcut:** `tools/listreel.py N [tl|scenes|synth|all]` builds everything from one `reelN/spec.py` (TITLE, BEATS, HEADS, HOOKH, HOOK, BODY0, HOOKE, BODYE, TURN, Q, RISERS). Element kinds: icon, num, lab, tag, stamp, burst, flag, mark, bar, card, follow.
   - Speko TTS caps a clip at about 150 s; split longer bodies and concatenate.
   - Stock data: Dhan MCP historical tool (search → securityId → daily candles). As of 17 Dec 2026 it needs sign-in again (claude.ai connector settings).
   - 3D reels: render a Three.js scene to an offscreen WebGL canvas and drawImage it after `K.bg` (see ts-reel35 `g3.js`, `patch3d.py`; kit C draws it through `K.inLo` for the pixel look).
   - Posting to @traders_station____: Windsor.ai `instagram_create_video_post` (account 17841438451897494), trial_params MANUAL, is_ai_generated true, video_url = GitHub raw URL. vidIQ is limited to @arshad_76__.

## Reels made (all in `reels/`)
| # | Topic | Versions | Notes |
|---|---|---|---|
| 10–16 | Stanford AI paper, Atomberg IPO, vada pav, 10 profitable cos, loan/repo, sasta share, 21 Dec | A–D | |
| 17 | Strait of Hormuz attack on Indian crew (14 Dec 2026) | A–D | news |
| 18 | India–US interim trade deal signed in Miami | A–D | news |
| 19 | OYO (PRISM) IPO, 7 terms | A–C | bidding closed 15 Dec; listing 18 Dec |
| 20 | 7 insurance types + PMSBY (₹20/yr, ₹2 lakh, age 18–70) | A–C | evergreen |
| 21 | 1,024-number "Baltimore stockbroker" scam | A–C | evergreen |
| 22 | 1 Jan 2027 bank rules (SMS ≤₹500, fraud comp ₹25k, no forced insurance) | A–C | post before 1 Jan |
| 23 | FD vs tax and inflation | A–C | evergreen |
| 24 | **@arshad_76__**: "trader community" call (share setups, like, feedback; comment IN / DM) | A–F | personal account; 24 s; source `pipeline/ts-v2/reels/reel24/` (new self-contained renderer `web/film.js`) |
| 25 | **@arshad_76__**: "trader group ban raha hai" follow-up (rules: genuine traders, no randoms, no tips sellers, seats limited; follow + comment IN, link in DM; send to a trader dost) | A–B | personal; 30 s; hook bank #1 + share-first; looks from refs Dg4I6ksuBSE (doodle on grid paper) and an uploaded clip (cartoon mascot on sunbursts); source `pipeline/ts-v2/reels/reel25/`; plus one version per hook bank formula #2–#7 (`reels/2026-12-15-group-open-hook{n}/`, looks alternate B/A); all 8 POSTED |

| TS 24 | India–US deal: 50% → 17% tariff, India vs Bangladesh/Vietnam (Dg-WcB6z39I) | A–C | `ts-reel24` |
| TS 25 | 5 free sarkari job/internship websites (Dg-YzYETWsn) | A–C | evergreen |
| TS 26 | 5 govt business schemes: Mudra, PMEGP, Stand-Up, SVANidhi, Jan Samarth (Dg-I6QeBNWs) | A–C | evergreen |
| TS 27 | 7 money rules: 50-30-20, EF, 72, 20-4-10, 100, 4%, double loss (Dg-NKRppo5L) | A–C | evergreen |
| TS 28 | 3 SIP mistakes: regular plan, expense ratio only, one fund (Dg90U1_hTVd) | A–C | evergreen |
| TS 29 | 10 mutual fund types (Dg9Y3XrhBiW) | A–C | evergreen |
| TS 30 | 5 stocks near breakout, prices at 14 Dec 2026 close (Dg-bwMxRfnx) | A–C | post fast, levels go stale |
| TS 31 | Traders Station community call (from @arshad_76__ Dg-b0CcBilD) | A–C | keyword "IN" |
| TS 32 | Trader group ban raha hai + rules (from Dg-io8OoNDl) | A–C | keyword "IN" |
| TS 33 | Trader group: 3 steps to join (bio link) | A–C | keyword "IN" |
| TS 34 | Groups full → new groups, comment "LET'S GROW" (exact copy of DhAGSGFBPVq) | A–C | Trial post pending approval |
| TS 35 | Mid-air refueling explained in **3D** (Three.js, ref DhAMWy5hPkv) | A–C | 3D layer `web/g3.js` + `patch3d.py`; ~69 s |
| TS 36 | Event day: Nifty top/bottom on big events (ref DhAxBkjAZcv) | A–C | chart element via `patchspark.py`; 2026 points unverified (Dhan sign-in) |
| TS 37 | Trading from zero · Day 1: trading kya hai (ref Dg2cTi0hnhs; colour grid from De37Qbfodht) | A primary (feed, no hook) + B, C trial | our usual layout + colour grid per version via `patchpal.py`; reference illustrations via `patchpic.py`; captions now fade in (core.js) |

Each reel folder's `post_captions.md` has the captions, hashtags, fact base and mood song.

## Open items
- **Nothing from reels 17–23 has been posted yet.** Posting needs the user's explicit OK per post.
- **Reel 24 POSTED 15 Dec 2026 on @arshad_76__**, all six as Trial Reels (manual graduation, AI label ON, slight zoom-out baked in, 0.94–0.95 with blurred edges), via vidIQ:
  A https://www.instagram.com/reel/Dg-btbOv4wd/ · B https://www.instagram.com/reel/Dg-bzeoh1fY/ · C https://www.instagram.com/reel/Dg-bzFeTtSV/ ·
  D https://www.instagram.com/reel/Dg-b5klzWGf/ · E https://www.instagram.com/reel/Dg-b0CcBilD/ · F https://www.instagram.com/reel/Dg-b0tuCW6Y/
  No song added (in-house bed only). Next: compare trial stats, share the winner to followers in the app, reply to "IN" comments/DMs.
- **Reel 25 POSTED 15 Dec 2026 on @arshad_76__**, all 8 as Trial Reels (manual graduation, AI label ON, slight zoom-out baked in), via vidIQ. Rank by shares first (share-first rule):
  hook #1 A https://www.instagram.com/reel/Dg-imNFB6cO/ · hook #1 B https://www.instagram.com/reel/Dg-isSEsAy-/ · #2 https://www.instagram.com/reel/Dg-inVwod42/ ·
  #3 https://www.instagram.com/reel/Dg-iqUJyVR8/ · #4 https://www.instagram.com/reel/Dg-ioKChe3u/ · #5 https://www.instagram.com/reel/Dg-io8OoNDl/ ·
  #6 https://www.instagram.com/reel/Dg-ipNqoVI9/ · #7 https://www.instagram.com/reel/Dg-ipnGBg_D/
  - The user approved posting all hook variants (incl. the personal-claim hooks #2, #4, #5, #7).
- Posting route: vidIQ `vidiq_instagram_publish_reel` (account id 29437730042558335 = @arshad_76__). If it fails with "access expired" (Meta code 190), reconnect with `vidiq_social_account_connect` and retry.
- **Unanswered question to the user:** should git history be rewritten to purge removed news photos? That needs a force-push, so don't do it without a yes.
- **"Zoomed trial versions" (`-v3-` folders):** these appeared in the repo from another session; they weren't made by the reel 17–23 session.

## Reel 26 (16 Dec 2026): six-pack topic 1 "Trading from zero", @arshad_76__, ALL 6 POSTED as Trial Reels (MANUAL, AI label on)
- From the user's refs DhABYJ_saSn + Dg_vHuMPGE7 (original script, own words). A #1 comic-history, B #2 midcentury, C #3 sci-fi, D #4 rubber-hose, E #5 anime, F #6 manga. Bed 0.32.
- Files: reels/2026-12-16-trading-zero-{a..f}/, pipeline/ts-v2/reels/reel26/. Hooks #2/#4/#5 are personal claims: confirm true before posting.
- Links: A https://www.instagram.com/reel/DhALRc6hC14/ · B https://www.instagram.com/reel/DhALSX7wbbK/ · C https://www.instagram.com/reel/DhALSM5haYW/ · D https://www.instagram.com/reel/DhALSyVpVHQ/ · E https://www.instagram.com/reel/DhALS-cB9N2/ · F https://www.instagram.com/reel/DhALUFaKa4Z/
- Next: Topic 2 six-pack from ref DhABYJ_saSn = "4 cheezein seekho, isi order mein" (Price Action, Fundamentals, Risk Mgmt, Psychology #4 sabse zaroori). No fake links.

## Reel 27 (16 Dec 2026): six-pack topic 2 "4 cheezein, isi order mein", @arshad_76__, POSTED as Trial Reels (MANUAL graduation, AI label on)
- A https://www.instagram.com/reel/DhANuiNBoPV/ · B https://www.instagram.com/reel/DhANvNCu6aK/ · C https://www.instagram.com/reel/DhAN7uRC6Us/ · D https://www.instagram.com/reel/DhAN1bDNcEc/ · E https://www.instagram.com/reel/DhAN1r6BbTJ/ · F https://www.instagram.com/reel/DhAN2SbTX7D/
- Posted all 6 at once on the user's choice, though vidIQ warned this crowds the account (12 reels in one day). Watch reach; next time offer spacing.
- From ref DhABYJ_saSn, own words, no links. Same look/hook mapping as reel 26 (A#1 … F#6). Files: reels/2026-12-16-four-order-{a..f}/, pipeline/ts-v2/reels/reel27/.

## STANDING RULE (16 Dec 2026, user): "use this Theme and Quality from next videos" (@arshad_76__)
- Default for every new @arshad_76__ topic = the reel 26/27 build exactly:
  - six-pack A comic-history, B midcentury-toon, C sci-fi-toon, D rubber-hose, E cel-anime-80s, F manga-panels;
  - Canvas film renderer, 1080x1920 30fps, Speko gemini TTS hi-IN with the same voice instruction, word-timed captions;
  - in-house music bed 0.32 with sidechain, SFX 0.42, loudnorm -14 LUFS; zoom-out filter on posting.
- Copy pipeline/ts-v2/reels/reel27/ as the starting template.
- If the user later sends a specific reference for "this theme", that reference overrides this rule.

## STANDING RULE v2 (16 Dec 2026, user), replaces the A–F style list above for @arshad_76__
Every topic still gets 6 hooks, but the looks now come in pairs:
| Hooks | Look | Visuals | Fonts |
|---|---|---|---|
| A & B | Map Explainer (Comic) | dark map or board, paper-sticker cutouts, halftone, ink outlines, camera moves, flags on maps | Archivo Black (Wide) + Inter |
| C & D | Sci-Fi Toon | neon space, starfield, purple grid, thick cartoon outlines, cyan/magenta glow, hologram cards | Unbounded + Mrs Saint Delafield |
| E & F | HD-2D | pixel-art city diorama, sharp pixels, depth-of-field blur, bloom, light shafts | Cormorant Garamond + Pinyon Script |

Export spec, every video:
- 1080x1920 (9:16), 30 fps;
- H.264 High profile, yuv420p, CRF 18 (`-c:v libx264 -profile:v high -pix_fmt yuv420p -crf 18`);
- AAC 48 kHz stereo 192k (`-c:a aac -ar 48000 -ac 2 -b:a 192k`);
- loudnorm I=-14 TP=-1.

Note: the user said "about 2 Mbps". CRF 18 sets quality, not bitrate, so the real bitrate depends on the scene. Keep CRF 18 and report the actual bitrate.

Keep from before: the Speko voice, word captions, in-house music bed 0.32 plus SFX, the zoom-out on posting, Trial Reel posting, and no "AI" text on screen.

Build notes:
- Map Explainer and HD-2D are new looks for the film.js renderer. Sci-Fi Toon is close to the old C look; restyle it to the spec.
- Get fonts from Google Fonts (fonts.gstatic.com is allowed).

## SERIES: Day 1→30 trading series (@arshad_76__ MAIN FEED, started 16 Dec 2026)
- One reel per day, single version (not the six-pack), main feed (not Trial).
- Look: Map Explainer (Comic) + Archivo Black Wide + Inter, as the user asked. The 30-day route map is the series motif.
- Host: original chibi "Trade with Arshad" character (user's DP look); companion green candle buddy. Never copy the reference creator's "Trade with Gopal" mascot.
- End card: user's DP (from the vidIQ account avatar; Instagram CDN host allowed in env) + handle + Follow.
- Each reel ends by teasing the next day's topic. Template: pipeline/ts-v2/reels/reel28/.
- Day 1 (reel 28): reels/2026-12-16-day01-trading-zero/, RENDERED, POSTED MANUALLY by the user on the main feed (16 Dec 2026). Next in the series: Day 2. It promises Day 2 = "trader kitne type ke hote hain".
- Day 1 v2 (reel 32, 17 Dec 2026): the user asked to re-generate Day 1 from the creator's newer Day 1 ref DhARLKFBnQm (82 s): script copied word for word ("Gopal" -> "Arshad"),
  Map Explainer look. NEW SERIES LOOK: host rides a red kick-scooter in a white "TRADE WITH ARSHAD" hoodie (our DP-look face) down a paper-sticker market street
  on the dark map board; one stall/sign per idea, camera tracks + zooms between stations. 88.8 s, -14.1 LUFS. reels/2026-12-17-day01-v2-street/, code pipeline/ts-v2/reels/reel32/.
  Script promises "is series mein hamara focus rahega gold". Status: RENDERED, NOT POSTED (main feed needs the user's OK).
- vidIQ credits ran out on 16 Dec (profile lookups fail); posting tools are free.
- Day 1 v2 SIX-PACK (reel 33, 17 Dec 2026): user asked "Generate it in Our 6 Different Hook And Style". Same body voice/script as reel 32 + hook line up front.
  A #1 / B #7 Map Explainer, C #3 / D #6 Sci-Fi Toon, E #2 / F #5 HD-2D. reels/2026-12-17-day01-v2-{a..f}/, code pipeline/ts-v2/reels/reel33/
  (themed street renderer + hook card; HD-2D gotcha: the pixel pass makes semi-transparent overlays solid, so skip dim washes in hd2d).
  93-95 s, -14.2..-14.4 LUFS. POSTED 17 Dec 2026 as Trial Reels (MANUAL graduation, AI label ON, 0.95 zoom-out) on the user's "post all in trail reel":
  A https://www.instagram.com/reel/DhCTNjVB-Q_/ · B https://www.instagram.com/reel/DhCTONmqz06/ · C https://www.instagram.com/reel/DhCTO5hIMFc/ ·
  D https://www.instagram.com/reel/DhCTOp3ho7E/ · E https://www.instagram.com/reel/DhCTU0pgQoM/ · F https://www.instagram.com/reel/DhCTPZJhOyc/  Rank by shares first.

## Day 2 of 30 · "Kaun sa trader?" (reel 35) · POSTED 17 Dec 2026 (@arshad_76__)
Reference: DhC2m6aOi09 (script word for word, Gopal→Arshad). Code: pipeline/ts-v2/reels/reel35/ · covers: reels/2026-12-17-day02/covers/ · captions: reel35/captions_day02.md
- MAIN FEED (Map Explainer, reference hook, red cover, normal Reel, AI label ON): https://www.instagram.com/reel/DhDRgPhB0VE/
- TRIAL (zoom-out + cover first frame, MANUAL graduation, AI label ON):
  A https://www.instagram.com/reel/DhDRuMWBgjU/ · B https://www.instagram.com/reel/DhDS8kVqUth/ · C https://www.instagram.com/reel/DhDYqwvTML5/
  D https://www.instagram.com/reel/DhDYly2SyuK/ · E https://www.instagram.com/reel/DhDYobWiLcQ/ · F https://www.instagram.com/reel/DhDZX9yB0Ub/
- Next: Day 3 = "candle ki poori bhasha".

## Day 3 of 30 · "Pip kya hai?" (reel 36) · POSTED 18 Dec 2026 (@arshad_76__)
Reference: DhFczmrBoN0 (script word for word, Gopal→Arshad). Topic PIPS (the reference itself teases Day 4 = candles; Day 2's caption had said candles for Day 3, user told).
Code: pipeline/ts-v2/reels/reel36/ · covers: reels/2026-12-18-day03/covers/ · captions: reels/2026-12-18-day03/captions_day03.md
- MAIN FEED (106.5 s, -14.1 LUFS, red cover, normal Reel, AI label ON): https://www.instagram.com/reel/DhFxGcryuBW/
- TRIAL (zoom-out + cover first frame, MANUAL graduation, AI label ON; 110.7-112.4 s, -14.2/-14.3 LUFS):
  A https://www.instagram.com/reel/DhF76RQsfmF/ · B https://www.instagram.com/reel/DhF7vLNBR6s/ · C https://www.instagram.com/reel/DhF8E_QJFQ9/
  D https://www.instagram.com/reel/DhF7z0PJHH6/ · E https://www.instagram.com/reel/DhF7w1lTGr8/ · F https://www.instagram.com/reel/DhF7wqYhBOl/
- Next: Day 4 = "candle ki poori bhasha".

## Day 1 RESTART · "Trading from zero" (reel 38) · 19 Dec 2026 (@arshad_76__)
User: "Starting again from Day 1" (reference Dg2cTi0hnhs). Then: "Post all on Trail No Main feed video as of now Total 7 video will go in trail".
Colours v3 (MAIN charcoal/silver/red; A–F per colour_combos_v3). The MAIN build was done by the Fable 5.2 subagent.
Code: pipeline/ts-v2/reels/reel38/ · covers + captions: reels/2026-12-19-arshad-day01-restart/
- All posted as TRIAL (zoom copy, MANUAL graduation, AI label ON; −14.1/−14.3 LUFS):
  MAIN https://www.instagram.com/reel/DhIjSbyOI6U/ · A https://www.instagram.com/reel/DhIk3XTqDEc/ · B https://www.instagram.com/reel/DhImEa-hwRi/
  C https://www.instagram.com/reel/DhInhKXgIl7/ · D https://www.instagram.com/reel/DhIo2MohQNi/
- PENDING: E and F were rendering (finals land in scratch r38/post/). User said STOP, so they are not posted. Post them only on the user's go.
- D was flagged by IG ("shared before") → user deleted it; reposted D2 with a stronger zoom-out https://www.instagram.com/reel/DhIqb2mpynW/
  E scheduled 16:37Z (postId ec5e3b8a-…), F 16:52Z (postId 121b4b06-…): 15 min apart. Fetch links via social_post_status.
- LESSON: Trials use per-version zoom-outs (0.93–0.88, different offsets), never the same 0.95 twice.
- 19 Dec: Day 1 MAIN re-rendered with the NEW HOST (see "HOST v3" below): out/final/arshad_day01_M.mp4 (hand points) and
  arshad_day01_M_nohand.mp4 (hand still, safe zone fixed, @arshad_76__ pill above the bike; cover has the pill too). Sent to user 19 Dec,
  not posted yet. The hand version (arshad_day01_M.mp4) predates the safe-zone fix → re-render it with patch_safe before any use.
- 19 Dec (v3 set, NEW HOST, no hand, safe zone, text-only @arshad_76__ watermark): user "No hand movement video looks good… Upload that with
  Cover and Caption On Trail… Render Rest 6… Do not ask for any approval for vidIQ". ALL 7 POSTED as Trial Reels (MANUAL, AI label ON,
  per-version zoom-outs M .91 / A .93 / B .89 / C .92 / D .90 / E .88 / F .94, 15 min apart):
  M https://www.instagram.com/reel/DhI6Es3T-s3/ · A https://www.instagram.com/reel/DhI8HHxgmwi/ · B https://www.instagram.com/reel/DhI9ga1AzB0/ ·
  C https://www.instagram.com/reel/DhI_OXYRu_C/ · D https://www.instagram.com/reel/DhJA85qhcl-/ · E https://www.instagram.com/reel/DhJCqKwR9ua/ ·
  F https://www.instagram.com/reel/DhJEX6yxhT7/
- USER RULE (19 Dec): "Do not use any box or hide my rider" → watermark is plain text with a soft shadow (no pill); hook cards sit at y=760 so they never cover the rider.
- USER RULE (19 Dec): "Can you do everything without permission or approval" → @arshad_76__ ONLY: do the whole flow
  (render, covers, captions, vidIQ upload + Trial posting 15 min apart, MEMORY push) without asking. Still never touch
  Traders Station, never spend paid credits beyond 0-cost without a quote, keep all on-screen/privacy rules.
- USER RULE (19 Dec): "From next Video the Pacing should be little Slow" → from Day 2 on: longer holds on each station/graphic,
  calmer transitions and camera moves, a short breath (~0.3-0.5 s) between voice lines. Never speed the voice up.
- Day 2 = "Stock market kya hai?" (reel 39, ref Dg7h5Yyvb91), user "Start Day 2" (20 Dec): RENDERING M + A–F with HOST v3 (no hand, no-box watermark,
  safe zone) and SLOW PACING: build39s.py inserts pauses into body voice (section .6 s, sentence .35 s, comma .15 s; +12.7 s, M 89.1 s) and writes
  TL.warp knots; film_main WB() maps new->old body clock so stations/camera/SFX stay in sync (camera moves stretched = calmer). Voice speed untouched.
  Scratch r39/: build = r38 final film_main.js with r39 MOVES/stations/POINT swapped in + WB warp; runT.sh -> out/final/zoom2/arshad_day02_V.mp4.
  Zoom-outs Day 2: M .92 A .89 B .93 C .90 D .94 E .91 F .88 (offsets differ from Day 1).
  ALL 7 POSTED 20 Dec as Trial Reels (MANUAL, AI label ON, cover first 3 frames, captions verbatim from captions_day02.md), 15 min apart;
  M 89.2 s, trials 93.8-96.2 s, -13.6..-13.9 LUFS. Captions + build39s.py: reels/2026-12-20-arshad-day02/.
  M https://www.instagram.com/reel/DhJ86DRBcJm/ · A https://www.instagram.com/reel/DhJ-n5JhbGd/ · B https://www.instagram.com/reel/DhKAVsHTMx4/ ·
  C https://www.instagram.com/reel/DhKCEpWhsmJ/ · D https://www.instagram.com/reel/DhKDxmfBUm9/ · E https://www.instagram.com/reel/DhKFfVdBdtz/ · F https://www.instagram.com/reel/DhKHNXiTpiA/ (all 7 Day 2 posted).
- STANDALONE reels (20 Dec, user: "Use it for Arshad Account and this is standalone reel not a day 3 / I want all four reel"): 5 refs
  downloaded with yt-dlp (vidIQ IG import = 10/day): DhI_q0zzhev forging (r40), DhGT6pqxIAk IPO watchlist (r41), DhKFyejOCz7 bank cyber attack/RBI (r42),
  DhIEPA2s3-3 BSE charges (r43), DhKJ4aToi0H mutual fund (r44). Each = 6 Trial versions A–F (no M), same host v3 + slow pacing (pauses baked into
  the voice, no warp). Hooks: all 6 TTS'd in one call; split by word timestamps from Speko transcribe (word_timestamps) → audio/hookcuts.json.
  POSTED r41 IPO watchlist: A https://www.instagram.com/reel/DhKhwdFydLH/ (2:28 PM IST) · B https://www.instagram.com/reel/DhKjeTvxYQn/ (2:43 PM)
  · C https://www.instagram.com/reel/DhKqklSqkIj/ (3:45 PM) · D https://www.instagram.com/reel/DhKsZYfP1gQ/ (4:00 PM) · E scheduled Mon 21 Dec 5:00 PM IST
  (postId 021f4337-…). Worker restarts kill the render queue: restart with `nohup setsid standalone/queue.sh` (skips finished files).
  USER RULE (20 Dec, answer to vidIQ daily_limit warning): SPREAD POSTS OVER DAYS: ~8 reels/day, 45 min apart, evenings
  5:00-10:15 PM IST. Standalone queue: 21 Dec r41 E,F + r40 A-F; 22 Dec r42 A-F + r43 A,B; 23 Dec r43 C-F + r44 A-D; 24 Dec r44 E,F.
  USER RULE (20 Dec): "Please Use Indian Time zone": tell the user every time in IST (UTC+5:30), 12-hour format (e.g. 2:28 PM IST), and write publishAt with +05:30.
  USER RULE (20 Dec): "Every video should in No Hand Movement": video renders use render_nh.cjs (?nohand=1) AND the cover page
  webc/index.html must set globalThis.NO_HAND = true (the cover once showed the raised hand: r41 A v1 DhKf3wfuc7s, reposted as v2).
  Status: stations being written, then render + post (15 min apart). Files: reels/2026-12-20-arshad-standalone/.
- Day 3 built 21 Dec (reel 45, see below).

## Day 3 of 30 (series restart) · "Share ka price upar-neeche kyun?" (reel 45) · 21 Dec 2026 (@arshad_76__)
Reference: DhA-JJwPCAu (Prasad Day 3, 51 s; script word for word). User sent it with "Day 3".
- Voice: same Speko Gemini hi-IN body settings as Day 2 (no voice id). Hooks TTS'd in one call; write "share" in Devanagari (शेयर) for the hooks,
  otherwise the TTS says "shehar". v2 pacing: build45.py = forced alignment (walign) + FIXED pauses (.8/.55/.40/.30) + captions from aligned words; no warp.
  First cut: body 51.2 -> 59.2 s (M 61.9 s) -> user: "still gaps and pauses" + "pacing medium, not too fast or too slow".
  USER RULE (21 Dec): MEDIUM PACING. Pauses section .60 / sentence .45 / comma .28 s, NO pause at caption line breaks inside a sentence
  (natural speech), word gaps capped .26 s. Body 51.2 -> 52.8 s, M 55.5 s (-14.3 LUFS). Visuals kept via TL.warp (new body clock -> v1 clock).
  Hooks OFF: A 5.57 B 4.36 C 5.27 D 6.51 E 4.33 F 5.55.
- Stations by the Fable 5.2 subagent (13 stations: title, Day 2 recap, question chart, demand/supply scale, 8 buyers vs 3 sellers, mirror, NEWS,
  result sheet ₹100 Cr vs ₹150 Cr, "Bhai yeh company achha kar rahi hai" + BUY, bad result ₹60 Cr + SELL, "ek insaan ✗ / milkar decide ✓", Day 4 demat folder, end card).
- Music: the reference has almost no music (separated instrumental mean -41 dB), so the series' own synth bed is used at the v2 level (0.70, gentle sidechain).
- Zoom-outs Day 3: M .90 A .93 B .88 C .94 D .89 E .92 F .91 (offsets differ from Day 1/2). Cover page now forces NO_HAND.
- Build scripts moved to pipeline/ts-v2/reels/arshad-day03/ (build45.py, stations.js, splice.py, synth45.py, runT.sh, mix.sh, make_webc.py, timing.txt). Videos, captions and covers deleted 26 Dec 2026 at the user's request. Scratch: r45/.
- Posting: user (21 Dec) "Do not post it to trails, just keep it in github, schedule runs will automatically post it". Videos in
  reels/2026-12-21-arshad-day03/video/ (NOT named reel.mp4, folder in posted.json skip) so the Traders Station run can never take them.
- Schedule change (21 Dec, user "older reels should go first"): Traders Station Trial Reels task now posts OLDEST topics first; also never posts a folder named *arshad*.
- Next: Day 4 = "Demat account kya hota hai?" (the reference teases it). Needs the user's Day 4 reference reel.

## RULE from Day 4 onward: one sales-psychology effect per reel (user, 21 Dec 2026)
- Source: reference reel DhKvvLUhY0h ("10 effects behind a page that sells"). User: "Apply each fundamental effect on each reel", then "No from Next videos this should apply" (Day 3 stays without effects).
- Body voice stays word for word. The effect changes only: hook line + hook card, cover headline, end card CTA, caption opening + comment prompt.
- Mapping (swap freely to fit the topic, keep one effect per reel):
  - M  = Because effect: every ask has a reason ("SAVE KARO, KYUNKI DAY N+1 ISI PE BUILD HOGA").
  - A  = Confirmation bias: "Aapko bhi lagta hai na ki ...? Aap sahi ho, aur ye raha proof."
  - B  = Barnum effect: "Agar aapne kabhi socha hai ki ... ye reel aapke liye hai."
  - C  = Illusion of control: viewer chooses first (BUY ya SELL? Socho, phir dekho); caption asks them to comment the choice.
  - D  = Psychological reactance: calm, no-pressure hook + end card "Save karna hai toh karo, koi pressure nahi. Bas samajh lo."
  - E  = Unit bias: "Aaj sirf EK rule: ..."; cover "1 RULE · 1 MINUTE".
  - F  = Optimism bias: "Aap bhi ye seekh sakte ho ... aap 90% beginners se aage ho" (ahead in understanding, never profit).
- Not used: FOMO (needs real numbers, no fake counts), less-is-better (overlaps unit bias), bizarreness (clashes with the look).
- Never promise money/returns; disclaimer stays on every reel.

## RULE for next creations: hook type per reel (user, 21 Dec 2026)
- Source: reference reel DgAPC44zCT- (10 "S-Tier" hook types). User: "Hooks psychology for next Creations". Applies from Day 4 and to new standalone reels; Day 3 is not changed.
- Each reel gets one hook type, paired with its sales effect (above):
  - M  = Curiosity gap ("Zyada log nahi jaante ki ..., aur ye bahut easy hai") on the opening title and cover + Because CTA.
  - A  = Relevant question ("Aapko bhi lagta hai na ki ...?") + Confirmation bias.
  - B  = Identity framing ("Agar aap [beginner jo ...] ho, ye reel aapke liye hai") + Barnum.
  - C  = A vs B ("[This] ya [that]? BUY ya SELL?") + Illusion of control.
  - D  = Contrarian take ("[Popular method] sabse slow tareeka hai. Compare karte hain.") + Reactance (calm tone).
  - E  = Problem-solution ("Sabse simple tareeka [goal] ka, bina [painful step] ke") + Unit bias.
  - F  = Percentile ladder ("Agar aap [X] aur [Y] samajh gaye, aap top 50% beginners mein ho") + Optimism bias.
- Authority hacking: only with a real, accurately quoted figure (e.g. a verified Warren Buffett line); can replace a hook when the topic has one.
- Not used: Extreme vulnerability and Instant credibility. Both need real personal results/earnings; never invent them (faceless page, finance rules).
- Hook card on screen = the hook line, short; keep it inside the IG safe zone.

## HOST v3 (@arshad_76__, 19 Dec 2026, user-chosen) — replaces the red scooter + bearded host
- User picked their own picture: green race-replica bike + helmeted rider (graffiti background cut away with rembg isnet-anime).
  User: "Instead of 54 use 76. Rest every single details will be as it is" → race number 76; logos kept as in the picture (user's call).
- No name on the character ("No need my character name"); the Insta handle is enough → @arshad_76__ watermark (plain text, NO box) above the bike on every frame (and on the cover).
- Hand: forearm sprite swings up toward the explainer on POINT beats, waves at the end. A no-hand variant exists (?nohand=1).
- Wheels: parked = picture as drawn; riding = rims spin as smooth blur bands + light streaks, exhaust/fork stay sharp in front.
- Both tyres were cut by the picture edges → completed as round tyres (user flagged the "imperfect" wheels).
- SAFE ZONE (user: "you are not following the safe zone why ?"): content must stay clear of IG UI — top ~220 px, bottom ~400 px
  (nothing important below y≈1520), right ~130 px in the lower half. Fix used: whole world scaled .9 and lifted
  (translate(510,520) scale(.9) translate(-540,-640)) → tyres at y≈1490; text starts at y≥236. No boxes drawn on screen.
- Files: scratch alt/ (split.py, wheels.py, patch_alt2.py, patch_wm.py, patch_safe.py); apply after bike/patch_bike3.py + rider/patch_rider3.py.
  The source picture is NOT in the repo (third-party art).

## STANDING RULE: save after every creation (@arshad_76__, 19 Dec 2026)
User: "After every Creation Please Compact the Chat. This should run Automatically".
Claude can't run /compact, and no hook can. So after every creation, update the Day entry here and push it, so that any compaction (by the user or automatic) loses nothing.

## STANDING RULE: Day N posting set (@arshad_76__, 17 Dec 2026)
User: "this will go to main feed and rest 6 will go to trail" + "in trail and main both use Proper cover Page and Caption, SEO hashtags and Keywords for more reach and Engagement".
- Every series day = 7 posts: 1 MAIN FEED reel (Map Explainer, reference hook + script word for word, no hook card, normal Reel) + 6 TRIAL reels (v2 six-pack hooks/looks, zoom-out copies, MANUAL graduation).
- Every post gets its OWN cover in its look + colour combo (DAY N card + short hook headline, @arshad_76__). Instagram via vidIQ has no cover field, so the cover is baked in as the first 3 frames (0.1 s) of the video (pipeline: reel35/final.sh, covers.cjs, webc/cover()).
- Every post gets its OWN SEO caption: keyword-rich first line (e.g. "Types of Traders explained in Hindi"), searchable terms (trading for beginners in Hindi, scalping vs intraday vs swing…), comment CTA, save + follow, disclaimer, 8 focused hashtags. Trial captions open with their hook line.

## STANDING RULE: MAIN reel on Fable 5.2 (@arshad_76__, 19 Dec 2026)
User: "for Main can u use fable 5.2 model ?" From Day 4 on, the MAIN FEED reel's build (script map, stations, layout, fixes) is done by a subagent on model "fable" (Fable 5.2), using the same pipeline (reel36 layout, colour combos v3, cover + SEO caption). Trials A-F stay on the session model unless the user says otherwise.

## STANDING RULE: colour combos v3 (@arshad_76__, 19 Dec 2026), REPLACES the red/black/yellow rule from Day 4 on
User sent 3 reference reels and said which palette goes where. Order = base · second · accent, as shown in the reels. Swatch sheet: pipeline/ts-v2/brand/colour_combos_v3.png
- MAIN (DeboH8CodGP, 1st): Charcoal Grey #2A2A2A · Moonlit Silver #C0C0C0 · Signal Red #E10600
- A (DeboH8CodGP, 2nd): Jet Black #050505 · Royal Amethyst #3B0A6B · Electric Cyan #00E5FF
- B (DeboH8CodGP, 3rd): Sage Green #87A96B · Walnut Brown #5A3E2B · Amber Glow #D26F12 (hex hidden in reel, sampled)
- C (Df5cyu0TePb, 1st): Deep Burgundy #290A17 · Champagne Cream #F0DDC3 · Copper Orange #CE593B
- D (Df5cyu0TePb, 2nd): Ink Black #0E0E10 · Olive Green #292F08 · Amber Gold #CD8117
- E (Df5cyu0TePb, 3rd): Deep Blue #002973 · Warm Cream #FAE6C8 · Chili Red #CF100A
- F (DfzqwB3y0vS, 1st): Bottle Green #0F372B · Bone #EFE7DA · Vermilion #E8392B
Use on covers, hook cards and caption pills: dark colour = background, lighter of base/second = headline card, accent = DAY N card / highlight. Text black or white by contrast.

## STANDING RULE: colour combos (@arshad_76__, 17 Dec 2026)
- Covers, hook cards, caption highlights use ONLY red+white, black+white, yellow #FFF800+black. Six-pack: A red, B yellow, C black, D red, E yellow, F black.
  Details in pipeline/ts-v2/brand/brand.md ("Colour combo rule"). Reel 33 (already posted) predates it; its code in reel33/ now has the combo switch for the next reels.

## Reel 30/31 (16 Dec 2026): "Trader group join" (@arshad_76__), from ref DhAGSGFBPVq (script copied word for word, "creator" -> "trader", user asked for a full copy)
- Single Map Explainer version (2026-12-16-trader-group-single): deleted 26 Dec 2026 at the user's request.
- Six-pack (STANDING RULE v2): A #1 / B #7 Map Explainer, C #3 / D #6 Sci-Fi Toon, E #2 / F #5 HD-2D. reels/2026-12-16-trader-group-{a..f}/, pipeline/ts-v2/reels/reel31/ (themed renderer: map/sci/hd2d in film_main.js).
- User rule (16 Dec): ALWAYS apply the slight zoom-out (0.95, blurred edges) to every Trial Reel upload ("so insta never flagged it"). mix.sh writes out/zoom/ copies.
- POSTED 16 Dec 2026 as Trial Reels (MANUAL, AI label ON, 0.95 zoom-out), all 7 at once on the user's choice:
  single https://www.instagram.com/reel/DhA7Ixmun7K/ · A https://www.instagram.com/reel/DhA7Qr1BPaP/ · B https://www.instagram.com/reel/DhA7LoYO602/ ·
  C https://www.instagram.com/reel/DhA7L_kAEZM/ · D https://www.instagram.com/reel/DhA7OORygca/ · E https://www.instagram.com/reel/DhA7SkAz2uW/ · F https://www.instagram.com/reel/DhA7NSuAkJe/
  Rank by shares first.

### Series: Trading from zero (from reel 37)
- **A is the primary feed video.** It has no hook and follows the exact reference script. To render it, use `V=A TL=M OUT=M node render.cjs full`, run `./mix.sh M`, then rename the output to A. Make its audio with `VERS=M listreel.py N synth`.
- B and C are Trial Reels, each with its own hook.
- The user REJECTED the website-panel UI and the colour-swatch cards. Keep our usual layout and take only the reference's colour grid:
  - A: charcoal black, forest green and crimson red.
  - B: lemon, charcoal black and electric lavender.
  - C: mocha brown, champagne gold and burnt amber.
- Use the reference's own illustrations (cropped, never the creator) as `pic` elements.
- Captions fade in word by word with no clipping, sitting at baseline y 1410. The disclaimer sits at y 1500. Keep all content above y 1240.

### HQ template (from reel 38, 19 Dec 2026). User: "render in ultra bestest quality and FPS with sharpness, clarity"
- New reel: `bash tools/newreel2.sh N` clones `tools/tpl`. It holds the reel-37 caption fixes (baseline 1410, fade) and the standard kits A/B/C, NOT the reel-37 colour grid. It also sets up the geo map, symlinks node_modules and assigns a unique render port.
- **60 fps** (listreel writes fps 60).
  - Intermediate encode: CRF 10.
  - Final encode in mix.sh: `unsharp=5:5:0.55`, `libx264 -preset slow -crf 14 -tune animation -profile:v high -level 4.2 -r 60 -g 120`, AAC 320k, −14 LUFS.
  - Files come out at about 35–50 MB for about 85 s.
- Build:
  ```
  listreel N tl
  listreel N scenes
  patch_spark.py reelN
  patch_pic.py reelN
  patch_map.py reelN
  listreel N synth
  ```
  - CUTS in spec are NOT applied by tl: run `cut.py audio/body.wav audio/body_cut.wav '[[a,b]]'` yourself first.
- Map element: `["map",t0,t1,camX,camY,zoom,{isoNumericId:"#colour"}]`. For the world view use cam 1000,880,.52.
  - Flags: IN, SA, PK, TR, AU, ZA, US, CA, BD, ID, CN, VN, EU, GB, TW.
- Pics from the reference: frame-grab ref.mp4 (720x1280).
  - Crop: square `700:700:10:205`, or chart `676:610:22:246`. Scale with lanczos to 1000 px.
  - Placement: `["pic",t0,t1,name,540,985,500]`. Labels go at y 690.
  - Never use frames with the creator, their mascot (cat) or their character. The ffmpeg `-ss` frame times drift about 3 s from a `fps=1/3` tile sheet, so always verify with a check sheet.
- Queue: `nohup bash tools/q2.sh PREV N &` renders N after PREV writes `out/reel.done`. Expect about 15–20 minutes per reel (A–C in parallel).

## Status log (keep short; update after every creation so a compacted chat loses nothing)
- 2026-12-19: reels 38–49 (A/B/C, HQ 60fps, −14 LUFS) rendered, pushed, sent with post_captions.md. None posted from the main session. Reel 43 A+B were posted as Trial Reels by a different session (needs user confirmation).
- 2026-12-19: reel 50 stt-trap-costliest-futures (A/B/C) pushed in commit cf3da20, sent with post_captions.md. User copies use the reference music; repo copies use the in-house bed. Speko and vidIQ were out of credit (hooks were cut from body TTS). Not posted.
- 2026-12-20: reels 51–54 (A/B/C, HQ 60fps, about −14 LUFS) pushed and sent with post_captions.md, none posted: 51 mutual-fund-kya-hai a65504e · 52 credit-card-4-checks 7637fbf (ad + comment-CTA removed) · 53 ipo-2027-top5 5ea4094 · 54 six-bank-accounts 312c648.
- Reference download method (free, no daily cap): `pip install yt-dlp` then `yt-dlp "<instagram reel url>" -o refs/<id>.mp4` (works on public reels; avoid big bursts). Use before vidIQ import (10/day).
- 2026-12-20: reel 55 iran-oil-hormuz-crude (A/B/C, 60fps, −14 LUFS) afe878d, sent, not posted. IR + IL flags added to tools/tpl base.js. Gulf map zoom: ["map",t0,t1,1255,965,3.4,{...}]. Local transcription: faster-whisper with HF_HUB_DISABLE_XET=1, audio passed as numpy array.
- 2026-12-21: reels 56 bank-cyber-attack-6-steps 413371e · 57 jan-1-six-money-rules e34747f (A/B/C, 60fps, −14 LUFS) pushed + sent with captions, not posted. Creator's "Day N of teaching Gen Z" line dropped. Tags overflow past ~22 chars: use lab for long text.
- 2026-12-21: reel 58 ghar-lene-se-pehle-5-words e35ba12 · reel 59 whatsapp-cta-traders-station a980e93 (single theme A, 7 hooks M+A-F with paired effects, 60fps, about −14 LUFS) pushed + sent with captions, not posted. Reel 59 uses the user's WhatsApp number at the user's request; reel 58 has no number.
- 2026-12-21: reel 60 chhote-traders-group-comment-in 0f1bb4c (community invite, comment IN, no number; M+A-F, 60fps, about −14 LUFS) pushed + sent with captions, not posted.
- 2026-12-21: reel 61 superstar-investors-portfolio dde8e1e (ref DhNciq_xSNs finance.bros; SEBI 1% rule + Trendlyne 3 steps; M+A-F, 60fps, about −14 LUFS) pushed + sent with captions, not posted.
- 2026-12-22: reel 62 budget-2027-5-demands d617204 (ref DhPUl03xbAZ finance.bros; demands labelled as demands; M+A-F, 60fps, about −14 LUFS) pushed + sent with captions, not posted.
- 2026-12-22: reel 63 parents-phone-5-sarkari-apps 89c6ac0 (ref DhN5eNIgjmX finance.bros; Sanchar Saathi, eSanjeevani, myAadhaar lock, RBI CMS, Elderline 14567; M+A-F, 60fps, about −14 LUFS) pushed + sent with captions, not posted.
- 2026-12-22: reel 64 december-fall-santa-rally eadae8c (ref DhPWYemg6u0 chartlifters; EVERGREEN per user: no 21 Dec numbers or unverified history counts, charts marked illustration; M+A-F, 60fps, about −14 LUFS) pushed + sent with captions, not posted.
- 2026-12-22: user: "for schedules use the arshad format" + chose "Keep Windsor, fixed times". TS trials now get a fixed IST slot per version in pipeline/trial-reels/schedule.json (A→F 30 min apart; windows 10:00 AM–1:30 PM and 6:00–9:30 PM IST). Task trig_01YBddczJyZNn8GRMwfUjugp now runs hourly at :32 in those windows and posts only due slots; unscheduled folders are NOT posted, so add slots for every new reel when releasing it. Show lineups as date + 12-hour IST per version.
- 2026-12-22: reel 65 31-december-15-kaam c8b8148 (ref DhP_MiFp3bV genzfinancer; facts verified 22 Dec; M+A-F 136-140 s, 60fps, about −14 LUFS) pushed + sent with captions, not posted.
- 2026-12-22: reel 66 sagar-defence-ipo 16f5c6c (ref DhPOhTRO8-k amx_trader; 'main apply karunga' + unverified FY24/FY26 numbers dropped; ₹102 listing shown as example; IPO closes 24 Dec; M+A-F 46-51 s, 60fps, about −14 LUFS) pushed + sent with captions, not posted.
- 2026-12-23: reel 66 Sagar Defence A–F released by the user and scheduled FIRST (23 Dec 6:00–8:30 PM IST); the rest of the queue moved back 6 slots (46b7e69).
- 2026-12-23: reel 68 gold-crash-byaaj-dar e228fc1 (ref DhRxfGvgW-_ finance.bros; verified ₹1.59L Jan peak, silver ₹3.40L, repo 6%, ETF ₹18,355 cr; the creator's ₹1.8L/₹4.2L were dropped; M+A-F 72-75 s, 60fps, about −14 LUFS) pushed + sent with captions, on hold.
- 2026-12-23: reel 70 etf-vs-index-fund ea9389f (ref DhSPQ4WoSUN paisaclassroom; series 'Page 53' dropped; fee bars illustrative; post after reel 71; M+A-F 85-91 s, 60fps, about −14 LUFS) pushed + sent with captions, on hold.
- 2026-12-23: user: "Once Done just schedule it for posting in Trail". Auto-schedule reels 67-71 A–F as soon as each is pushed, in the order 69 → 67 → 71 → 70, starting after gold-crash F (25 Dec 9:00 PM IST).
- 2026-12-23: reel 67 nse-vs-jio-ipo 1b3dc64 (ref DhSQ_IJACl1 finance.bros; prices as of 22 Dec; M+A-F 61-67 s, 60fps, about −14 LUFS) pushed + sent. 67 + 70 A–F auto-scheduled with tools/plan6771.py (order 69 → 67 → 71 → 70 from 25 Dec 9 PM; the slots for 69 and 71 are reserved).
- 2026-12-23: reel 69 sebi-sme-1-share 8a89aea (ref DhQjSUpB7pV chartlifters; SEBI board 22 Dec; date it takes effect still to come; M+A-F 43-46 s, 60fps, about −14 LUFS) pushed + sent + A–F scheduled from 25 Dec 9 PM.
- 2026-12-23: reel 71 index-fund-kya-hai 35d18d5 (ref DhNaua-M-nI paisaclassroom; series 'Page 51' dropped; fee bars illustrative; M+A-F 86-90 s, 60fps, about −14 LUFS) pushed + sent + A–F scheduled 26 Dec 7:00-9:30 PM. Batch 67-71 complete.
- 2026-12-23: Instagram flagged superstar E ('looks like something you've shared before') EVEN with the 0.88 zoom-out: A-F share one body and only the hook changes, so zoom alone does not prevent it. User deleted it. Replaced by a genuinely new video (own script, voice, phone demo, 36 s): 2026-12-23-superstar-portfolio-phone-demo-e, reel72, posted 9:59 PM. Lesson: Trial versions need different bodies, not just different hooks.
- 2026-12-24: user: "Ok schedule all pending videos". All 63 pending TS trials spread over 24-29 Dec, max ONE version per topic per day (A on 24 Dec … F on 29 Dec), to lower the 'shared before' warnings. Poster rule 3b (same length + topic) now ignores versions of the same reel (fixed 24 Dec, user approved), so parents-phone C and gold-crash F will post; sagar E was skipped by the old rule on 23 Dec.
- Reel 74 (24 Dec 2026): Sagar Defence vs Supreet Chemicals IPO, "same ₹15,000, do IPO" (ref DhUS4AqsrcJ). M, A-F. First reel with 3 DIFFERENT bodies (M/A/D, B/E, C/F; source dirs ts-reel74, 742, 743) so Trial versions are not the same video. A-F approved: 8:30 PM IST daily, 24-29 Dec. M is for the user to post.
- Check big text width before rendering: keep it within 45-1035 px (reel 74 A and D ran off the edges and had to be re-rendered).
- Stock-specific reels: dated past facts only, no price targets, no future-price hints, no buy or sell call, always "education only". Check with the user before naming stocks.
- Reel 73 (24 Dec 2026): Budget se pehle defence ke 4 charts (ref DhS-ZJezG-D). M, A-F over 3 bodies (ts-reel73, 732, 733). Real NSE candles up to 23 Dec 2026 via tools/patch_chart.py ("chart" element). A-F approved: 9:00 PM IST daily, 24-29 Dec. M is for the user to post. Recheck prices before E and F (28-29 Dec).
- Reel 75 (24 Dec 2026): Ek EMA line, 5 kaam (ref DhVwjPKAuVr), slug ema-ek-line-5-kaam, be463c0. M 60 s; bodies 75 (M/A/D), 752 (B/E 2 checks), 753 (C/F quiz). Invented example charts, no stocks named.
- Reel 76 (24 Dec 2026): Poora finance, ek map (ref DhVJoj4JzvU), slug poora-finance-ek-map, d28e5e0. M/A/D 143 s full map; 762 (B/E) 76 s; 763 (C/F) 62 s quiz.
- Reel 77 (24 Dec 2026): Restaurant GST bill check (ref DhVrB8kgfu6), slug restaurant-gst-bill-check, 3a0bbd0. Bill and portal screen are invented samples. No helpline numbers (unverified).
- Reel 78 (24 Dec 2026): Demat freeze, SEBI PROPOSAL (ref DhVB3OXAUGE), slug demat-freeze-proposal, 9e4bd4a + 1cc42a4. Post before 4 Jan 2027 (comments close); recheck SEBI's decision after that.
- Reels 75-78: made with the new pipeline in pipeline/ts-v2/tools (align.py, dsl.py, bldx.py, patch_x75.py; each reel's script is its spec.py). Render with runx.sh in batches under 2 hours. A-F approved 25 Dec: Trial order is ALL A versions first, then all B, C ... F (user rule), 25-31 Dec at free times (1:00, 1:30, 8:00, 9:30 PM IST). M is for the user to post.
- Rule (user, 25 Dec 2026): only M goes live on the main page; A-F go on Trial. The poster posts -m as a normal main page reel from the original reel.mp4, cover at 2 s, and A-F as zoomed-out Trial copies. Order: M of all reels first, then all A, all B ... all F, one version per topic per day. When queueing a new reel, give M and A-F slots. Older M versions stay on hold unless the user asks.
- **NEWEST RULE, Traders Station (user, 25 Dec 2026): "You just have to make video and send it to Github. Social Media Manager will decide which will go first and scheduling part."** The video session makes each reel (M + A-F: reel.mp4, caption.txt with keywords + hashtags, cover.jpg, and cover_main.jpg for M), runs the checks, pushes to GitHub and tells the user it is ready. It does NOT add slots to schedule.json, choose the order, change the poster or post. Reels already in schedule.json on 25 Dec stay as they are until the Social Media Manager changes them.
- [Slot-giving part REPLACED by the rule above it] Rule (user, 25 Dec 2026): "M will directly be posted on main feed without my approval." For each NEW Traders Station reel, once its checks pass and it is pushed and sent, give M the next free slot straight away and tell the user the time; no need to ask. This covers M on @traders_station____ only. A-F Trial slots still need approval, and older M versions stay on hold.
- [For new reels, slots now come from the Social Media Manager] Main feed queue (user, 25 Dec 2026): M versions post every 3 hours from 12 PM IST on 25 Dec, at 9 AM, 12 PM, 3 PM, 6 PM and 9 PM only (user: "Do not post at 12 am 3 am and 6 am"), each with a designed cover (cover_main.jpg, made by pipeline/ts-v2/tools/cover_main.cjs) and a caption with keywords + hashtags. Queue = "main_slots" in pipeline/trial-reels/schedule.json. New M: make its cover, add it at the next free 3-hour time there, The one TS poster (runs at :02) handles both main_slots and slots. sagar-defence-ipo-m deleted (IPO closed 24 Dec).
- Rule (user, 25 Dec 2026): COVERS for all coming videos use the neon style (pipeline/ts-v2/tools/neon.cjs, details in brand.md "Neon cover style"), one cover per version.
- Rule (user, 25 Dec 2026): MUSIC method for every video: decide the type first, then take the next bed of that type (tools/beds.py next <type> <reel>, log in brand/music_sequence.json). Never the same sound in two reels in a row; one bed for all 7 versions of a reel. Details in brand.md "Background music method".
- Rule (user, 25 Dec 2026): M uses the reference reel's EXACT hook (in our voice) when a reference is sent; personal buy/apply lines are still left out.
- Reel 80 (transline-ipo-company-zero, cb77ee9): M + A-F, neon covers, bed educational-1. TIME-SENSITIVE: IPO open 28 to 30 Dec 2026. SCHEDULED 25 Dec: M main page Sun 27 Dec 6 PM; Trials D Fri 25 10 PM, C Sat 26 12 PM, F Sun 27 12 PM, E Mon 28 12 PM, B Tue 29 12 PM, A Wed 30 10 AM. Moved: poora-finance-ek-map-m to Tue 29 9 AM; index-fund-kya-hai c-f to 30 Dec-2 Jan 12 PM. (Main slot after these: see reel 81.)
- Reel 81 (flight-cancel-refund-rights, 32ed675): M + A-F, neon covers, bed educational-2. Evergreen. SCHEDULED 25 Dec: M main page Tue 29 Dec 3 PM; Trials 6:30 PM: C Wed 30, E Thu 31, B 1 Jan, D 2 Jan, F 3 Jan, A 4 Jan. Next free Traders Station main slot: Tue 29 6 PM.
- Reel 79 (five-banks-cyber-attack, 796370a): M + A-F, neon covers, bed engaging-1. News topic: check Bank of India status before posting; RBI rule starts 1 Jan 2027. SCHEDULED 25 Dec: M main page Sat 26 Dec 6 PM; Trials 12:30 PM: C Sat 26, D Mon 28, F Tue 29, B Wed 30, E Thu 31, A 1 Jan. Moved: parents-phone-m to Tue 29 12 PM; six-bank-accounts-b and 7-insurance-c to Wed 30, mutual-fund-b to Thu 31. Next free reel number: 82.
- Rule: after each reel is pushed + sent, add one line here (reel, slug, commit). Chat compaction can't be triggered by Claude; user can type /compact, or the harness compacts automatically when context fills.

- RULE (20 Dec, user): "Use bike explainer only for trading day series / For rest others please use the Style that we used in Traders station".
  Bike/rider Map Explainer = ONLY the Trading Day 1-30 series. Every other @arshad_76__ reel = Traders Station ts-v2 list-reel look
  (kit A dark / kit B sci-fi / kit C HD-2D; versions A,B->A C,D->B E,F->C), branded ARSHAD SHAIKH · @arshad_76__, end card + FOLLOW + "ARSHAD shaikh" lockup.
  Tools: reels/2026-12-20-arshad-standalone/ts/ (alist.py builder, runT.sh renderer, hs.py SFX). The bike r40-r44 standalone renders are dropped;
  r41 E bike draft (postId 021f4337-...) stays unpublished.
- RULE (20 Dec, user): "You can use anything from reference video, like Data source, Image of anybody, Flags Maps except creator Photo".
  Crop these from the reference (refs/ via yt-dlp, never committed) into web/img; never the reference creator's face/handle.
- RULE (20 Dec, user): "Also use the background music" -> answer "Use ref's actual music". Standalone reels use the reference's own
  music bed: separate with audio-separator (UVR-MDX-NET-Inst_HQ_3.onnx; needs `pip install audio-separator audioread`) into
  refmus/{N}_ref_(Instrumental)*.wav (never committed); alist.py synth loops it (1 s crossfade) under the voice (x0.22, sidechained).
  This overrides the older no-copyrighted-songs rule for these reels only.
- r40 forging-casting-tailwind (TS look) posted as Trial Reels Mon 21 Dec IST: A 6:30 PM c61f6940, B 7:15 dd3b2166, C 8:00 277153e8,
  D 8:45 173008f4, E 9:30 2b8a7f42, F 10:15 PM 86ffe0dd. r41-r44 render via ts/queue.sh, post per the spread schedule (5:00-10:15 PM, 45 min).
- RULE (20 Dec, user): "post the Trial Reels every 4 hours, sequence start from 12 am. Choose the video in order whichever is latest.
  Post until you get the error." -> slots 12 AM, 4 AM, 8 AM, 12 PM, 4 PM, 8 PM IST, next free slot to the latest rendered video
  (versions A->F), keep scheduling until vidIQ refuses. Replaces the 45-min 5-10:15 PM spread.
  r40 A-F moved to Mon 21 Dec 12 AM/4/8 AM/12/4/8 PM. Then r41 E,F Tue 22 Dec 12 AM, 4 AM; r42 A from 8 AM, r43, r44 follow.
- RULE UPDATE (20 Dec, user): "I need maximum reels to go on Trails in Each Slot". Each 4-hour slot (from 12 AM IST) gets EVERY
  rendered-but-unposted reel (latest first), adding until vidIQ errors; leftovers go to the next slot. Done: r40 A-F + r41 E,F all at
  Mon 21 Dec 12:00 AM IST. r42/r43/r44 batches go to the next slot after each finishes rendering.
- 20 Dec: all 26 standalone TS-look trial reels (r40 A-F, r41 E-F, r42/r43/r44 A-F) scheduled in ONE slot, Mon 21 Dec 12:00 AM IST
  (max-per-slot rule). vidIQ never errored; its pacing hints suggested Instagram's daily cap is ~24 (last 2 hinted "next day").
  After the slot, check vidiq_social_post_status for failures and move failed ones to the next 4-hour slot.
  Fixes: hs.py gained 'cash_register' SFX (r42 synth had crashed on it). Log: standalone/posted.txt (scratchpad).

## Sync / pauses / music fix (20 Dec 2026, user: "captions and voice are not syncing", "uneven pauses", "no background music")
- Measured on r44 A (posted): captions ran up to 3.9 s AHEAD of the voice (mean 1.8 s); pauses 0.12–1.34 s at random; music bed 26.5 dB under the voice (inaudible).
- Fixed from the NEXT video on (reels/2026-12-20-arshad-standalone/tools/):
  - walign.py: CTC forced alignment of every script word to the voice (HF model MahmoudAshraf/mms-300m-1130-forced-aligner; download with HF_HUB_DISABLE_XET=1 because the xet CAS host is blocked).
  - buildS.py v2: every pause set to a FIXED length: in-line ≤0.22 s, comma 0.40, sentence 0.55, new section 0.80 (hook→body 0.5). Captions timed from aligned words, 0.06 s before the first word.
  - alist.py: caption chunks use aligned word times; music volume 0.70 + gentle duck (threshold 0.08, ratio 2.5) → bed ≈12–13 dB under voice.
  - Verified on r44 test build: 100/100 chunks exactly 0.06 s before their word; pauses cluster at 0.2/0.4/0.55/0.8.
- Rule: always measure sync (re-align final voice) + music level before posting.
- v2 rebuild of r40–r44 started 20 Dec 10:00 PM IST (tsa/rebuild_v2.sh, order r44→r40; old finals kept in out/final_v1). tmap.py maps old→new body/hook times so spec.py visuals move with the re-paced voice (applied in alist spec()). r44 A v2 checked: captions a constant 0.16 s ahead of the word (0.06 pre-roll + 0.1 s mix delay), −14.0 LUFS; sent to user.
- 20 Dec "Post all now" result: 14 of 26 live (r44 A–F, r43 A C D E F, r42 A B E). Other 12 → vidIQ "reconciliationRequired" (Instagram never confirmed; likely limit after 14 quick posts). Rule: do not republish those; ask the user to check the account. ~14 per burst seems to be the ceiling.

## Voice decision (20 Dec 2026)
- Tried to match the narrator voice from a reference true-crime reel: 26 stock voices (Gemini + ElevenLabs Hindi female) all scored 0.11–0.26 speaker similarity (same-voice benchmark 0.85). No match found.
- User decided: **keep our existing voice** (Speko `google-tts:gemini-3.8-flash-tts`, hi-IN, as in all reels so far). Do not change the voice unless the user asks.
- UPDATED 26 Dec 2026: this voice stays until the Speko credit is used up, then the user's own cloned voice. See START HERE rule 3.

## 21 Dec 2026 ~12:15 PM IST: user "post as many trial reels possible, just keep Day 3 on hold"
- Day 3 (M, A-F) put back on HOLD in pipeline/arshad-trials/queue.json (c12220e). The Arshad scheduled run skips held items, so it has nothing to post until the hold is removed or new reels are queued.
- The 12 "reconciliationRequired" reels from 20 Dec had become "failed: Instagram prepared the post but never published it" (never live). Retried the same publications (free): ALL 12 LIVE as Trial Reels:
  r40 A https://www.instagram.com/reel/DhM3XB1u6xW/ · B https://www.instagram.com/reel/DhM3YEGhg59/ · C https://www.instagram.com/reel/DhM3YM4yYbG/ · D https://www.instagram.com/reel/DhM3bPAMBSe/ · E https://www.instagram.com/reel/DhM3YaZB32d/ · F https://www.instagram.com/reel/DhM3YkvAbtd/
  r41 E https://www.instagram.com/reel/DhM3dKnzU8d/ · F https://www.instagram.com/reel/DhM3Y7fJEla/
  r42 C https://www.instagram.com/reel/DhM3ZXCighd/ · D https://www.instagram.com/reel/DhM3ZT4I46q/ · F https://www.instagram.com/reel/DhM3ZP4gekr/
  r43 B https://www.instagram.com/reel/DhM3bvrSFg3/
- Now every rendered @arshad_76__ reel is posted except Day 3 (held). r41 E bike draft 021f4337 stays an unpublished draft (dropped look).
- 21 Dec (user "this will go live tomorrow at 8 AM, main on Feed, rest on Trial"): Day 3 SCHEDULED via vidIQ, Tue 22 Dec IST:
  M 8:00 AM regular FEED Reel (AI label ON) postId 6d9fa86f · Trials (MANUAL, AI label ON): A 8:15 a2b03af6 · B 8:30 207b99a2 · C 8:45 e6a8e9fa ·
  D 9:00 82fa9c00 · E 9:15 1f22898c · F 9:30 AM efe7e9fc. queue.json marks all 7 as posted (so the 3-hour run never re-posts them). Fetch links via social_post_status after 9:30 AM.

## Reel 46 · WhatsApp CTA (standalone, @arshad_76__) · 21 Dec 2026 · RENDERED, ON HOLD (not posted)
User sent a reference upload (creator gives his WhatsApp number for guidance/group) + "Use this no +91 91679 03413"; then
"can we use the CTA or comment 'Whatsapp' for Group link" -> answer: add it, KEEP the number.
- 6 Trial versions A–F, TS ts-v2 look (kits A,A,B,B,C,C), Speko Gemini hi-IN (same body settings), MEDIUM pacing (buildS46.py: .60/.45/.28, no line pause, word gap ≤.26),
  forced-aligned captions (number shown as digits via numfix.py), in-house bed 0.70 + duck, −14.1..−14.7 LUFS, 37.0–37.9 s. Captions lead words by a constant 0.16 s (as r44 v2).
- Script: DM question → personal WhatsApp number (spoken digit by digit) → message your problem → "group ka link chahiye? comment karo WHATSAPP, link DM mein" →
  no profit guarantee, sirf seekhna → screenshot le lo → follow. Visuals = PIL-made chat bubbles / WhatsApp number card / comment card (build/img), no reference creator.
- Hooks (type + sales effect): A relevant question+confirmation · B identity+Barnum · C A-vs-B (DM vs WhatsApp)+illusion of control · D contrarian+reactance ·
  E problem-solution+unit bias · F percentile ladder+optimism.
- Files: reels/2026-12-21-arshad-whatsapp-cta/ (video/, captions/, covers/, build/). Scratch: r46/ (old no-comment-CTA renders in ts/out/final_v1).
- Queue: 6 items 2026-12-21-whatsapp-cta-A..F in pipeline/arshad-trials/queue.json, ALL ON HOLD until the user picks a posting time.
- Note: the user's own phone number is in these captions/videos at the user's explicit request (public reel CTA).
- 21 Dec 3:40 PM IST, user "Post all reel on Trail": r46 WhatsApp CTA A–F scheduled as Trial Reels (MANUAL, AI label ON, allowDeferral true)
  Mon 21 Dec 9:45 / 10:00 / 10:15 / 10:30 / 10:45 / 11:00 PM IST (postIds A 1dd23e0c, B 294e9b6a, C 309c1d5f, D b1c578a2, E 77495c4a, F 82e3eba7).
  Moved from 3:50 PM because vidIQ flagged Instagram's daily limit until ~9:41 PM IST. Remaining limit warnings: with allowDeferral, vidIQ waits instead of failing.
  User must answer "WHATSAPP" comments with the group link manually (no auto-DM set up).
- UPDATE 21 Dec 3:41 PM IST: user "Post all … on Trail right now" -> the 9:45 PM schedule was cancelled and all 6 were sent immediately (allowDeferral).
  LIVE: B https://www.instagram.com/reel/DhNO-o0Brm_/ · C https://www.instagram.com/reel/DhNO-vUBWHO/. A, D, E, F "waiting for Instagram to confirm" at 3:47 PM
  (daily-limit pattern). Do NOT republish them; check social_post_status later (postIds A 1dd23e0c, D b1c578a2, E 77495c4a, F 82e3eba7).
  The posted files were already the zoomed-out copies (repo video/ == zoom2/).

## Reel 47 (21 Dec 2026): remake of reel 24 C "trader community, comment IN" in OUR style
- User sent https://www.instagram.com/reel/Dg-bzFeTtSV/ (= reel 24 C, 15 Dec; 269 likes, 296 comments) and said: "dont use the style,
  i shared it so you can re-create it in our style". Do NOT adopt the neon mascot look. Rebuild the same content with the standalone
  pipeline (ts-v2 list look, as r46), 6 Trial versions A-F, our voice, all standing rules.
- STATUS (21 Dec, built): reels/2026-12-21-arshad-trader-community/ (video A-F = zoom2 finals, captions, covers, build/).
  Speko Gemini hi-IN voice (body 28.7 s raw; hooks take had the F hook spoken twice, first take cut out of hooks_raw.wav before
  buildS46). Visuals: people icons/group card, ILLUSTRATIVE setup chart (ENTRY/TARGET/SL, "EXAMPLE ONLY"), like heart + feedback +
  comment bubbles, rising bars, NO COMPETITION / NO JEALOUSY stamps, network, COMMENT "IN" card + "ya DM karo", follow end card.
  Durations A 36.4 / B 38.8 / C 38.1 / D 37.8 / E 37.8 / F 37.6 s; LUFS -14.0 to -14.5; sync (walign on final audio): captions
  lead by a constant 0.10 s, max deviation 0.16 s. Queue: 6 items 2026-12-21-trader-community-A..F added 2026-12-21, all in
  'hold' (not approved for posting). NOT posted.

### Reel 47 posting (21 Dec 2026)
- User: "try posting them on trail, at 6 PM". All 6 scheduled as Trials (MANUAL, AI label on, allowDeferral true), 15 min apart:
  A 6:00 PM 3773b653 · B 6:15 PM fa492a1e · C 6:30 PM a8c38cab · D 6:45 PM 01a5df15 · E 7:00 PM e7343bc7 · F 7:15 PM 7467a5bb (IST).
- vidIQ warned daily_limit (suggested 22 Dec 12:17 PM IST); user chose to try today. With deferral on, IG may post some later than planned. Do NOT republish while waiting.
- r46 A/D/E/F at 4:47 PM IST, 21 Dec: vidIQ status "reconciliationRequired" (could not confirm with Instagram after 8–9 tries). May already be live. User asked to check IG; do NOT republish (risk of duplicates).
- 7:30 PM IST check: A LIVE https://www.instagram.com/reel/DhNe5TDA5yO/ · B LIVE https://www.instagram.com/reel/DhNghxHuYvd/ · C D E F FAILED "reconnectRequired": the @arshad_76__ Instagram connection in vidIQ expired around 6:30 PM IST (connectionActive false). Reconnect link sent to user. After reconnect, retry free with publicationIds C cf0c338b-e53b-452f-9e54-6c618d4d5877, D 1f456308-9963-4c22-a12d-5301fd0d7798, E 3e0e81af-a65e-41b5-957c-e32f2f4a6e2b, F 5c3b918b-4ec0-4849-bfb7-f3e9ed63c72b. Day 3 (22 Dec 8 AM) also needs the connection.

### Saved reference for later (21 Dec 2026) — BUILT as Reel 49 (see below)
- https://www.instagram.com/reel/DhNi-0VvWiP/ : another creator's 80 s reel "This week: 5 big US events" (PCE inflation etc.). User: save for later, finish reel 48 first. When built: our ts-v2 style, 6 Trials, verify every event/date against official sources (time-sensitive news), no creator face. Local copy (not committed): SP/ref_DhNi/v.mp4.

## Reel 48 (21 Dec 2026): India-EU deal, "BMW, Mercedes kal se saste?" (re-created in OUR style)
- Reference shared by user: https://www.instagram.com/reel/DhDLoT9hL-x/ (talking-head creator, 68 s). User chose "Re-create in our style".
  Message: deal signed but takes time to apply; tariff deal and investment pact are separate (investment still in negotiation);
  India-assembled (CKD) cars may get only a little cheaper, fully imported (CBU) cars may see a bigger drop; read the fine print.
- Built in ts-v2 list look (same pipeline as r46/r47), Speko Gemini hi-IN voice, 6 Trial versions A-F, no numbers/prices claimed.
  Images cropped from the reference's news inserts only (NDTV headline, signing/handshake photos, EU Commission policy page,
  ThePrint headline, Indian Express CKD paragraph, Mercedes/BMW car shots, assembly line). Creator's face and the showroom clip NOT used.
  Hooks: A question "BMW aur Mercedes kal se saste? Ruko zara." · B myth-bust "Deal sign hui, par gaadi abhi sasti nahi hui." ·
  C stop/loss "Deal ke chakkar mein car lena rok diya? Pehle ye samjho." · D insider "Headline sabne padhi. Fine print kisi ne nahi." ·
  E contrast "Ek gaadi pe bada fark, dusri pe thoda. Kyun?" · F mistake "India Europe deal ki sabse badi galatfehmi."
  CTA: "Aap kaunsi gaadi loge? Comment karo" + follow.
- STATUS (21 Dec, built): reels/2026-12-21-arshad-eu-deal-cars/ (video = zoom2 finals, captions, covers, build/).
  Durations A 36.4 / B 35.9 / C 36.6 / D 36.4 / E 36.1 / F 36.1 s; LUFS -14.2 to -14.8; captions lead audio by ~0.10 s, max 0.23 s.
  Queue: 6 items 2026-12-21-eu-deal-cars-A..F, all in 'hold'. NOT posted.
- 21 Dec ~9 PM IST: user reconnected @arshad_76__ in vidIQ (connectionActive true). Retried r47 C D E F free via publicationIds; status "processing" at first check. Day 3 (7 posts, 22 Dec 8:00–9:30 AM IST) confirmed still scheduled.
- Reel 48 posting: user "post reel 48 on trail tomorrow". Scheduled 6 Trials (MANUAL, AI label, allowDeferral) 22 Dec IST: A 4:00 PM e8ceadee · B 4:30 PM 2101d48f · C 5:00 PM a38d8cc2 · D 5:30 PM 70ba8e2d · E 6:00 PM 318d3417 · F 6:30 PM d2561a1d. Afternoon chosen to stay clear of Day 3 (8–9:30 AM) and IG's rolling-24h cap.
- Day 3 CHANGED (21 Dec ~9:25 PM IST): user "Try Posting Day 3 all Reels on Trail now". All 7 (M included, so M is now a Trial, not Feed) re-drafted with replaceScheduled, publishAt null, MANUAL trial, AI label, allowDeferral, and sent. 22 Dec 8 AM schedule is cancelled. vidIQ flagged daily_limit, so some may wait until IG allows (deferral on).
- r47 retry 9:31 PM IST: D LIVE https://www.instagram.com/reel/DhN1Bervl9Z/ · E LIVE https://www.instagram.com/reel/DhN1BoqNcl5/ · C, F waiting for IG to confirm (do not republish).
- 9:51 PM IST 21 Dec: all 7 Day 3 Trials + r47 C/F still 'waiting for Instagram to confirm' (daily cap). Morning check set for 8:00 AM IST 22 Dec. Do not republish.

## Reel 49 (21 Dec 2026): US week 21–25 Dec, "5 bade data" (IST) · BUILT, ON HOLD
- Reference: https://www.instagram.com/reel/DhNi-0VvWiP/ (other creator; content only). User: "generate in Our Theme For Arshad id".
- Fact-checked (build/SOURCES.md): Tue 22 Dec 8:30 PM IST consumer confidence; Wed 23 Dec 7 PM IST PCE + Q3 GDP (3rd est.);
  Wed 8:30 PM IST new home sales; Fri 25 Dec India (NSE) + US closed. Dropped: crude-inventory slot, all forecast numbers.
- 6 Trials A–F, ts-v2 look, Speko Gemini hi-IN (r47 settings), MEDIUM pacing; own PIL event cards (no reference images).
  42.1–43.2 s, −14.0..−14.2 LUFS; sync: captions lead ~0.10 s constant (A, D checked). Numbers shown as digits (numcap.py).
- Files: reels/2026-12-21-arshad-us-week-events/. Queue: 2026-12-21-us-week-events-A..F in hold. NOT posted.
  Time-sensitive: only useful before Wed 23 Dec evening IST.

## Reel 50 (21 Dec 2026): RBA (Australia) sold ~half its gold · BUILT, ON HOLD
- Reference: https://www.instagram.com/reel/DhFiNcyvuL7/ (other creator; content only).
- Fact-checked (build/SOURCES.md, RBA speech 15 Dec 2026): ~36 t, just under half, ~A$7.2 bn kept as FX, first sale since 1997,
  gold share grew with price, 10% benchmark, "not a gold price forecast". Dropped: 22%, 44/80 t left, "gold below sale price".
- 6 Trials A–F, ts-v2 look, our voice (hook F re-voiced: "Nineteen ninety-seven"; original take dropped the year).
  46.1–48.1 s, −14.5..−14.8 LUFS; sync: captions lead ~0.10 s (A, F checked). Own PIL cards.
- Files: reels/2026-12-21-arshad-rba-gold-sale/. Queue: 2026-12-21-rba-gold-sale-A..F in hold. NOT posted.
- Speko spend r49+r50: ~$0.037 (balance ~$4.08).
- 22 Dec ~7:45 AM IST: Day 3 overnight attempts failed ("prepared but never published"); user "Publish Day 3 reel" → retried free via publicationIds; ALL 7 LIVE as Trials: M DhO8Mw6s-tu · A DhO8NHONfzd · B DhO8UK9KHsj · C DhO8N2Ph-CO · D DhO8OYhsa5t · E DhO8O9AqyQC · F DhO8PO4NIZg (instagram.com/reel/<code>/). r47 C/F also failed overnight (retriesExhausted); not yet resent.

## Reel 51 (22 Dec 2026): "21 December: magic date ya hype?" (Gann time cycle)
- Reference: https://www.instagram.com/reel/DhODUjHTNOA/ (another creator's talking-head "21 Dec time cycle / Nifty roadmap" self-promo). Used as topic only.
- Our take: educational, no prediction. Gann traders watch solstice/equinox dates; 2026 winter solstice = 21 Dec 20:50 UTC (22 Dec 2:20 AM IST); no date guarantees direction; use a date only as an alert, decide with price action + stop loss; ask proof from anyone claiming to know the market "till January". Sources in build/SOURCES.md.
- Dropped from reference: "+172 pts" short claim, IPO stock % claims, Nifty levels, "roadmap till January" promise, creator face/branding/screens.
- 6 Trials A–F, ts-v2 look, Speko Gemini hi-IN (r47–r50 settings), MEDIUM pacing, own PIL cards (illustrative chart labelled EXAMPLE ONLY). ~41.7–42.6 s, −14.1/−14.2 LUFS; sync A/D captions lead ~0.10 s.
- Hooks: A ❓ "Kya 21 December se market palat sakta hai?" · B 🔄 "Ek date se market predict hota hai? Pehle sach suno." · C 🤫 "Gann traders har saal ek date ka intezaar karte hain." · D ⚠️ "Jo bole January tak market ka pata hai, pehle ye suno." · E 🎯 "Time cycle seekh rahe ho? Ye galti mat karna." · F ⚖️ "Date pe trade karoge ya price pe? Farak samjho."
- Folder reels/2026-12-22-arshad-gann-time-cycle/. Queue items 2026-12-22-gann-time-cycle-A..F ON HOLD. Not posted. Topical (21/22 Dec): best posted soon.

## 22 Dec 2026 ~8:15 AM IST: "GO WITH YOUR PLAN" schedule (all Trials, MANUAL, AI label on, allowDeferral)
- Reel 49 US data week A–F: 22 Dec 11:00, 11:30 AM, 12:00, 12:30, 1:00, 1:30 PM IST (scheduled in vidIQ).
- Reel 48 EU deal A–F: 22 Dec 4:00–6:30 PM IST (scheduled earlier).
- Reel 51 Gann time cycle A–F: 22 Dec 8:00, 8:30, 9:00, 9:30, 10:00, 10:30 PM IST.
- Reel 50 RBA gold sale A–F: 23 Dec 9:00, 9:30, 10:00, 10:30, 11:00, 11:30 AM IST.
- Reel 47 Trader Community C, F resend: 23 Dec 12:00 PM, 12:30 PM IST (new publicationIds 37b30c43…, 21e7bf4f…).
- postIds in pipeline/arshad-trials/queue.json "posted". Hold list now empty for 49/50/51.

## 22 Dec 2026 ~10:20 AM IST
- User: reel 48 keep news screenshots/press photos "as it is". A trial swap to own graphics was reverted (scratchpad only, nothing re-rendered). Don't ask again.
- User: r46 A, D, E not live. vidIQ shows A, D, E, F all failed (retriesExhausted). Resent all four free: Wed 23 Dec 1:00, 1:30, 2:00, 2:30 PM IST (Trial MANUAL).

## Reel 52 (22 Dec 2026): "2027 mein kaunsa sector chalega? Planets ya data?"
- Reference: https://www.instagram.com/reel/DhO_AHZPBY4/ (another creator's podcast clip: astrologer predicting 2027 sectors from planets). Topic only; nothing from it on screen or committed.
- Our take: no prediction, no sector call. Planet/any prediction ≠ proof; sectors rotate; check company results, valuation, your time frame; don't put all money in one sector; trade with stop loss; ask proof from anyone claiming to know 2027. Own PIL cards (stop-loss chart labelled EXAMPLE ONLY; sector wheel names are generic examples).
- 6 Trials A–F, ts-v2 look, Speko Gemini hi-IN (same settings as r51, cost ≈$0.02), MEDIUM pacing. 41.6–42.8 s, −14.2/−14.5 LUFS; captions lead ~0.10 s (same as r51).
- Hooks: A ❓ "2027 mein kaunsa sector chalega? Pehle ye suno." · B 🔄 "Planets se sector predict hota hai? Pehle sach suno." · C 🤫 "Har saal ek nayi sector prediction aati hai. Iska sach jaano." · D ⚠️ "Prediction sunke paisa lagane wale, ek minute ruko." · E 🎯 "Agle saal ke liye sector chun rahe ho? Ye check karo." · F ⚖️ "Prediction pe chaloge ya data pe? Farak samjho."
- Folder reels/2026-12-22-arshad-sector-2027/. Queue items 2026-12-22-sector-2027-A..F.
- Reel 52 scheduled as Trials (MANUAL, AI label on): Wed 23 Dec 4:00, 4:30, 5:00, 5:30, 6:00, 6:30 PM IST. postIds in queue.json "posted".
- 22 Dec 1:45 PM IST check: reel 49 A–F all LIVE as Trials (A DhPTjN_qw4D, B DhPXA6MIIU3, C DhPaajYhoLw, D DhPeFr2ByRG, E DhPhSk8B5Ax, F DhPk0OlvQmT).

## Reel 53 (22 Dec 2026): "Kuwait airbase attack: traders ke liye kya matlab?"
- Reference: https://www.instagram.com/reel/DhPu3wjT2xV/ (another creator's news reel on Iran striking US forces in Kuwait). Topic only.
- Fact-check (22 Dec): Al Jazeera (article + live blog) and The National. Confirmed: IRGC CLAIMS missiles hit a US Patriot site at Ali Al Salem airbase; Kuwait army says air defences confronted missile/drone attacks; Kuwait condemned; damage not independently verified; a drone strike in Iraq killed 3 Iranians, a US official told Axios US forces did it. DROPPED: "chemical weapons scientist", "US alert across Middle East/UAE", "car with two Iranians". Trigger disputed (IRGC cites Jask airspace), so the script does not state the motive. build/SOURCES.md has links.
- 6 Trials A–F, ts-v2 look, own PIL cards only (schematic region dots, claim-vs-confirmed, Iraq strike, crude/gold/rupee watch, volatility wave, developing, r52 stoploss EXAMPLE ONLY). Speko Gemini hi-IN, medium pacing, ≈$0.019. ~45.6 s. Captions lead ~0.10 s.
- Hooks: A ❓ "Kuwait mein US base pe attack? Kya hua, simple mein samjho." · B 🔄 "Socha tha tension khatam? Middle East se nayi khabar aayi hai." · C 🚨 "Middle East se badi khabar. Traders ke liye iska kya matlab hai?" · D ⚠️ "War ki khabar pe trade karne wale, ek minute ruko." · E 🎯 "Crude, gold ya rupee trade karte ho? Ye khabar samjho." · F ⚖️ "Claim kya hai, confirmed kya hai? Farak samjho."
- Reel 52 moved to Thu 24 Dec 9:00–11:30 AM IST (news reel 53 takes Wed 23 Dec 4:00–6:30 PM).
- Reel 53 scheduled as Trials (MANUAL, AI label on): Wed 23 Dec 4:00, 4:30, 5:00, 5:30, 6:00, 6:30 PM IST. Reel 52 rescheduled: Thu 24 Dec 9:00–11:30 AM IST. postIds in queue.json "posted".
- **v2 (22 Dec) r52 + r53 re-rendered with reference-video images** (user: "use all"; "use that X post / creators face should not be used"). Voice, captions and durations unchanged; visuals only, no Speko spend. Media swapped on all 12 scheduled posts (replaceScheduled, same times, MANUAL trial, AI label on, allowDeferral on); new uploadIds in queue.json.
  - r53: WION "IRAN ATTACKS U.S" thumbnail (hook A/C + body open) · Al Jazeera headline card, then its missile-launch photo (IRGC claim / Patriot beat) · burning-car clip 2 s (Iraq strike) · WANA Iran headline (Iraq strike) · X/Faytuks post (Axios "chemical weapons project" claim) with our red stamp "CLAIM · CONFIRM NAHI HUA". All cropped clean: no creator face/hands, no creator "22 DEC / BREAKING" overlay.
  - r52: red candlestick "Sectors in stock market For 2027" (hook A/F + body open) · stressed trader, face hidden (hook D "Prediction sunke paisa") · rupee cash (sector-money beat) · dollars + gold coins ("Saara paisa ek sector mein" beat). No podcast guest faces.
  - Renderer: tsa/tools/alist.py gained a "vid" element (frame-sequence player: ["vid",a,b,prefix,nFrames,fps,cx,cy,hh]).
  - Third-party images are .gitignored and never committed (build/img/{wion,ajhead,ajphoto,wana,xpost,carv*}.jpg, {chart2027,stress,dollar,rupee}.jpg).

## Reel 54: fake e-challan SMS scam (22 Dec 2026, ~5:55 PM IST)
- Reference DhP-PcON4O3 (scam explainer). Retold in our words, no personal story. Folder reels/2026-12-22-arshad-echallan-scam/ (video A–F 55.1–56.2 s, captions, covers, build/SOURCES.md). Ref crops gitignored (build/img/).
- Ref images used: fake SMS (link blurred), official-site "No challan found", hooded scammer, hacker desk, confidence tree, 100-people example, FEAR timer, "police" video call, "relative" call, breath shot, re-verify card, flight mode / call bank / 1930 step panels. Creator's profile frames not used.
- Hooks: A ❓ E-challan ka SMS aaya hai? · B 🔄 Socha OTP na do to safe ho? · C 🤫 Scammer dimaag se kaise khelte hain? · D ⚠️ Link pe click karne wale, ruko · E 🎯 Gaadi ho ya na ho · F ⚖️ Asli challan ya nakli?
- Scheduled Trials (MANUAL, AI label on): Thu 24 Dec 1:00, 1:30, 2:00, 2:30, 3:00, 3:30 PM IST. postIds in queue.json. Check: Thu 24 Dec 3:45 PM IST (trig_01NuNcjFED43XJL747svdP6c).

### 22 Dec 6:45 PM IST check: reel 48 (India–EU deal)
- A/B/C live (DhP14OVNQV2, DhP5jFQMsOC, DhP80Z4twzW).
- D (5:30 PM): reconciliationRequired; Instagram never confirmed. Do NOT republish; user to check the account.
- E (6:00 PM), F (6:30 PM): still "submitted", waiting for Instagram to confirm. Re-check at 7:30 PM IST.

### 22 Dec 7:30 PM IST re-check: reel 48
- D: changed to failed (retriesExhausted) → rescheduled free to Thu 24 Dec 4:00 PM IST (publicationId 52cd9263…). r54 check moved to 4:15 PM Thu and covers it.
- E: reconciliationRequired → do NOT republish; user to check the account.
- F: still "submitted" (Instagram confirming). Covered by the r51 check at 10:45 PM tonight.

## Reel 55: commodity market evening timing (22 Dec 2026, ~10:20 PM IST)
- Reference DhQLldkziOM was a broker's paid ad (SAHI). Rebuilt as pure education: no broker name/logo/app screens/offer/account CTA, no creator face. All visuals are own PIL cards (build/mkimg55.py: market timings, MCX tiles, non-agri hours winter/summer, agri close, global link/US open in IST, futures+lot size+leverage risk, learn path) + US flag.
- Facts (build/SOURCES.md): NSE/BSE normal 9:15 AM–3:30 PM; MCX non-agri 9:00 AM–11:55 PM (US winter, from 2 Nov 2026) / 11:30 PM (US DST); agri mostly 5 PM, cotton etc 9 PM; US open = 8:00 PM IST winter / 7:00 PM summer.
- Spoken times written in Hindi words for TTS; captions show digits (build/numcap.py).
- Hooks: A ❓ Share market band, phir bhi shaam ko trading? · B 🔄 Socha 3:30 baje sab market band? · C 🤫 Shaam ko bhi trading hoti hai · D ⚠️ Raat ko commodity trade? ruko · E 🎯 Office ke baad market seekhna? · F ⚖️ Stock ya commodity? timing ka farak.
- Durations 54.8–55.8 s. Speko ≈$0.022 (balance ≈$3.90).
- Scheduled Trials (MANUAL, AI label on, allowDeferral): Thu 24 Dec 6:00, 6:30, 7:00, 7:30, 8:00, 8:30 PM IST. postIds in queue.json. Check: Thu 24 Dec 8:45 PM IST (trig_01DoFgDM16ThpGGA17recRf9).

## Reel 56: Nifty recap 22 Dec 2026 (built 22 Dec ~10:25 PM IST)
- Reference DhQHIbVA-nJ (Nifty daily recap). Own PIL cards only (date, simplified hourly chart, ~360 fall, +217 recovery, close, drags, crude, levels to watch); no creator face/office shots. Folder reels/2026-12-22-arshad-nifty-recap/ (video A–F 48.7–49.2 s, −14.1/−14.3 LUFS, captions lead ~0.10 s).
- Verified: close 25,465.20 (−97.35, −0.38%), 2nd day fall, Sensex 82,831.56 (−446), Airtel + banks top drags (Business Standard, The Hawk; Dhan NSE index data: prev close 25,562.55); open/high ~25,608; low 25,247.85 (Dhan + reports); crude ~$90 concern (reports). Dropped (unverified): FII 21 Dec figure, Gift Nifty, "7/12 sectors red", ref's stock calls.
- Hooks: A ❓ Kal Nifty mein kya hua? · B 🔄 Upar khula, phir bhi laal · C 🤫 Kal ke chart mein chhupi baat · D ⚠️ Trade se pehle ye 2 level · E 🎯 Nifty trader? Kal ka recap · F ⚖️ Kal ka high ya low?
- Speko ≈ $0.022 (+ $0.0015 transcribe), balance ≈ $3.88.
- Scheduled Trials (MANUAL, AI label on, deferral on): Wed 23 Dec 7:00, 7:20, 7:40, 8:00, 8:20, 8:40 AM IST. postIds in queue.json. Check: Wed 23 Dec 8:55 AM IST (trig_01NvPFGeiLdk3T7798baTrdy).

### 22 Dec ~9 PM IST: reel 48 E/F resend (user: "E is not live, resend it")
- E failed (retriesExhausted) → rescheduled Thu 24 Dec 4:30 PM IST (pub 977cb41a…).
- F failed (retriesExhausted) → rescheduled Thu 24 Dec 5:00 PM IST (pub a59a5ffd…).
- D already at Thu 4:00 PM. Check trig_01NuNcjFED43XJL747svdP6c moved to Thu 5:15 PM IST (covers r54 + r48 D/E/F).

### 22 Dec 10:45 PM IST check: reel 51 (Gann)
- A live: https://www.instagram.com/reel/DhQRipshpZk/
- B failed (retriesExhausted, pub 7d73d149…); C, D reconciliationRequired (don't republish); E, F still submitted.
- Instagram is choking since ~5:30 PM (r48 D/E/F + r51 B–F). Proposed to user: cap ~12 posts/day, 1 per hour, move overflow to Fri 25 / Sat 26 Dec. Waiting for answer; B retry held until then.

### STANDING RULE (user approved 22 Dec): Max ~12 Arshad posts/day, 1 per hour
- Reason: from ~5:30 PM 22 Dec Instagram kept "preparing but never publishing" (r48 D/E/F, r51 B–F) when ~24 posts/day at 30-min gaps.

### 22 Dec ~10:50 PM IST: schedule spread out (user: "ok spread it out")
All Trial, MANUAL, AI label on, allowDeferral true, @arshad_76__ only. Full table with postIds/publicationIds in queue.json → schedule_2026_12_22_spread.
- Wed 23 Dec: r56 A–F 7:00 AM–12:00 PM hourly · r53 A–F 1:00–6:00 PM hourly
- Thu 24 Dec: r50 A–F 9:00 AM–2:00 PM · r52 A–F 3:00–8:00 PM
- Fri 25 Dec: r54 A–F 9:00 AM–2:00 PM · r55 A–F 3:00–8:00 PM
- Sat 26 Dec: r48 D/E/F 9–11 AM · r47 C/F 12–1 PM · r46 A/D/E/F 2–5 PM · r51 B 6 PM (free retry of failed post)
- Checks (send_later triggers): Wed 12:15 PM r56 (trig_01NvPFGeiLdk3T7798baTrdy) · Wed 6:15 PM r53 (trig_01N56uvCZ1GLcog5TGp87jSs) · Thu 2:15 PM r50 (trig_01RJjCsvUdqzwdQ3qKxgiJxv) · Thu 8:15 PM r52 (trig_01KXk3RfEKDC3u5FzYz4nL5h) · Fri 2:15 PM r54 (trig_01NuNcjFED43XJL747svdP6c) · Fri 8:15 PM r55 (trig_01DoFgDM16ThpGGA17recRf9) · Sat 6:15 PM r48/r47/r46/r51B (trig_01CBNFqX9WQma2WUykfGAxBY)
- Not rescheduled (unconfirmed, must not republish): r51 C, D (reconciliationRequired). r51 E/F still "submitted" from tonight.

### 23 Dec 9:30 AM IST check
- r56 A live https://www.instagram.com/reel/DhRc9fxBvdd/ (7:01 AM); r56 B live https://www.instagram.com/reel/DhRj2LZssOR/ (8:00 AM).
- r51 E/F failed (retriesExhausted) → rescheduled free Sat 26 Dec 7:00 PM (pub 4366ee6e…) and 8:00 PM (pub ca046eff…). Sat check trig_01CBNFqX9WQma2WUykfGAxBY moved to 8:15 PM and covers them.

### r57 presenter-style preview (23 Dec)
- reels/2026-12-23-arshad-presenter-recap/: r56 Nifty recap (hook A voice, same numbers) with Arshad on screen, copying the user's founder-intro style video (red kinetic type, text behind subject, pixel squares, sparkles, red-framed cards, punch zooms, zoom-blur/star wipes). 48.7 s. NOT posted/scheduled (style preview).
- Arshad's photos are PRIVATE: scratchpad only (arshad_photos/, r57/cut/), gitignored; never commit photos or cut-outs. Finished video + cover only.
- Motion is our own free 2D puppet rig on the still photo (breathing, sway, head nods, small hand lifts, voice-driven procedural mouth). User overrode "no hand movement" for this presenter reel only. Wav2Lip run was blocked by auto mode (needs user approval if real lip-sync is wanted).

### r57 v2 (23 Dec): Wav2Lip lip-sync (user approved). Free/local CPU. Weights via HF with HF_HUB_DISABLE_XET=1 (xethub host blocked). Patched Wav2Lip for librosa 1.x / torch 2.x. Close-up dropped (too soft). video/arshad_presenter_recap_lipsync.mp4. Not posted.

### 23 Dec 12:15 PM IST check: r56 Nifty recap — ALL 6 LIVE (hourly spacing works: 6/6 first try)
- A 7:00 AM https://www.instagram.com/reel/DhRc9fxBvdd/
- B 8:00 AM https://www.instagram.com/reel/DhRj2LZssOR/
- C 9:00 AM https://www.instagram.com/reel/DhRqtQeToYl/
- D 10:00 AM https://www.instagram.com/reel/DhRxextoO8l/
- E 11:00 AM https://www.instagram.com/reel/DhR4Vrytf_j/
- F 12:00 PM https://www.instagram.com/reel/DhR_NwZJoeS/

## Reel 58: gold, 3 events (built 23 Dec 2026 ~3:25 PM IST)
- Reference DhSJcZLNh_2 (faceless gold-outlook reel). Folder reels/2026-12-23-arshad-gold-3-events/ (video A–F 56.1–57.3 s, −14.3/−14.4 LUFS, captions lead ~0.10 s). ts-v2 look, Speko Gemini hi-IN (same settings, ≈$0.022, balance ≈$3.73), medium pacing.
- Verified (build/SOURCES.md): MCX gold Feb contract ~₹1.24 lakh/10 g (22–23 Dec); US CPI Nov 3.7% (BLS), Dec CPI out 13 Jan 2027; FOMC 26–27 Jan 2027; Fed hiked to 4.00–4.25% on 9 Dec (Chair Kevin Warsh); CME FedWatch Jan hike 80–85%; US 10-yr ~5%; ≥8 tankers attacked in 24 h (16–17 Dec); Brent $84.78 (14 Dec) → ~$90 (21 Dec); UBS $5,000 / Goldman $4,650 per oz end-2027 (labelled forecast, guarantee nahi).
- Dropped: buy zone ₹1.18–1.20 lakh, ₹1.12 lakh / ₹1 lakh fall talk, "1–2 months pressure", Cleveland Fed 3.4% estimate, "13 ships", rupee targets.
- Visuals: ref crops (MCX chart, US map + 13 Jan, news screenshot 85% FedWatch, bond-vs-gold, US vs Iran WAR, tanker map, war→gold chain; not committed) + own cards (CPI, 27 Jan, crude, UBS/Goldman, vote). No creator face; Fed chair only as a tiny thumbnail inside the ref chain card.
- Hooks: A ❓ Gold ka agla move? · B 🔄 Jung chal rahi, phir bhi dabaav? · C 🤫 Chaal 3 dates mein chhupi · D ⚠️ Paisa lagane se pehle ye 3 dates · E 🎯 Gold/ETF rakhte ho? · F ⚖️ Jung ya Fed?
- Scheduled Trials (MANUAL, AI label, deferral) Sun 27 Dec 9:00 AM–2:00 PM IST hourly; postIds in queue.json. Check Sun 2:15 PM IST (trig_012MLhtt5uihFpipZjq9dppF).

## Arshad r59: MSEDCL (Mahavitaran) IPO explainer (23 Dec 2026)
- Reference DhQf76Lvwgj (MSEDCL IPO). Retold in our words, ts-v2 look, faceless. Creator face/mic shots not used. Reference graphics were cropped and are gitignored: pylon, money, ₹10,000 CR, DEC 2, Punjab Kesari clipping, ₹894 CR profit, IPO-vs-loan, 11% blocks, clean-up, ₹32,679 CR loan, farm pump, separate company, rate bulb, regulator dial. 74% ring and Mahavitaran logo card not used. "70%+" is our own number card.
- Verified (build/SOURCES.md):
  - DRHP filed with SEBI on 2 Dec 2026 for up to ₹10,000 cr; entirely fresh issue, no OFS; up to ₹9,500 cr goes to repaying loans; would be the first state discom to list.
  - FY26 revenue ₹1,29,721 cr; restated PAT ₹893.68 cr.
  - Power purchase is more than 70% of revenue.
  - Borrowings over ₹80,000 cr (₹82,604 cr at 30 Jun 2026), so ~11% gets repaid from the IPO.
  - State took over ₹32,679 cr of guaranteed loans; farm supply moved to MSEB Solar Agro Power from 1 Apr 2026.
  - Tariffs are set by MERC.
- Dropped: "86% of Maharashtra supply", "74%", "₹844 cr", pro forma ₹3,800 cr profit.
- Hooks:
  - A ❓ Sarkari bijli company ka IPO?
  - B 🔄 Kamai ₹1 lakh cr+, profit itna kam?
  - C 🤫 IPO ka paisa kahan jaayega?
  - D ⚠️ Paisa lagane se pehle ye risk
  - E 🎯 IPO mein apply karte ho?
  - F ⚖️ Kamai ya profit?
- Durations 54.9–56.7 s, −14.2/−14.4 LUFS, captions lead ~0.10 s. Speko ≈ $0.028 (incl. transcribe), balance ≈ $3.62. Hook F was spoken twice in the TTS take; the second copy was cut. Line "har ₹100 pe 69 paise" was cut from the body for length (kept in the caption).
- Folder reels/2026-12-23-arshad-msedcl-ipo/.
- Scheduled Trials (MANUAL, AI label on, deferral on): Sun 27 Dec 3:00, 4:00, 5:00, 6:00, 7:00, 8:00 PM IST. postIds are in queue.json.
- Check: Sun 27 Dec 8:15 PM IST (trig_018q2KnMbQ5q99A1mjJZudWU).
- 23 Dec: r59 C stamp fix (moved into card, y 900), re-uploaded and rescheduled Sun 27 Dec 5:00 PM IST; new publicationId 33825527-542b-434a-949d-3f944bf92049.

### Day 1 · 3D remake PREVIEW (23 Dec, @arshad_76__) — NOT posted
User: "Generate a full 3D version with high quality and 60FPS … best for insta reel … just generate 1 video" (ref = our Day 1 MAIN DhI6Es3T-s3), then "first give me 10 sec video if i approve then go for full length" + "use Some Zoom in & Zoom Out Effect also".
- Built in Three.js (threejs-video skill): night city street, 3D road/curbs/lamps, original 3D green sport bike #76 + helmeted rider (no hand movement), stations: extruded "DAY 1" title, chalkboard "TRADING ZERO SE" + DAY 1 milestone, spinning "?" coin, 3D price chart (sasta buy ₹100 / mehenga sell ₹150 / difference arrow / profit ₹50).
- Real 3D camera zoom-in/zoom-out moves (dolly + FOV), synced to voice beats. Same voice/mix (r38 mix_M.wav), same captions (karaoke style), section tag, @arshad_76__ text watermark.
- 60 fps, 1080x1920, H.264 High CRF 14, ~15 Mbps. Preview: reels/2026-12-23-arshad-day01-3d/video/arshad_day01_3d_preview10s.mp4 (10.0 s, 600 frames). Code: build/ (scratch d3/). Render speed ≈ 1.5 min per 10 s on 4 CPU workers.
- v1 feedback (user): "A" in DAY 1 broken, bike/rider toy-like, no background music, bike goes out of frame during zooms; watermark touched "30 DIN KI SERIES".
- **Preview v2** (23 Dec): video/arshad_day01_3d_preview10s_v2.mp4 (10.0 s, 600 f, 60 fps, −14.0 LUFS). Font overlaps merged (A/D fixed); realistic cafe-racer + rider model "Low Poly Male Biker" by novusod, CC BY 4.0 (Objaverse/HF; NOT committed, build/assets git-ignored; skin repainted to black leather jacket); music bed raised (0.65, gentler duck); per-frame framing guard keeps bike+rider inside x60–1020 / y600–1395 (0/600 violations); bike in front lane z=3; watermark under the bike. Details: build/NOTES.md.
- WAITING for user approval of v2 before building/rendering the full 82 s. Keep using: the v2 bike model, framing guard, v2 music levels.
- 23 Dec: Day 1 3D preview v3 (v2 + clipped label, void under footpath, dim picture fixed) sent to user; full 82 s only after approval. Bike model needs caption credit: novusod, CC BY 4.0. Not posted.

### 23 Dec 6:15 PM IST check: r53 Iran-US Kuwait: ALL 6 LIVE (12/12 posts today went out first try)
- A 1:00 PM https://www.instagram.com/reel/DhSGK_YpEMd/
- B 2:00 PM https://www.instagram.com/reel/DhSM8QFNEaa/
- C 3:00 PM https://www.instagram.com/reel/DhST4X5tTHM/
- D 4:00 PM https://www.instagram.com/reel/DhSarc7BJYP/
- E 5:00 PM https://www.instagram.com/reel/DhShnrZhgBl/
- F 6:00 PM https://www.instagram.com/reel/DhSog2HuHYN/

### Day 1 3D: REALISTIC LOOK, image previews (23 Dec, @arshad_76__) — images only, NO video until the user approves

**STOPPED by the user on 23 Dec ("Forget this"), after the 10-second test. Do not continue, render or post this film unless the user asks for it again.** Scripts are kept; the published Day 1 reel is unchanged.
- User on v3: street/buildings still look like 3D animation → more realistic; "76" on jacket or bike; rider styled on the photo they sent (never name the character anywhere); ZX-10R style green bike; share image previews BEFORE any rendering.
- New look is made in Blender (bpy 5.3.1, Cycles CPU): photo-textured buildings, parked cars, trees, cracked asphalt, sunset sky. Scripts + model credits: reels/2026-12-23-arshad-day01-3d/build/realistic/ (hero.py bike+rider, suit.py race suit, rider.py pose, street.py city, shot.py stills, CREDITS.md). Third-party model files are NOT committed.
- Rider: full-face dark visor (no face), neon-yellow/navy original suit + helmet, "76" on back, no sponsor logos. Bike: superbike base model repainted race green, "76" on nose, side and tail (no true ZX-10R model was found under a free licence).
- 4 stills: DAY 1 gantry street, close-up, corner lean, SHARE MARKET street screen.
- Render cost measured: 93–146 s per 1080x1920 still on this machine → the full 82 s at 60 fps (~4,926 frames) is ~130–200 hours this way, so the video needs a faster method (baked light / real-time) and must be proven with a 10 s test first.
- Avoid: Building Set 6ab39c80 (share-alike licence); the van's front badge renders doubled.

**Film build (23 Dec, cinematic-film skill, asked for by the user):** `build/film/` (scene.py, mk.py, script.json, beats.md, quads). Nine 1080x1920 realistic stills (shot.py: day1, closeup, market, lean; shot2.py: buysell, types, candle, order, day2, ~80 s each at 28 spp) on a 3x3 board; one camera glides and zooms over them. Lessons are drawn in code in perspective on the blank street screens (quad_*.json = screen corners). Voice and timing = the published Day 1 voice (r38 voice_M). Captions one line at y 274, watermark bottom left, both clear of the rider. 60 fps. The bike does not ride frame by frame (that would need 100+ hours of rendering).
**Movement (v3):** sideways board slides were dropped (bike left the frame, blur). `Stage` in scene.py now draws each scene in layers: street plate without the bike (`LAYERS=1 python3 shot.py/shot2.py ...` -> plate_/mask_, then `layers_prep.py <keys> 1080`), soft shadow, rider cut-out. The street grows (rear view) or falls back (front view) while the rider stays, with a tiny bob; scene changes are 0.55 s zooms through the rider. Captions sit in the clear gap per scene. Done so far: day1, closeup, buysell; still to do: market, types, candle, lean, order, day2 + the 3x3 wall. Speed ~7.6 frames/s with 3 workers (82 s = ~11 min).
**Status:** look approved by the user ("Yes", 23 Dec). 10-second test (0-11.6 s, 1080x1920, 60 fps, voice + music + soft effects, -14 LUFS) sent for approval. The user then stopped the project. Do not post without a go. skia needs `apt-get install libegl1 libgl1`. Credit the CC BY model authors in the caption.

## Arshad r60: Supreet Chemicals IPO, FULL 3D with Arshad's 3D clone (23 Dec 2026) — RENDERED, NOT posted
- Reference DhRuHdXM31Q (amx_trader, content/structure only). Own script, sets and palette. Folder reels/2026-12-23-arshad-supreet-ipo-3d/ (video 55.0 s 1080x1920 30 fps, −14.2 LUFS, cover, captions/M.txt, build/). One version (M) only; hook versions A–F not made.
- Topical: IPO closes 24 Dec 2026. Thu 24 Dec already has 12 Trials (9 AM–8 PM), so a slot needs the user's OK.
- Blender Cycles on CPU (bpy from PyPI): 720x1280, 7 samples + denoise, upscaled to 1080x1920. ~6.2 s/frame on 4 cores, full render ~2 h 50 min. Resumable per frame; re-render one shot with `rq.py outdir 720 7 1 4 30 s12,s13`.
- Clone = the user's own 3D model (suit + sunglasses): PRIVATE like their photos, never commit the model or renders of its texture sheet. Lips cut open + head turns; arms are fused to the jacket, so no gestures.
- Captions cover y 1262–1490: keep props and the clone's face above y≈1240 (camera shift_y −0.08 to −0.14 does it).
- Voice Speko Gemini hi-IN. It says "Harshad" for Arshad: leave the name out of the script, show the handle on screen.

## Arshad r61: 4 IPOs closing 24 Dec (23 Dec 2026)
- Reference DhS-IVcppwW. Retold in our words, ts-v2 look, faceless. One key number per IPO; no apply/avoid verdict, no GMP.
- Numbers (search results only, IPO/news sites are blocked here; build/SOURCES.md): Sagar Defence PAT ~31 → ~88 cr, ~246x P/E, QIB 0.00x on 23 Dec 5:07 PM; Krishna Buildspace PAT ~11 → ~25 cr, operating cash flow negative Apr–Sep 2026; Maharaja Polyfab min 3,200 × ₹84 = ₹2,68,800; Supreet Chemicals PAT 25.6/51.9/58.2 cr.
- Dropped as unconfirmed: 55.67% single-customer share, exact cash-flow amounts, Supreet P/E.
- 60.6–63.4 s, −14.2 to −14.7 LUFS, captions lead ~0.10 s. Folder reels/2026-12-23-arshad-4-ipo-24dec/.
- Trials (MANUAL, AI label on, deferral on): Thu 24 Dec 9 AM–2 PM IST hourly. Check trig_01RJjCsvUdqzwdQ3qKxgiJxv Thu 2:15 PM.
- r50 (Australia gold) A–F MOVED from Thu 24 Dec to Mon 28 Dec 9 AM–2 PM IST.

## Arshad r62: 2027 market holidays (23 Dec 2026)
- Reference DhS11G_P75G. Retold in our words, ts-v2 look, faceless.
- 10 weekday holidays in 2027: 26 Jan, 10/22/26 Mar, 14/15/19 Apr, 17 May, 16 Jun, 29 Oct. 20–28 March = 9 days with 3 leaves; 14–19 April = 6 days with 1 leave; 134 days between 16 June and 29 Oct. Sources: search results only (build/SOURCES.md).
- Dropped: 15-vs-10 comparison, 251 trading days, 135.
- 52.8–54.5 s, about −14.3 LUFS, captions lead ~0.10 s. Version E: a stray 0.2 s syllable at the end of the hook was muted in voice_E.wav before mixing (re-running buildS.py brings it back).
- Trials (MANUAL, AI label on, deferral on): Tue 29 Dec 9 AM–2 PM IST hourly. Check trig_01Dmm2Sayv7ZmXagTtUcigmx Tue 2:15 PM. Folder reels/2026-12-23-arshad-2027-market-holidays/.

## Arshad r63: bank cash shortage (23 Dec 2026)
- Reference DhSo085PEeu. Retold in our words, ts-v2 look, faceless. Calm tone: deposits are not gone, this is banks' daily cash.
- Numbers (search results only, build/SOURCES.md): ~₹3.4 lakh cr shortage on 21 Dec, largest since March 2010 (Bloomberg index); loans +20.3%, deposits +16.8% (year to 30 Nov); repo 5.50% (Oct) → 6.00% (4 Dec).
- Dropped as unconfirmed: ₹42,000 cr, ₹5 lakh cr tax outflow, "till March", exact FD range.
- 54.1–55.2 s, about −14.4 LUFS, captions lead ~0.10 s.
- Trials (MANUAL, AI label on, deferral on): Mon 28 Dec 3–8 PM IST hourly. Check trig_01HAL1aXs5H5H7rUcphht1ZP Mon 8:15 PM. Folder reels/2026-12-23-arshad-bank-cash-crunch/.
- r50 check on its new day: trig_017H3qjdQLpFyAP2cK1rf1b4 Mon 28 Dec 2:15 PM.
- Voices for r61+r62+r63 cost about $0.07; Speko balance $3.54.

### Line-up from 24 Dec (IST, hourly, all Trial)
- Thu 24: r61 9 AM–2 PM · r52 3–8 PM
- Fri 25: r54 9 AM–2 PM · r55 3–8 PM
- Sat 26: r48 D/E/F, r47 C/F, r46 A/D/E/F, r51 B/E/F 9 AM–8 PM
- Sun 27: r58 9 AM–2 PM · r59 3–8 PM
- Mon 28: r50 9 AM–2 PM · r63 3–8 PM
- Tue 29: r62 9 AM–2 PM

- 24 Dec 2:15 PM IST: r61 A–F all LIVE on Trial, no failures: A DhUPaLrCPzW, B DhUWRfgTlT_, C DhUdNXLhZuL, D DhUkHNVw0vT, E DhUq_Exh94J, F DhUxvRMBFyI.
- 24 Dec 8:15 PM IST: r52 (2027 sector) A–F all LIVE on Trial, no failures: A DhU4miBplE9, B DhU_eQVq5fa, C DhVGWKIBFS7, D DhVNPNHsU92, E DhVUH94isUE, F DhVa8OYxjfb.

## Arshad r64: SEBI SME IPO rules (25 Dec 2026)
- Reference DhVqIMtP7Kr. Retold in our words, ts-v2 look, faceless; reference graphics reused, creator not shown. Facts and dropped claims in build/SOURCES.md. Rules are board-approved, NOT yet in force: recheck before reusing.
- 53.0-54.1 s, -14.2 to -14.4 LUFS. Folder reels/2026-12-25-arshad-sme-ipo-new-rules/.
- Trials (MANUAL, AI label on, deferral on): Tue 29 Dec 3-8 PM IST hourly. Status check Tue 8:15 PM.
- Disk note: the session disk filled up (ffmpeg exit 228 = no space). Old rNN/ts/audio mixes and rNN/ts/out/part_*.mp4 are rebuildable and safe to delete.

## Arshad r65: Nifty Wednesday effect (25 Dec 2026)
- Reference DhVXHQEP2ao. Its numbers could not be confirmed, so all figures are our own calculation (build/nifty_weekday.py, Nifty 50 closes 3 Nov 1995-11 Oct 2024, price index). The period is shown on screen.
- 57.2-58.1 s, -13.8 to -14.0 LUFS, captions lead the voice ~0.1 s (r64 too). Folder reels/2026-12-25-arshad-nifty-wednesday/.
- Trials (MANUAL, AI label on, deferral on): Wed 30 Dec 3-8 PM IST hourly. Status check Wed 8:15 PM.

## Arshad r66: Zerodha's first IPO mandate, Acko (25 Dec 2026)
- Reference DhVJqUFvPeV. Neutral news, no broker promotion, no founder photos. The reason Zerodha entered is given only as a possible one. Facts in build/SOURCES.md.
- 60.2-60.7 s, -14.1 to -14.3 LUFS, captions lead the voice ~0.1 s. Folder reels/2026-12-25-arshad-zerodha-pehla-ipo/.
- Trials (MANUAL, AI label on, deferral on): Wed 30 Dec 9 AM-2 PM IST hourly. Status check Wed 2:15 PM. Next free Trial slots: Thu 31 Dec.

### STANDING RULE (25 Dec 2026, user): "Follow the pattern for / First all Main or A video / Then Rest"
- @arshad_76__ Trials: when several reels are queued, every reel's Main/A version goes out first, then the B-F versions. Still max ~12/day, 1 per hour.
- Applied 25 Dec (18 posts moved, all confirmed scheduled). Fri 25 Dec IST: 9 AM r54A, 10 r66A, 11 r64A, 12 PM r46A, 1 r50A, 2 r58A, 3 r55A, 4 r59A, 5 r62A, 6 r63A, 7 r65A, 8 r55F.
- r54 B Sat 2 PM; r54 C/D Sun 9 AM/3 PM; r54 E/F Mon 9 AM/3 PM; r55 B/C Tue 9 AM/3 PM; r55 D/E Wed 9 AM/3 PM. All other B-F slots unchanged. This replaces the older per-reel "A-F 9 AM-2 PM" lines above. Next free slots: Thu 31 Dec.
- Status checks now cover time windows (2:15 PM and 8:15 PM IST; Sat 8:15 PM only), not single reels.
- Repo tip: the old local clone tries to download full history on pull. Use a small clone: git clone --filter=blob:none --no-checkout --single-branch --branch main, then sparse-checkout /MEMORY.md and /pipeline/arshad-trials/.

### STANDING RULE (25 Dec 2026, user): "Only M will Go Live not A" (replaces the message a few minutes earlier, "A or M version will directly go on Page")
- @arshad_76__ only: the M (main) version posts directly on the page as a normal reel (vidIQ trialParams null, AI label on). A, B, C, D, E, F ... are all Trials (MANUAL). Trial order is still every reel's A first, then B-F.
- So a new reel needs an M version for the page plus A-F for Trials.

### STANDING RULE (25 Dec 2026, user): main feed has no daily limit, one M every 3 hours
- User: "For Main feed there is no Limitations to upload so Clear that queue by posting in every 3 hours / Starts from 12 Pm with proper Cover Page and Captions keyword and hashtags". @arshad_76__ only. The Trial limit (max ~12 a day, 1 per hour) is separate and still applies to A-F.
- Cover: vidIQ cannot set a cover, so the designed cover is the first frames of the video (Instagram uses the first frame). Caption: M hook line, one keyword line, details, sources, 8 hashtags.
- Started with COVID M, Fri 25 Dec 12:00 PM IST (vidIQ postId 39817ece-461b-47ca-a131-69413855ff85). The other queued reels had no M, so M versions were made with a new hook line + the reel's own checked body: project r1NN, scripts r64tools/mkM.py, allM.sh, packM.py (scratchpad).
- **User, 25 Dec: "Do not post at 12 am 3 am and 6 am".** Page slots are only 9 AM, 12 PM, 3 PM, 6 PM, 9 PM IST.
- All 12 page M reels are live or scheduled in vidIQ (IDs in queue.json, keys ending -M). COVID Trials: A Sat 26 Dec 8 AM, B-F Thu 31 Dec 12-4 PM IST. Next free Trial slot Thu 31 Dec 5 PM; next free page slot Sun 27 Dec 6 PM.
- Every status check should also look at the page M posts. Do not remove or repeat them.
- Caption timing: the first caption of a line starts from captions[].s in web/tl_V.json, not from words[]; change both when fixing an early word. runT.sh skips parts whose logs say done, so empty out/log_V_1..4 before a re-render.
- M lineup: Fri 25 Dec 3 PM Zerodha/Acko, 6 PM SME IPO rules, 9 PM gold events; Sat 26 Dec 9 AM 2027 holidays, 12 PM RBA gold, 3 PM commodity evening, 6 PM bank cash, 9 PM MSEDCL IPO; Sun 27 Dec 9 AM Nifty Wednesday, 12 PM e-challan, 3 PM WhatsApp CTA.

## Arshad Top 5 Swing Trades, December 2026 (25 Dec 2026): user's own finished video, 10 Trial versions A-J
- NEWEST (user, 26 Dec 2026): "use the same video that we created", "Just scedule them Apart on each day". No remake. D posted 26 Dec; one version a day, IST: A Sun 27 Dec 2:30 PM, C Mon 28 3:30 PM, G Tue 29 4:30 PM, B Wed 30 5:30 PM, E Thu 31 6:30 PM, F Fri 1 Jan 7:30 PM, H Sat 2 Jan 9:30 PM, J Sun 3 Jan 10:30 PM, I Mon 4 Jan 11:30 PM. This replaces every older hold or time below.
- Folder reels/2026-12-25-arshad-top5-swing/ (video, covers, captions, build/mk.py). 34.1 s, 1080x1920, content and audio unchanged; only zoom-out 2% (A) to 6.5% (J), own cover and own caption per version.
- Zoom-out method: anchor to the bottom, extend the top (smear), reflect the sides. No blurred frame (shows as a border), no bottom reflection (mirrors text).
- A/D/G scheduled as Trials Thu 31 Dec 9/10/11 AM IST (user approved after the SEBI / unverified-returns warning). Other 7 held until results and the user's yes. Next free slot Thu 31 Dec 12 PM.

## r68 · UPI MDR charge on hold, "Scout Live" hook (@arshad_76__, 25 Dec 2026)
- Reference DhVVRlWo-SA (user: "Use the same hook as Refrence video Of Scout Live"). Folder reels/2026-12-25-arshad-upi-mdr-scout/. ts-v2 look, Speko Gemini hi-IN, about $0.05 with the transcript, balance $2.95.
- M hook = the reference's hook line. "80% of India" left out (no source); political ending left out; no faces (own Scout Live card).
- Facts and sources: build/SOURCES.md. Sync M max 0.125 s, -14.5 LUFS.
- Not scheduled: the Social Media Manager decides (rule below). The first M slot (Sun 27 Dec 6 PM) was cancelled.
- 25 Dec, user: "You havent Used the images that been used in reference". M (user: "This looks good") and A-F re-rendered with the reference's own images (build/ref68.py). Lesson: use a reference's images from the first version; leave out creators' faces and unsourced figures. The video session also makes the _kw copies.
- DONE and on GitHub: M v2 + A-F with covers and captions. Sync max 0.173 s, -14.1 to -14.5 LUFS.
- M v2 follows the reference pacing (27 picture changes a minute, Breaking News on frame 1); style recipe in the reel's build/ folder.
- Status Fri 25 Dec 2:15 PM IST: six A Trials (r54, r66, r64, r46, r50, r58) and the COVID page reel are LIVE, no failures; links in queue.json.

## r69 · Dal Lake fire, 25 Dec 2026 (@arshad_76__)
- Reference DhXUy0dSLQB (user: "Use the Reference Video and Photo But dont use creator face"). Folder reels/2026-12-25-arshad-dal-lake-fire/: M + A-F, covers, captions, _kw copies. Timely news.
- Real fire clips, photos and headline cards cropped from the reference; no creator face. Facts: build/SOURCES.md.
- Checks: M 59.97 s, -14.4 LUFS, sync max 0.173 s. A-F 59.2-61.0 s, -14.1 to -14.3 LUFS, sync max 0.198 s.

## Videos on YouTube are deleted from GitHub (25 Dec 2026)
- User asked to delete videos already uploaded to YouTube from GitHub. 106 reel.mp4 files (2.4 GB) removed; list, YouTube links and restore commit: pipeline/trial-reels/youtube_deleted.json. Captions, covers and notes stay.
- RULE (user, 25 Dec 2026): "Only Those Videos Should be Deleted that is already uploaded on insta And Youtube Both. Run this Task Everyday At 3 Am". Nightly task uses pipeline/trial-reels/cleanup.py. Restored because not on Instagram: 2026-12-08-direct-vs-regular, 2026-12-11-india-investor-gap-full. Six more (gann date, Atomberg, top 10 companies, 10 mutual fund types, 7 money rules, SIP 3 mistakes, all -a) stay deleted: their -v3-a version is on Instagram.
- Kept although on YouTube, because they are not on Instagram yet: oyo-ipo-7-terms-a, 5-stocks-near-breakout-a, mid-air-refueling-3d-a, jan-1-six-money-rules-a.

## r70 · COVID variant PJ.2.1 "Covid-19 is back?" (@arshad_76__, 25 Dec 2026)
- Reference DhXWXfxIjrr (user: "Use the exact Hook For M use the reference Video and Photo And Background Music same But do not use the creator Face"). Folder reels/2026-12-25-arshad-covid-is-back/ (NOT arshad-covid-perijove, that is r67).
- M = the reference's opening lines in our voice, its photos/cards, its own background music with the voice removed. A-F use the same music.
- "Hospitalisation increased" left out (no source). Facts: build/SOURCES.md.
- Checks: M 60.4 s, -14.2 LUFS. A-F 53.7-55.0 s, -14.1 to -14.5 LUFS. Sync median about 0.1 s.
- LESSON 1: before packing, check that the reel folder does not exist yet (r70 briefly overwrote r67 files in commit 2bc5b1e; restored in f3046ce).
- LESSON 2: alist.py finds the reference music by reel number; an M build (r1NN) needs its own r1NN_ref_(Instrumental).wav link. Verify by comparing music_A.wav with the reference track.
- r70 v2 (25 Dec evening): the reference's white card said WHO classified PJ.2.1 on 23 Dec 2026; the NICD date is 19 Nov 2026. The manager session caught it. M + A-F re-rendered with our own card, "30+" marked as media reports, captions fixed. LESSON 3: check every date and claim printed on a borrowed card, not only the spoken script.

## Background music rule (user, 25 Dec 2026) - replaces "use the reference's own music" for new reels
- "Use the Background Music Method in Our every Video" (reference DZiCxgXBrZC) + "Do not use same sound in every video Go in Proper Sequence method After Deciding what we are making".
- Decide the video type first (educational / story / emotional / vlog / ad), then take the next unused track of that group. Every version M, A-F gets a different track. How-to, list and ledger: pipeline/arshad-trials/music/.
- If the user asks for a reference's own music for one reel, that request wins for that reel.
- Quality rule for new reels ("Video Quality Should be Best Quality"): crop from the highest-resolution reference, clips at 30 fps, final encode crf 14.

## r71 · MedTech sector (@arshad_76__, 25 Dec 2026)
- Reference DhVxUyGzKj5 ("Use the Reference Images or Video for Our Version / Video Quality Should be Best Quality"). Folder reels/2026-12-25-arshad-medtech-sector/: M + A-F.
- The reference's clips and cards at native resolution, no creator face. Its three stock picks, prices and charts left out; Poly Medicure is only a revenue-vs-profit example. Facts: build/SOURCES.md.
- M: 72.4 s, -14.3 LUFS, sync median 0.11 s.
- A-F done and pushed: 67-70 s, checked for sound level, black frames and sync (median about 0.1 s).

- Status Fri 25 Dec 8:15 PM IST (@arshad_76__): the 3-8 PM slots all went LIVE, no failures: Trials r55-A, r59-A, r62-A, r63-A, r65-A, r55-F; page Zerodha/Acko M (3 PM) and UPI MDR Scout M (6 PM). Links in queue.json.

## r72 · 10 small caps with 40%+ market share (@arshad_76__, 25 Dec 2026)
- Reference DhX68ODOdyU, user: "Use the Same Hook For M version". M uses the reference's Bigg Boss hook in our voice. One line changed: "shayad kabhi nahi haar sakte" became "apne market mein harana mushkil hai" (cannot be supported); its save/follow line is at the end, not in the hook.
- Folder reels/2026-12-25-arshad-smallcap-monopoly. M 90.2 s, -14.3 LUFS, captions within 0.14 s. Facts and caveats in build/SOURCES.md.
- A-F ready 25 Dec: 75.9-77.5 s, -14.1 to -14.3 LUFS, no black frames. The sync tool flags 'Aathvi' in A-E as 1 s late: false alarm, raw audio confirms the caption is right.
- Music: M Guerilla Tactics, A City Sunshine, B Beat One, C Beginning of Conflict, D Action Strike, E Adding the Sun, F Mothership.
- LESSON: after a long pause in the voice, the aligner can put the next word too early (1.2 s here). Check sync max, not only the median, and confirm against the raw audio before changing anything.

## r73 · Transline Technologies IPO, Samsung funds (@arshad_76__, 25 Dec 2026)
- Reference DhXp0BFRaCv. Folder reels/2026-12-25-arshad-transline-samsung-anchor. M v2 70.8 s, -14.2 LUFS, captions within 0.13 s, no black frames. TIME-SENSITIVE: IPO 28-30 Dec.
- Corrected against the reference: the Samsung buyers are investment funds, not the phone maker; its OYO 1.89x subscription was dropped (reports say 1.74x). Facts in build/SOURCES.md; RHP not opened.
- Music: M Final Step, A Meditating Beat, B Dreams of Vain, C Screen Saver, D Evil Incoming, E From Page to Practice, F Desert Fox Underscore. The library was extended because the story list had looped.
- A-F ready 25 Dec: 67.8-69.2 s, -14.0 to -14.2 LUFS, no black frames, captions within 0.15 s.
- FIX: first M (4441bdd) said "teen saal se negative hai" for operating cash flow; it was slightly positive (+0.17 crore) in the June 2026 quarter. Found by the manager, confirmed in several reviews, voice/card/caption corrected in v2.
- LESSON: before saying a trend is still going on, check the latest quarter too.
- LESSONS: check the hook audio for a line spoken twice (one take did that); reference cards may carry "AI" text, crop it out; music is chosen in the alist.py 'synth' step, not 'mix'.

## Arshad page carousels (user, 26 Dec 2026)
"For Arshad We have To create the Carusal Image Post and source will be our Reel only. In a Atleast one with same rule as Traders station": understood as one a day. SOURCE changed by the user on 28 Dec 2026 ("ok shift 2 to arshad for carousels"): the creator aismmarkets first, and our own Arshad reels when it has nothing new that fits. Own style, never the Traders Station theme or course slide. How: `pipeline/arshad-carousel/README.md`. Sets: `carousels/<date>-arshad-<topic>/`. READY: `carousels/2026-12-26-arshad-six-websites`, `carousels/2026-12-27-arshad-lok-adalat-challan` (timely: before 4 January, never after 7 January). The manager schedules.
- 28 Dec 2026: carousels/2026-12-28-arshad-demat-5-cheezein (READY, evergreen), from our reel r89.

## r138 · The Economist's 3 risks for 2027 (@arshad_76__, 3 Jan 2027)
Folder `reels/2027-01-03-arshad-2027-ke-3-khatre` (M, A, B). From https://www.instagram.com/reel/DhsyFd_NGdm/ (never its creator, title or captions).
- Best in January 2027. Recheck that the US 10-year yield is still above 5 percent before each post.
- No forecast and no loan advice. If the US 10-year yield is below 5 percent, hold it and tell the reel chat.
- M and B are ready. A is the premium 3D version and comes into the same folder when its render is finished: until then use M and B only.
- Keep M and A some days apart. M is the animated cartoon look, B the cinematic B-roll look.
- Music: creators' own songs, voice removed: M Neoclassical, A Succession, B LTCG.
- Sources: build/SOURCES.md.

## r137 · Qatar shut two gas ports: what about your gas? (@arshad_76__, 3 Jan 2027)
Folder `reels/2027-01-03-arshad-qatar-gas-port-band` (M, A, B). From https://www.instagram.com/reel/DhsabeUMzBe/ (never its creator, title or captions).
- DATED: best 3 to 7 January. Recheck before every post whether the ports have reopened or a shortage has been announced; if so, hold it and tell the reel chat.
- It says "no shortage reported" and "the real risk is price". If the ports reopen, hold all three.
- M and B are ready. A is the premium 3D version and comes into the same folder when its render is finished: until then use M and B only.
- Keep M and A some days apart. M is the animated cartoon look, B the cinematic B-roll look.
- Music: creators' own songs, voice removed: M DhsabeU (the own music of the idea reel, voice removed), A LuxAeterna, B Fibonacci.
- Sources: build/SOURCES.md.

## r136 · Internet for a week, LPG for a month: what is true? (@arshad_76__, 3 Jan 2027)
Folder `reels/2027-01-03-arshad-internet-lpg-sach` (M, A, B). From https://www.instagram.com/reel/Dhs_Q3pun0i/ (never its creator, title or captions).
- Best in the next 10 days (by 13 January). Recheck the LPG and Hormuz news before each post; do not post if a real LPG shortage has been announced.
- The reel says the worldwide internet stop has no proof and the LPG risk is real but supply did not stop in 2026. If a shortage is announced, hold M and A and tell the reel chat.
- M and B are ready. A is the premium 3D version and comes into the same folder when its render is finished: until then use M and B only.
- Keep M and A some days apart. M is the animated cartoon look, B the cinematic B-roll look.
- Music: creators' own songs, voice removed: M DhsQ3 (the reference's own), A Dg7h, B DgZY.
- Sources: build/SOURCES.md.

## r135 · Can a dollar cross 100 rupees? (@arshad_76__, 2 Jan 2027)
Folder `reels/2027-01-02-arshad-dollar-100-rupaye` (M, A, B). From https://www.instagram.com/reel/DhsEyizIs0k/ (never its creator, title or captions).
- M and A: first half of January, check the rupee rate on the day (the reel says about 94). B until the end of January.
- Not a forecast. If the rupee moves more than 2 away from 94, tell the reel chat first.
- Keep M and A some days apart.
- M is in the animated cartoon look with emotion effects. A this page's usual look. B (the former C) is the cinematic B-roll look; its clips are in clips_used.json.
- Music: creators' own songs, voice removed: M Casino, A Bharose, B DhpsyU.
- Sources: build/SOURCES.md.

## r134 · Gulf flights stopped: refund, insurance, remittances (@arshad_76__, 2 Jan 2027)
Folder `reels/2027-01-02-arshad-gulf-flight-ticket` (M, A, B). From https://www.instagram.com/reel/Dhr4a24sYDP/ (never its creator, title or captions).
- M and A: only while Gulf flights are disrupted, best 2 to 4 January. B (what to do when a flight is cancelled) is evergreen.
- Search the news before posting M or A: the flight list and the 3 January 2 AM date change quickly.
- A person died. Keep the tone calm, never name or show them.
- M is in the animated cartoon look with emotion effects. A this page's usual look. B (the former C) is the cinematic B-roll look; its clips are in clips_used.json.
- Music: creators' own songs, voice removed: M DhA, A DhjzIw, B DhqeO.
- Sources: build/SOURCES.md.

## r133 · Nuclear bomb on Iran: claim against proof, and gold (@arshad_76__, 2 Jan 2027)
Folder `reels/2027-01-02-arshad-nuclear-bomb-sach` (M, A, B). From https://www.instagram.com/reel/Dhr82saORwM/ (never its creator, title or captions).
- M and A: post by 4 January, after reading the latest news. B (3 checks before you believe a message) is usable while the war is in the news.
- Search the news before posting: if any government speaks about a nuclear weapon, do not post M or A and tell the reel chat.
- No side is taken.
- Keep M and A some days apart if the news allows it.
- M is in the animated cartoon look with emotion effects. A this page's usual look. B (the former C) is the cinematic B-roll look; its clips are in clips_used.json.
- Music: creators' own songs, voice removed: M Dhk8, A Dhme, B Dhjz.
- Sources: build/SOURCES.md.

## r132 · Brokers like banking for 2027, but their 2026 targets missed (@arshad_76__, 2 Jan 2027)
Folder `reels/2027-01-02-arshad-broker-target-banking` (M, A, B). From https://www.instagram.com/reel/DhrTsp5tpQ4/ (never its creator, title or captions).
- Best in January 2027.
- Not a tip: no bank is named as a pick.
- Keep M and A some days apart.
- M is in the animated cartoon look with emotion effects. A this page's usual look. B (the former C) is the cinematic B-roll look; its clips are in clips_used.json.
- Music: creators' own songs, voice removed: M LTCG, A DhnEU5, B Strategy.
- Sources: build/SOURCES.md.

## r131 · War with Iran again: petrol, oil and calm steps (@arshad_76__, 2 Jan 2027)
Folder `reels/2027-01-02-arshad-iran-jang-petrol` (M, A, B). From https://www.instagram.com/reel/DhraQQ8MxX3/ (never its creator, title or captions).
- M and A: news, best 2 to 5 January. B until about 15 January.
- Search the news again before posting M or A: a ceasefire, or a petrol price change in India, makes them out of date.
- No side is taken. Never name the island.
- The older reel r129 says nobody knows who attacked. That is out of date: do not post its M and A.
- M is in the animated cartoon look with emotion effects. A this page's usual look. B (the former C) is the cinematic B-roll look; its clips are in clips_used.json.
- Music: creators' own songs, voice removed: M Succession, A Hormuz, B DhmjlS.
- Sources: build/SOURCES.md.

## r130 · Gold from mercury, claim against proof (@arshad_76__, 2 Jan 2027)
Folder `reels/2027-01-02-arshad-paara-se-sona` (M, A, B). From https://www.instagram.com/reel/DhqhRm_KZ2U/ (never its creator or title).
- Any day in January; search for a new lab result first.
- It is a claim, not a proof. If a new lab report comes, check before posting.
- Traders Station has its own older reel on this topic; keep them some days apart.
- M is in the animated cartoon look with emotion effects. A this page's usual look. B (the former C) is the cinematic B-roll look; its clips are in clips_used.json.
- Music: creators' own songs, voice removed: M Dhk8 (the reference's own), A Dhjl, B DgZY.
- Sources: build/SOURCES.md.

## r129 · Blasts in Iran on New Year night, oil and your pocket (@arshad_76__, 2 Jan 2027)
Folder `reels/2027-01-02-arshad-iran-dhamake-tel` (M, A, B). From https://www.instagram.com/reel/DhqeOydsYMW/ (never its creator, title or the watermarked clip).
- M and A: news, post within 3 to 4 days (2 to 5 January). B any time in January.
- Before posting M or A search the news again: who was behind the blasts, and the two missing Indian seafarers. If either is known, do not post M and A.
- Never say who did it. No side is taken.
- M is in the animated cartoon look with emotion effects. A this page's usual look. B (the former C) is the cinematic B-roll look; its clips are in clips_used.json.
- Music: creators' own songs, voice removed: M DhqeO (the reference's own), A DhlD, B Dhh6.
- Sources: build/SOURCES.md.

## r128 · 6 rules that changed on 1 January 2027 (@arshad_76__, 2 Jan 2027)
Folder `reels/2027-01-02-arshad-6-naye-niyam-2027` (M, A, B). From https://www.instagram.com/reel/DhqA_h2hSVt/ (never its creator, title or news cards).
- Best in January 2027, all three versions.
- Recovery calls end at 7 PM; the reference said 10 PM, which is wrong.
- M is in the animated cartoon look with emotion effects. A this page's usual look. B (the former C) is the cinematic B-roll look; its clips are in clips_used.json.
- Music: creators' own songs, voice removed: M DhqA_h (the reference's own), A DhnhPB, B DhkY.
- Sources: build/SOURCES.md.

## r127 · One grain of rice and compounding (@arshad_76__, 2 Jan 2027)
Folder `reels/2027-01-02-arshad-ek-daana-compounding` (M, A, B). From https://www.instagram.com/reel/Dhp58BHutxY/ (never its creator, title or TV clips).
- Evergreen, any day.
- 12% is only an example: always keep "guarantee nahi".
- M is in the animated cartoon look with emotion effects. A this page's usual look. B (the former C) is the cinematic B-roll look; its clips are in clips_used.json.
- Music: creators' own songs, voice removed: M Dhp58B (the reference's own), A DhlHab, B Dhh4w.
- Sources: build/SOURCES.md.

## r126 · Fibonacci extension tested on gold and Nifty (@arshad_76__, 1 Jan 2027)
Folder `reels/2027-01-01-arshad-fibonacci-extension-test` (M, A, B, C). From https://www.instagram.com/reel/DhpsyUzh0Nx/ (never its creator or title).
- Evergreen, any day.
- Always keep the failed test in: the tool is an estimate, not a signal.
- M is in the animated cartoon look with emotion effects. A and B this page's usual look. C is the cinematic B-roll look; its clips are in clips_used.json.
- Music: creators' own songs, voice removed: M DhpsyU (the reference's own), A DhptBP, B DhjzIw, C Dhh3cr.
- Sources: build/SOURCES.md.

## r125 · Gold: zero return for 10 years? (@arshad_76__, 1 Jan 2027)
Folder `reels/2027-01-01-arshad-gold-10-saal-zero-return` (M, A, B, C). From https://www.instagram.com/reel/DhpilQbyycl/ (never its creator or title; its gold-bar picture is used whole).
- M, A and B within about two weeks: prices are dated 31 December 2026 on screen; look at the gold price again after 15 January. C any day in January.
- Never say gold will give zero return: the line is a question. Keep "pakka nahi hai".
- M is in the animated cartoon look with emotion effects. A and B this page's usual look. C is the cinematic B-roll look; its clips are in clips_used.json.
- Music: creators' own songs, voice removed: M DhpilQ (the reference's own), A DhpzjU, B Dhpyh6, C DhnEU5.
- Sources: build/SOURCES.md.

## r124 · Fed record, repo rate and your EMI (@arshad_76__, 1 Jan 2027)
Folder `reels/2027-01-01-arshad-emi-fed-rbi` (M, A, B, C). From https://www.instagram.com/reel/DhnhPBXBr5H/ (finfactswithmanoj; never its creator or title).
- M and A before the RBI decision of 5 February 2027. B and C any day (C says the repo rate was 5.25% at the start of 2026 and 6% at the end).
- The rate rise is a possibility, not certain: keep "abhi pakka nahi hai".
- M's music is another creator's song: the reference reel has almost none.
- M is in the animated cartoon look with emotion effects. A and B this page's usual look. C is the cinematic B-roll look; its clips are in clips_used.json.
- Music: creators' own songs, voice removed: M LTCG, A DhiM9, B DhlDP, C DhhkJ.
- Sources: build/SOURCES.md.

## r123 · US copper tariff and your AC (@arshad_76__, 1 Jan 2027)
Folder `reels/2027-01-01-arshad-copper-15-tariff` (M, A, B, C). From https://www.instagram.com/reel/DhnPsH4gcBk/ (univest.in; never its creator or title; its pictures had text on them, so stock photos are used).
- M and A within a week (news of 31 Dec 2026). B and C later too, while the tariff stands.
- Prices are of the one day the news came. Not a call to buy copper or any share.
- M is in the animated cartoon look with emotion effects. A and B this page's usual look. C is the cinematic B-roll look; its clips are in clips_used.json.
- Music: creators' own songs, voice removed: M DhnPs (the reference's own), A DhiA2, B DhAJJ, C DhiWR.
- Sources: build/SOURCES.md.

## r122 · Opening range: the price room with two doors (@arshad_76__, 1 Jan 2027)
Folder `reels/2027-01-01-arshad-price-ka-kamra` (M, A, B, C). From https://www.instagram.com/reel/DhnP-TxPv4q/ (dollarswithprasad; never its creator or title; its drawings are used whole in A and B).
- Evergreen, any day.
- Always keep the words "ye har baar kaam nahi karta" and the stop loss line.
- M is in the animated cartoon look with emotion effects. A and B this page's usual look. C is the cinematic B-roll look; its clips are in clips_used.json.
- Music: creators' own songs, voice removed: M DhnPT (the reference's own), A Dhh4g, B Dhkk7, C Dg7h5.
- Sources: build/SOURCES.md.

## r121 · The plane that came back, and stop loss (@arshad_76__, 31 Dec 2026)
Folder `reels/2026-12-31-arshad-plane-aur-stop-loss` (M, A, B, C). From https://www.instagram.com/reel/DhnGidLv91a/ (dollarswithprasad; never its creator or title; its own 3D scenes are used whole in A and B).
- Evergreen, any day (the SEBI number is for 2025-26; check after the next SEBI study).
- The army part of the story is simplified, partly legend: the caption says so, keep it.
- 87 of 100 is SEBI for 2025-26 (87.7%).
- M is in the animated cartoon look with emotion effects. A and B this page's usual look. C is the cinematic B-roll look; its clips are in clips_used.json.
- Music: creators' own songs, voice removed: M DhnGid (the reference's own), A DhkO, B Bharose, C LuxAeterna.
- Sources: build/SOURCES.md.

## r120 · Market order or limit order (@arshad_76__, 31 Dec 2026)
Folder `reels/2026-12-31-arshad-market-ya-limit` (M, A, B, C). From https://www.instagram.com/reel/DhmnfTFPe8F/ (dollarswithprasad; never its creator or title; its drawings are used whole in A and B).
- Evergreen, any day.
- All prices are examples. Evergreen.
- M is in the animated cartoon look with emotion effects. A and B this page's usual look. C is the cinematic B-roll look; its clips are in clips_used.json.
- Music: creators' own songs, voice removed: M DhmnfT (the reference's own), A Strategy, B Dhjz, C Dhhp.
- Sources: build/SOURCES.md.

## r119 · 7 IPOs of 2027, whose pocket the money goes to (@arshad_76__, 31 Dec 2026)
Folder `reels/2026-12-31-arshad-ipo-2027-paisa-kiska` (M, A, B, C). From https://www.instagram.com/reel/DhnHlKysuS3/ (legitfinancials; never its creator or title; its other pictures are used whole in A and B).
- M and A: news as of 31 Dec 2026; best in January. Check again if any of the seven IPOs gets a date or price. B is evergreen. C: check first if Zepto brings its IPO back.
- Zepto's IPO is PAUSED and Pernod Ricard is from reports only: keep both words. No date is fixed for any.
- The older Traders Station reel ipo-2027-top5-a is another angle and page.
- M is in the animated cartoon look with emotion effects. A and B this page's usual look. C is the cinematic B-roll look; its clips are in clips_used.json.
- Music: creators' own songs, voice removed: M Succession, A Dhj4, B Dhkl, C Dhjy.
- Sources: build/SOURCES.md.

## r118 · Billionaires' bunkers, claim vs proof (@arshad_76__, 31 Dec 2026)
Folder `reels/2026-12-31-arshad-bunker-6-mahine` (M, A, B, C). From https://www.instagram.com/reel/DhmeNmkSAai/ (unfiltered_pranavv; never its creator or title; its other pictures are used whole in A and B).
- M and A best within two weeks; B and C evergreen.
- CORRECTED against the reference: Altman's solar permits are about $1.4 million, not $3.5 million, and no permit describes a bunker; Zuckerberg's land is about 1,400 acres, not 4,000. The 5,000 sq ft shelter is in planning papers. No proof that the world is ending: say so.
- M is in the animated cartoon look with emotion effects (user, 31 Dec 2026). A and B this page's usual look. C is the cinematic B-roll look; its clips are in clips_used.json.
- Music: creators' own songs, voice removed: M Dhme (the reference's own), A DhkY, B Dhid, C Dhh4w.
- Sources: build/SOURCES.md.
- Lined up 31 Dec (manager chat): M main Wed 6 Jan 8 PM; Trials B Fri 8 Jan 1 PM, C Sat 9 Jan 10 PM, A Mon 11 Jan 9 PM. Mutual fund M moved to Wed 13 Jan 8 PM. Traders Station's 5 business websites: B 7 Jan, C 8 Jan, M main 11 Jan 9 PM, A 13 Jan; its captions now say that the 45-day rule and ODR cases are for makers and service providers, not plain traders.

## r117 · GST bills, 3 reliefs (@arshad_76__, 31 Dec 2026)
Folder `reels/2026-12-31-arshad-gst-3-rahat` (M, A, B, C). From https://www.instagram.com/reel/Dhk82HZKWFy/ (financebyankita; never its creator or title; it shows only its creator, so all pictures are our own).
- NEWS: M and A best within a week, and only while the President's assent is pending; the start date is 1 April 2027, not 1 January as the reference says. B and C any time. Facts and links: build/SOURCES.md.
- M is in the animated cartoon look of our covers and B in the older look (user, 31 Dec 2026). C is the cinematic B-roll look; its clips are in clips_used.json.
- Music: creators' own songs, voice removed, a different one per version. Voice: AI Awaaz "New Voice" with emotion.

## r116 · Gold loan, 3 RBI rules (@arshad_76__, 31 Dec 2026)
Folder `reels/2026-12-31-arshad-gold-loan-rbi-niyam` (M, A, B, C). From https://www.instagram.com/reel/DhlDPVxsGDt/ (finfactswithmanoj; never its creator or title).
- Evergreen. The Bengaluru case is only alleged: never name the bank or the people. Facts and links: build/SOURCES.md.
- M is in the animated cartoon look of our covers and B in the older look (user, 31 Dec 2026). C is the cinematic B-roll look; its clips are in clips_used.json.
- Music: creators' own songs, voice removed, a different one per version. Voice: AI Awaaz "New Voice" with emotion.

## r115 · Jio Allianz insurance (@arshad_76__, 30 Dec 2026)
Folder `reels/2026-12-30-arshad-jio-allianz-insurance-claim` (M, A, B, C). From https://www.instagram.com/reel/Dhkl99BzY2e/ (factsbyadvait; never its creator or title).
- NEWS: M and A best within a week; recheck once a launch date or premium is out. B (No Claim Bonus) and C (4 things after an accident) any time. Facts and links: build/SOURCES.md.
- C is the cinematic B-roll look; its film clips are in clips_used.json.
- Music: creators' own songs, voice removed, a different one per version. Voice: the user's cloned voice at the default speed.
- Re-cut on 30 Dec 2026 for watch time (user): title and main number on frame 1, pauses cut, payoff last. Same file names, captions and covers.

## r114 · Digital arrest: ghar ka code word (@arshad_76__, 30 Dec 2026)
Folder `reels/2026-12-30-arshad-digital-arrest-code-word` (M, A, B, C). From https://www.instagram.com/reel/DhkOrMvyXlk/ (vivekonpoint; never its creator or title, never told as our own family's story).
- Evergreen; B best from 1 January 2027 (the RBI fraud compensation rule starts then). Facts and links: build/SOURCES.md.
- C is the cinematic B-roll look; its film clips are in clips_used.json.
- Music: creators' own songs, voice removed, a different one per version. Voice: the user's cloned voice at the default speed.
- Re-cut on 30 Dec 2026 for watch time (user): title and main number on frame 1, pauses cut, payoff last. Same file names, captions and covers.

## r113 · Pernod Ricard India IPO, profit ka sach (@arshad_76__, 30 Dec 2026)
Folder `reels/2026-12-30-arshad-pernod-ricard-ipo-profit-sach` (M, A, B, C). From https://www.instagram.com/reel/Dhj4lMkSwGF/ (legitfinancials; never its creator or title).
- NEWS: M and A best within a week; recheck once a price, date or public draft is out. B and C any time. Facts and links: build/SOURCES.md.
- C is the cinematic B-roll look; its film clips are in clips_used.json.
- Music: creators' own songs, voice removed, a different one per version. Voice: the user's cloned voice at the default speed.

## r112 · NITI Aayog contract naukri (@arshad_76__, 30 Dec 2026)
Folder `reels/2026-12-30-arshad-niti-aayog-contract-naukri` (M, A, B, C). From https://www.instagram.com/reel/DhjyoKKSogR/ (abhishekxfinance; never its creator or title).
- TIMELY: M and A before 5 January 2027; B and C any time. Facts and links: build/SOURCES.md.
- C is the cinematic B-roll look; its film clips are in clips_used.json.
- Music: creators' own songs, voice removed, a different one per version. Voice: the user's cloned voice at the default speed.

## r111 · UN, Cuba aur paise ka sabak (@arshad_76__, 30 Dec 2026)
Folder `reels/2026-12-30-arshad-un-cuba-veto-paise-ka-sabak` (M, A, B, C). From https://www.instagram.com/reel/DhjBrQ5y5j7/ (vivekonpoint; never its creator or title). The user asked for it (politics with a money link, neutral).
- NEWS: best in the next few days; recheck the facts before posting after 5 January 2027. Facts and links: build/SOURCES.md.
- C is the cinematic B-roll look (approved by the user). Its film clips are in clips_used.json.
- Music: M, A, B and C all the creator's own songs, voice removed (user, 30 Dec 2026: "creator ka").
- Voice: the user's cloned voice at the default speed.

## r110 · Casino wali galti chart par (@arshad_76__, 30 Dec 2026)
Folder `reels/2026-12-30-arshad-casino-gamblers-fallacy-lot-double` (M, A, B, C). From https://www.instagram.com/reel/DhiWROJv2kW/ (dollarswithprasad; its scenes used whole, never its creator or title).
- Monte Carlo casino, 18 August 1913: black 26 times in a row. B: 1+2+4+8+16 = ₹31,000, sixth stake ₹32,000. Chance of at least one run of 5 losses in 100 fair 50-50 trades = about 81% (computed), we say "kareeb 80%". Market is not a coin: said in C.
- Music: M Reference Casino, A Final Step, B Arpent, C Dreams of Vain (a "Reference" track is the creator's own music with the voice removed).
- Voice: the user's cloned voice at the default speed.
- Re-rendered 30 Dec 2026 (user OK): everything readable is inside the safe zone; same voice, music, length and file names. The vidIQ bookings of 4-11 January were made BEFORE this and still hold the old files.

## r109 · Homma aur candle ke neeche ka volume (@arshad_76__, 30 Dec 2026)
Folder `reels/2026-12-30-arshad-candlestick-homma-volume` (M, A, B, C). From https://www.instagram.com/reel/DhidB9RPYsC/ (dollarswithprasad; its scenes used whole, never its creator, name or handle).
- Munehisa Homma, born 1724, rice trader; Dojima rice exchange in Osaka is seen as the first futures market. That he used candles himself is doubted, so we say "kaha jaata hai" and "shayad". Falling volume on falling candles is a sign, not proof; stop loss is said in every version.
- Music: M Action Strike, A Mothership, B Inventing Flight, C Goodnightmare (a "Reference" track is the creator's own music with the voice removed).
- Voice: the user's cloned voice at the default speed.
- Re-rendered 30 Dec 2026 (user OK): everything readable is inside the safe zone; same voice, music, length and file names. The vidIQ bookings of 4-11 January were made BEFORE this and still hold the old files.

## r108 · Bhagwan bharose trading (@arshad_76__, 30 Dec 2026)
Folder `reels/2026-12-30-arshad-bhagwan-bharose-trading` (M, A, B, C). From https://www.instagram.com/reel/DhiM9NPugg1/ (praying trader and buy-sell drawing used whole; no creator, no podcast shots, no logos).
- SEBI: about 91% of individual F&O traders made a net loss in FY25 (net ₹1,05,603 crore); FY26 about 87.7%, ₹91,685 crore. We say "10 mein se kareeb 9". B: 6 x ₹500 = ₹3,000 against 4 x ₹1,000 = ₹4,000; with the loss held at ₹500 the same 10 trades give +₹1,000 before charges and tax. All sums are our own examples.
- Music: M Reference Bharose, A Screen Saver, B From Page to Practice, C Fresh Focus (a "Reference" track is the creator's own music with the voice removed).
- Voice: the user's cloned voice at the default speed.
- Re-rendered 30 Dec 2026 (user OK): everything readable is inside the safe zone; same voice, music, length and file names. The vidIQ bookings of 4-11 January were made BEFORE this and still hold the old files.

## r107 · Share kya hota hai (@arshad_76__, 29 Dec 2026)
Folder `reels/2026-12-29-arshad-share-kya-hota-hai` (M, A, B, C). From Dhh6R5BvCvC (dollarswithprasad); its scenes are used whole, never its creator, name or photo.
- Example sums: ₹10 lakh / 10,000 = ₹100; 100 shares = 1%. B: ₹10 × 100 crore = ₹1,000 crore, ₹10,000 × 1 lakh = ₹100 crore; PE 100 and 20. C: NSDL and CDSL, statement by email, nominee.
- Music: M uses the reference reel's own music, voice removed; A Beat One, B Adding the Sun, C Meditating Beat (library).
- Voice: the user's cloned voice at the default speed.
- Re-rendered 30 Dec 2026 before the first push: everything readable is inside the safe zone. These are the final files.

## r106 · Fibonacci part 2, gold (@arshad_76__, 29 Dec 2026)
Folder `reels/2026-12-29-arshad-fibonacci-part-2-gold` (M, A, B, C). From DhhkJM2v464 (dollarswithprasad); its scenes are used whole, never its creator, name or photo. Its Bitcoin panel and its sell levels are left out.
- Gold: top about $5,595 on 29 Jan 2026, low about $4,400 on 2 Feb, above $5,300 on 2 March, about $4,100 in the week of 23 March. We say a past example, not a rule.
- Music: M uses the music of an older reel of the same creator, voice removed, because this reel's own is too thin; A Funky Energy Loop, B Driving Concern, C City Sunshine (library).
- Voice: the user's cloned voice at the default speed.
- Re-rendered 30 Dec 2026 before the first push: everything readable is inside the safe zone. These are the final files.

## r105 · Ek strategy, 50 trade (@arshad_76__, 29 Dec 2026)
Folder `reels/2026-12-29-arshad-ek-strategy-50-trade` (M, A, B, C). From DhiA2udhU1A (dollarswithprasad). The reference is a podcast with faces in almost every shot, so only its dark trading-desk shot is used; the rest is our own 3D objects and cards.
- M: three trades prove nothing (three tails in a row happens 1 time in 8). B: 4 right × ₹1,000 − 6 wrong × ₹500 = +₹1,000; 7 right × ₹300 − 3 wrong × ₹1,000 = −₹900.
- Music: M uses the reference reel's own music, voice removed; A Finally See The Light, B Downtown Boogie, C Slice of Life (library).
- Voice: the user's cloned voice at the default speed.
- Re-rendered 30 Dec 2026 before the first push: everything readable is inside the safe zone. These are the final files.

## r104 · LTCG aur STT collection (@arshad_76__, 29 Dec 2026)
Folder `reels/2026-12-29-arshad-ltcg-stt-collection` (M, A, B, C). From Dhh4g6PKIdP (via univest.in). Its bar charts, note and Parliament scenes are used whole; its presenter is left out.
- Facts (Lok Sabha reply, 28 Dec 2026): LTCG ₹1,81,020 cr in 2025-26, ₹1,75,896 cr the year before, ₹21,624 cr in 2017-18; STCG ₹23,541 cr, down from ₹34,519 cr; STT ₹55,207 cr. No decision on a cut. The reel's STT figure for this year so far could not be checked, so it is left out. Reports do not say whether the LTCG total is equity only, so we say long term profit.
- B and C use the 2026-27 rules for listed shares: 20% within 12 months, 12.5% above ₹1.25 lakh after that; losses go forward 8 years if the return is on time.
- Music: M uses the reference reel's own music, voice removed; A The Drama, B Guerilla Tactics, C Beginning of Conflict (library).
- Voice: the user's cloned voice at the default speed.
- Re-rendered 30 Dec 2026 before the first push: everything readable is inside the safe zone. These are the final files.

## r103 · Order book ka asli matlab (@arshad_76__, 29 Dec 2026)
Folder `reels/2026-12-29-arshad-order-book-cable` (M, A, B, C). From DhhVCFOujfu (finanshu69, top 6 cable companies). M keeps its order-book hook, lifted to level 5; its ranking of six shares was left out, because that would read as picks.
- Facts, all at or for 31 March 2026 (from news reports, not the filings): Polycab orders about ₹11,300 cr, sales ₹28,884 cr; Diamond Power orders about ₹3,498 cr, sales ₹1,910 cr; STL orders ₹7,309 cr, profit about ₹56 cr; KEI sales +21%, Polycab +29%. Transmission plan ₹9.15 lakh crore by 2032. Order books changed later (STL ₹18,618 cr in June 2026).
- Music: CC0 library, one track each (M Arpent, A Groovin, B Spec Ops, C Limit 70), about 9 dB under the voice; this creator's reels have next to no music.
- Voice: the user's cloned voice at the default speed. Next Arshad reel: r104.

## r102 · Cuba aur cobalt (@arshad_76__, 29 Dec 2026)
Folder `reels/2026-12-29-arshad-cuba-cobalt` (M, A, B, C). From DhgJWBkz3wM; geopolitics with a money link is now made for this page (user, 29 Dec 2026). M opens with its idea, lifted to level 5.
- TIMELY: news of 28 Dec 2026, post early or check the news again.
- Cuba 5 lakh ton, US 70 hazaar ton, Cuba 4% of the world, China refines 80%+, Congo mines 70%+, Moa mine shut since June. Cobalt as the reason for the strike is only a claim, no official proof.
- Third voice version, 29 Dec: the user's cloned voice at the default speed, a more spoken script, and in all four versions the music the user picked, from reel Dg7yO5szzQ9 (Christopher Lennertz, I Can Do Anything / Finale, voice removed). User, 29 Dec: "now this is perfect". A commercial track inside the video: Instagram may mute it or limit reach. The earlier files were replaced. Not posted or scheduled by the maker. Next Arshad reel: r103.

## r101 · EMA kya hai (@arshad_76__, 29 Dec 2026)
Folder `reels/2026-12-29-arshad-ema-kya-hai` (M, A, B, C). From Dhf5DfRPTsT; M opens with its hook, lifted to level 5. The reference's own scenes are used whole and full screen, never its creator, name, photo or handle.
- M and A: EMA is a line of the average price, new candles count about double, magnet idea, above mostly up, below mostly down, no buy or sell call. B: 20 candles at 100 then 110, after 5 candles MA 102.5 and EMA 103.9 (weights 5% and 9.5%). C: 3 mistakes (touch and buy, sideways market, taking it for the future).
- Medium pace. Voice: the user's cloned voice. One track per version. Not posted or scheduled by the maker. Next Arshad reel: r102.

## r100 · Risk to reward tool (@arshad_76__, 29 Dec 2026)
Folder `reels/2026-12-29-arshad-risk-reward-tool` (M, A, B, C). From DhfuJ8xhmAd; M opens with its hook, lifted to level 5. The reference's own scenes are used whole and full screen, never its creator, name, photo or handle.
- M and A: TradingView's free long and short position tool; example gold 3,600, stop loss 3,590, target 3,620, so 1:2. B: ten trades, 6 wrong and 4 right, still +₹200, and the reverse. C: 3 mistakes (the tool is only a drawing, not a stop loss order).
- MEDIUM PACE (user, 29 Dec 2026). Voice: the user's cloned voice. One track per version. Not posted or scheduled by the maker. Next Arshad reel: r101.

## r99 · Fibonacci kya hai (@arshad_76__, 28 Dec 2026)
Folder `reels/2026-12-28-arshad-fibonacci-kya-hai` (M, A, B, C). From dollarswithprasad DhfdAe3BMML; M opens with the same hook. The reference's own scenes are used whole and full screen, never its creator, name or handle.
- M and A: the series, 0.618, retracement, gold 3,500 to 3,700 and the 0.786 level near 3,543. B: 3 mistakes. C: ₹100 to ₹200: 162, 150, 138 with a calculator.
- It asks for "part 2" in the comments: make a part 2 only if the user says so.
- Voice: the user's cloned voice, even speed. One track per version. Not posted or scheduled by the maker. Next Arshad reel: r100.

## r98 · Mutual fund rapid fire: 6 sawaal (@arshad_76__, 28 Dec 2026)
Folder `reels/2026-12-28-arshad-mutual-fund-rapid-fire` (M, A, B, C). From univest.in DhfeTD4JfUk; M opens with the same hook. The reference is only a person talking at a desk, so there were no pictures or clips to take: all visuals are our own cards, charts and 3D objects in the page's style.
- Sums (12% a year is only an example, money added monthly): ₹500 a month = ₹1.16 lakh in 10 years, ₹5 lakh in 20, ₹17.65 lakh in 30, 1 crore in about 44 years. 1 crore needs about ₹10,000 a month for 20 years or ₹2,833 for 30.
- No fund, app or company is named.
- Voice: the user's cloned voice, even speed. One track per version. Not posted or scheduled by the maker. Next Arshad reel: r99.

## r97 · Nakli website, cybersquatting aur 1930 (@arshad_76__, 28 Dec 2026)
Folder `reels/2026-12-28-arshad-nakli-website-cybersquatting` (M, A, B, C). From a watched creator (DhfaKzoSphk); M opens with the same hook. The reference's own scenes are used whole and full screen, never its creator, name or handle.
- Facts: the IT Ministry (MeitY) put out a consultation paper on online safety on 24 December 2026, views till 31 January 2027 on MyGov; it is NOT a law. Helpline 1930, cybercrime.gov.in.
- M and A: best before 31 January 2027.
- Voice: the user's cloned voice, even speed. One track per version. Not posted or scheduled by the maker. Next Arshad reel: r98.

## r96 · Support aur resistance kya hota hai (@arshad_76__, 28 Dec 2026)
Folder `reels/2026-12-28-arshad-support-resistance-kya-hai` (M, A, B, C). From dollarswithprasad Dhe98tlPh6P; M opens with the same hook. The reference's own scenes are used whole and full screen, never its creator, name or handle.
- M and A: what support and resistance are, zone and not one number, a level can break. B: role reversal and fake breakout. C: draw zones in 4 steps.
- Voice: the user's cloned voice, even speed. One track per version. Not posted or scheduled by the maker. Next Arshad reel: r97.

## r95 · 50 pips ka kitna paisa? Lot size (@arshad_76__, 28 Dec 2026)
Folder `reels/2026-12-28-arshad-lot-size-50-pips` (M, A, B, C). From dollarswithprasad DhfSsD2Bfxj; M opens with the same hook. The reference's own scenes are used whole and full screen, never its creator, name or handle.
- M and A: gold 3,600 to 3,605 = $5 = 50 pips: 0.01 lot $5, 0.1 lot $50, 1 lot $500, and the loss is the same size. It tells people to look at the RBI Alert List before any forex app.
- B: MCX gold 1 kg, mini 100 g, ten 10 g: a ₹100 move = ₹10,000, ₹1,000, ₹100. C: risk divided by the loss on 1 lot.
- Voice: the user's cloned voice, even speed. One track per version. Not posted or scheduled by the maker. Next Arshad reel: r96.

## r94 · Trading journal: 50% se 71% win rate (@arshad_76__, 28 Dec 2026)
Folder `reels/2026-12-28-arshad-trading-journal-win-rate` (M, A, B, C). From dollarswithprasad DhfX2ppBafv; M opens with the same hook. The reference's own scenes are used whole and full screen, never its creator, name or handle.
- 29 Dec 2026, user's ask: the man with the mic is gone from M, A, B and C (wide crowd shot instead). New files under the same names; sound, captions, length and covers are the same.
- M and A: 20 trades, 10 and 10 = 50%, ₹0; without 6 trades that had no setup it is 10 of 14 = 71%, ₹6,000 (an example, charges apart). B: 5 things to write. C: a 4 week plan.
- No promise: "80% ki guarantee koi nahi de sakta".
- Voice: the user's cloned voice, even speed. One track per version. Not posted or scheduled by the maker. Next Arshad reel: r95.

## r93 · Top 50 share list aur uska sach (@arshad_76__, 28 Dec 2026)
Folder `reels/2026-12-28-arshad-top-50-share-list-sach` (M, A, B, C). From finanshu69 DhetLi8uouF; M opens like it. NEW from this reel (user, 28 Dec 2026: "try to capture the 100% reference image", "with very high quality"): the reference's picture is used whole and full screen, its scene is softly continued above and below (cut.py), nothing is boxed, cropped or cut out; its small % line is replaced by our checked number on the card.
- B is one star share 45% below its high (FOMO), C is survivorship bias and 3 questions. A = M's body.
- Numbers: NSE closing prices of 24 December 2026. No stock is recommended.
- Voice: the user's cloned voice. One track per version.
- Best in the next 2 to 3 weeks. Not posted or scheduled by the maker. Next Arshad reel: r94.
- Look fix, for every next Arshad reel: film grain is full size and light (lib index.html, was 4x enlarged and blotchy), and the shade behind the titles starts from nothing at the top (it left a straight line under the handle).

## r92 · Emotions, fear aur greed (@arshad_76__, 28 Dec 2026)
Folder `reels/2026-12-28-arshad-emotions-fear-greed` (M, A, B, C). From dollarswithprasad DhdZP6Kva7D; M uses the same hook. Whole video on the reference's own glossy animation clips (cut.py paints out its captions and titles; frames are not pushed), our headings and captions on top. No creator face or name.
- FIRST Arshad reel in the user's cloned voice (AI Awaaz My Voice, v2, speed 1), because the Speko balance no longer covers a reel. One voice in all four versions.
- B is the SEBI August 2026 F&O study, C is position size maths on an example.
- Music: M Inventing Flight, A Desert Fox Underscore, B Abstract Anxiety, C Goodnightmare.
- Evergreen. Not posted or scheduled by the maker. Next Arshad reel: r93.
- **REPLACED on 28 Dec 2026 (about 3 PM): same names, same scripts, new files.** The voice went very slow on some lines (user, 28 Dec 2026), so all four were made again with an even speaking speed and a finer, lighter film grain. The copies booked at 11:20 AM are the OLD ones: the manager must swap them for the files in this folder.
- SCHEDULED 28 Dec 11:20 AM check: M main Mon 4 Jan 8 PM; Trials B Sun 3 Jan 9:30 AM, C Tue 5 Jan 9 PM, A Thu 7 Jan 1 PM.

## r91 · 3-2-1 rule, overtrading rokne wala (@arshad_76__, 28 Dec 2026)
Folder `reels/2026-12-28-arshad-321-overtrading-rule` (M, A, B, C). From dollarswithprasad DhdN0lfPYlV; M uses the same hook. Whole video on the reference's own cartoon clips (cut.py paints out its caption band; frames are not pushed), our headings and captions on top. No creator face or name.
- The reference had no sound track, so M uses a library track too.
- B is brokerage maths on a Rs 20 per order example, C is 4 signs and 3 limits.
- Music: M Screen Saver, A Dreams of Vain, B From Page to Practice, C Evil Incoming.
- render.cjs: the zoomed-out A to C copy now has a soft edge, so no frame line shows on light pictures; `export const top` in scenes.js sets the top shade.
- Evergreen. Not posted or scheduled by the maker. Next Arshad reel: r92.

## r90 · Chhote traders ki community, photo and video story (@arshad_76__, 27 Dec 2026)
Folder `reels/2026-12-27-arshad-community-photo-story` (M, A, B, C). The user sent this page's own live reel DhdUBWmNhpk (r82 M) and asked for it again in the mixed stock photo and stock video style.
- **M goes on Trial too for this reel, not on the main feed** (user, 27 Dec 2026: "M version will also go on trail for this video"). A, B, C are Trials as usual.
- Same full scripts as r82, new voice recording, all new pictures. r82 itself is not touched.
- First reel with stock VIDEO: clips from videos.pexels.com cut to 1080x1920, 30 fps frames in web/wf (clips.py makes them, web/clips.json has the start frames, `vid()` in scenes.js plays them). Sources in build/SOURCES.md.
- Do not post close to r82's versions of the same letter. JOIN comments need a reply with the link.
- Music: M Adding the Sun, A Mothership, B Final Step, C Meditating Beat.
- Not posted or scheduled by the maker. Next Arshad reel: r91.

## r89 · Demat account kya hai (@arshad_76__, 27 Dec 2026)
Folder `reels/2026-12-27-arshad-demat-account-kya-hai` (M, A, B, C). Idea Dhcg9IsPkn_ (dollarswithprasad); the video is made from the reference's own whiteboard drawing clips, timed to our voice; no stock photos. Facts in build/SOURCES.md.
- **User, 27 Dec 2026, on the first stock-photo version: use the photos and video that are in the reference, only without the creator; do not change the whole look.** So: use every usable clip of the reference first, stock photos only for what is missing. Engine: `wb` mode and `fr(n)` (reference frames in web/wf) in story/index.html.
- Evergreen. BSDA numbers (zero yearly charge up to Rs 4 lakh, one demat account only) are SEBI's of June 2024: recheck if posted after mid 2027.
- Music: M Driving Concern, A City Sunshine, B Action Strike, C Beat One.
- Not posted or scheduled by the maker. Next Arshad reel: r90.

## r88 · Nifty ka pehla laal saal (@arshad_76__, 27 Dec 2026)
Folder `reels/2026-12-27-arshad-nifty-pehla-laal-saal` (M, A, B, C). Idea Dhc0j6ZRF_d (factsbyadvait); its compass, exchange photo, friend drawings and year chart are used, creator never shown. Facts in build/SOURCES.md.
- Numbers are up to 24 December 2026 (-3.25% on the 2025 close). M and A best before 31 December; after that check the final number.
- Left out: "7 weeks in a row" (not confirmed).
- Music: M Guerilla Tactics, A Beginning of Conflict, B Arpent, C Funky Energy Loop.
- Not posted or scheduled by the maker.
- M, A and B rebuilt the same evening on the reference's own pictures (Nifty card, green and red arrow art, crash art, West Asia map, compass, friend drawings).

## r87 · Silver FOMO (@arshad_76__, 27 Dec 2026)
Folder `reels/2026-12-27-arshad-silver-fomo` (M, A, B, C). Idea DhcxW8shWLH (pratikchn), creator never shown. Facts and photo sources in build/SOURCES.md.
- **ONE VIDEO ONLY (user, 27 Dec 2026, latest word): the mixed stock photo and stock video style was only for the community reel (Arshad r90, Traders Station 96). Do not use it in any other video on either page until the user says so. Everything else goes on as before: each page's own usual style, and the reference reel's own images and clips (never the creator).** 
- Full proper script, never shortened (still valid). Older rule, now stopped by the line above: photo story with stock photos as the standard style. Engine: `pipeline/arshad-trials/story/` (index.html, tl2.py, sfx, prev.sh, ren.sh, mix.sh, fin.sh, file.py; fonts and photos are not in the repo). **The reference reel's own photos and video lead the look, only the creator left out (user, 27 Dec, later); other stock photos only fill gaps.** Each topic gets its own colours. Traders Station keeps its own style.
- Prices are of 24 December 2026: recheck before posting late.
- Music: M After the End, A The Drama, B Inventing Flight, C Goodnightmare.
- Not posted or scheduled by the maker.
- M and A rebuilt the same evening on the reference's own pictures (silver bar, coin background, charts, FOMO meter), no stock people; B and C are own scripts with stock photos.

## r86 · YES Bank: open ya deal? (@arshad_76__, 27 Dec 2026)
Folder `reels/2026-12-27-arshad-yes-bank-open-ya-deal` (M, A, B, C). Idea DhaPFh0gjeS (factsbyadvait); its title scene, price chart, "OPEN is not DEAL" cards, shareholding ring, vault door and hourglass are used, creator never shown. Left out: the CEO's photo, the mock newspaper card, the unconfirmed 51% and the price prediction. M/A: what happened on 24 December. B: 3 checks before buying on a headline. C: why 24.99%, open offer explained.
- M and A are news: check for newer YES Bank / SMBC news before posting.
- build.py now times section titles from the listened words (lt), not the aligner; keep this in the next reels.
- New 3D objects in c3d.py: ybdeal, ybopen, yb3, yb2499, ybsrc, ybnse, ybmauka.
- Music: M Spec Ops, A Screen Saver, B From Page to Practice, C Fresh Focus.
- Not posted or scheduled by the maker. Next Arshad reel: r87.

## r85 · SEBI, algo software, ₹47.59 crore (@arshad_76__, 27 Dec 2026)
Folder `reels/2026-12-27-arshad-sebi-algo-47-crore` (M, A, B, C). Idea DhX1gprIGX0 (financebyankita); its SEBI picture and headline card are used, cropped, creator never shown. M/A: the interim order of 23 December. B: 4 checks before buying algo software. C: how it worked, according to SEBI.
- Allegations only, final decision pending: every version stays with "SEBI ke mutabik" or says so; nobody is named. Check for a newer SEBI update before posting.
- New 3D objects in c3d.py: sbbot, sbgav, sbreg, sb18.
- Music: M Adding the Sun, A Desert Fox Underscore, B Meditating Beat, C Abstract Anxiety.
- Not posted or scheduled by the maker. Next Arshad reel: r86.

## r84 · UPI fail, ₹100 roz (@arshad_76__, 27 Dec 2026)
Folder `reels/2026-12-27-arshad-upi-fail-100-roz` (M, A, B, C). Idea DhXo0e_o9jA (financebyankita); only its "Payment Failed" picture is used, cropped, creator never shown. M/A: the RBI rule (person T+1, shop, online and ATM T+5, then ₹100 a day, in force from 24 December 2026). B: day-by-day count for ₹2,000 sent on Monday. C: when the ₹100 does not apply (wrong UPI ID, fraud, money back on time).
- New 3D objects in c3d.py: upfail, up100, upatm, updost, upwrong, uprbi, uputr.
- Music: M Driving Concern, A Evil Incoming, B City Sunshine, C Beat One.
- Not posted or scheduled by the maker. Next Arshad reel: r85.
- 27 Dec 2026: M and A remade as a photo story and replaced here. The page owner liked this style at first (later on 27 Dec 2026 they stopped it for new videos, see the ONE VIDEO ONLY line): full script (never shortened), real stock photos of people (Pexels, never the creator, faces not changed), people cut out in front of big titles, a cut about every 1 to 1.5 s, large word-by-word captions, own phone screens, colour and photos different per topic. Build files: `build/photo-story/`. Not for Traders Station unless the owner says so.

## r83 · Stop loss kahan lagayein (@arshad_76__, 27 Dec 2026)
Folder `reels/2026-12-27-arshad-stop-loss-bheed` (M, A, B, C). Idea DhaheJLA04s (univest.in); only its moving example chart is used, cropped, no host, name or page name. M/A: why the stop loss just under the last low gets hit, and the volume block. B: volume as a mandi crowd, with target. C: quantity from the stop loss distance (1 lakh account, 1% risk example).
- Education only: every version says it does not always work and asks for paper trading first.
- New 3D objects in c3d.py: slhit, mandi, qty.
- Music: M Inventing Flight, A Dreams of Vain, B Goodnightmare, C Arpent.
- Not posted or scheduled by the maker. Next Arshad reel: r84.

## r82 · Chhote traders ki community (@arshad_76__, 26 Dec 2026)
Folder `reels/2026-12-26-arshad-traders-community` (M, A, B, C). Idea DhU5hX0C6fz, sent by the user for both pages; Traders Station's own version is reel 88 (different scripts, covers and style). Only the reference's small icons are used, cut out; its orange mascot is never shown. M/A: a group for trading journal and feedback. B: alone trader or group trader. C: 5 things a good community must not have.
- Every version says "comment JOIN, joining link bhej dunga": someone must reply with the link. No automatic reply is set up.
- No tips, no live setups, no profit claim. Not the same as r24, r46, r47.
- New 3D objects in c3d.py: crew, joinb, lonely, hush, journal, duo, notips, gflag. Clips of cut-out icons: build/comp.py.
- Music: M Nostalgic Piano, A Motions, B Final Step, C Fresh Focus.
- Not posted or scheduled by the maker. r83 is done.

## r81 · Six websites for forgotten money (26 Dec 2026)
Folder `reels/2026-12-26-arshad-six-websites` (M, A, B, C). Idea DhX2spBoCPd, only its info cards used. M/A: UDGAM, Bima Bharosa, MITRA, IEPF, EPFO, Sanchar Saathi. B: hidden UPI autopay. C: a parent's old bank account. New objects in c3d.py: laptop6, magn, autopay, passbook, sim.

## r80 · American company mein job, GCC (@arshad_76__, 26 Dec 2026)
- Reference: vivekonpoint DhaCLY2SFk0. M uses the creator's hook, then says the golden period is only a guess. Kept off politics. Folder reels/2026-12-26-arshad-us-company-job/. Facts, maths and links: build/SOURCES.md.
- M (67 s) and A (63 s, M's body with a new hook), B (65 s, what a GCC is), C (53 s, how many months can you live without salary). M, B and C are different videos.
- M and A are news: best before 7 Feb 2027; first check there is still no ban or new tax. B and C are evergreen.
- Music: M Guerilla Tactics, A Beginning of Conflict, B Beat One, C Adding the Sun.
- New 3D objects in c3d.py: brief, salphone, tower, cal6.
- LESSON: a growth number needs its start year checked too. One source said $61.4 billion for FY 2021, which did not fit the known 2024 figure, so B compares 2024 with 2026.
- LESSON: look at the first and last frames of every borrowed clip (lib/ends.py). Two frames showed the creator's face.
- Not posted or scheduled by the maker. r81 is done.

## r79 · Bankon par cyber attack, 4 kaam (@arshad_76__, 26 Dec 2026)
- References: finfactswithmanoj DhXoy0eIBSo and DhZ-xxXBssZ. M uses the creator's hook. Folder reels/2026-12-26-arshad-bank-cyber-attack/. Facts and links: build/SOURCES.md.
- M (66 s) and A (62 s, M's body with a new hook), B (64 s, small OTP frauds and scam calls), C (60 s, RBI rules from 1 Jan 2027 in 3 cases). M, B and C are different videos.
- TIMELY: post M and A soon, and first check if Bank of India's online transfers are back. C: stop at the end of 2027 (one-year pilot).
- First reel with emotion tags in the script ([serious], [shocked], [whispers]...), as the user asked.
- Music: M Spec Ops, A Driving Concern, B The Drama, C City Sunshine.
- New 3D objects in c3d.py: banksafe, cardlock, otplock, scamcall, cal5.
- LESSON: check every bank or company name printed on a borrowed card. This one listed a bank whose case is disputed, so the logo strip was cropped off.
- Not posted or scheduled by the maker. r80 is done.

## r78 · SWP: ₹10 lakh se ₹40 lakh? (@arshad_76__, 26 Dec 2026)
- Reference: legitfinancials DhXI6H9yRAq. M uses the creator's hook as a question, then shows the real maths. No fund is named. Folder reels/2026-12-26-arshad-swp-ka-sach/. Maths, tax rules and sources: build/SOURCES.md.
- M (69 s) and A (66 s, M's body with a new hook), B (67 s, two friends, sequence risk), C (62 s, tax on SWP). M, B and C are new videos.
- Evergreen, but C has FY 2026-27 tax rules: stop C after 31 Mar 2027.
- Music: M Goodnightmare, A Arpent, B Abstract Anxiety, C Funky Energy Loop.
- New 3D objects in c3d.py: swpjar, swpphone, swptwo, swptax, swpup, swpdown.
- Not posted or scheduled by the maker. r79 is done.

## r77 · 9 January Lok Adalat, challan (@arshad_76__, 26 Dec 2026)
- Reference: legitfinancials DhUY6Jfs_xg. M uses the creator's hook as a question, then corrects it (only Delhi, only some challans). Folder reels/2026-12-26-arshad-lok-adalat-challan/. Facts: build/SOURCES.md.
- First reel with 4 versions only: M (64 s) and A (60 s, M's body with a new hook), B (64 s, 5 myths), C (51 s, 3 phone checks before paying).
- TIMELY: best before 4 Jan 2027, stop after 8 Jan. Re-check the slip date on the Delhi Traffic Police site first.
- Music: M From Page to Practice, A Fresh Focus, B Desert Fox Underscore, C Inventing Flight.
- New 3D objects in c3d.py: gavel, challan, car, scales, e-challan phone.
- Not posted or scheduled by the maker. r78 is done.

## r76 · 2027 mein kya badlega (@arshad_76__, 26 Dec 2026)
- Reference: finfactswithmanoj DhZbV5Kpcwj. M uses the creator's hook. Folder reels/2026-12-26-arshad-2027-predictions/ (video, covers, captions, build). Facts, sources and what we left out: build/SOURCES.md.
- THREE different scripts: M (90 s, 6 changes), B (64 s, jobs for freshers) and C (64 s, petrol price). A, D, E, F = M's body after a new hook.
- Timely: best before 10 Jan 2027. Re-check the petrol price line in C before posting.
- Music: M Beat One, A Adding the Sun, B Final Step, C Dreams of Vain, D Meditating Beat, E Screen Saver, F Evil Incoming. Sound effects in every version. -14 LUFS, 1080x1920, 30 fps, no black frames.
- New 3D cover objects in c3d.py: robot, calendar, graduation cap, petrol pump, mugs. build/still3d.py turns a cover object into a clip.
- LESSON: Whisper set to English on a Hindi reel gives wrong words; use "hi" for these creators.
- Not posted or scheduled by the maker. Next Arshad reel: r77. From r77: M, A, B, C only.

## r75 · LIC kamaata kaise hai (@arshad_76__, 26 Dec 2026)
- Reference: factsbyadvait DhXo0iMxRrh. M uses the creator's hook. Folder reels/2026-12-26-arshad-lic-kamaai/ (video, covers, captions, build). Facts and sources in build/SOURCES.md.
- THREE different scripts: M (79 s), B (61 s) and C (54 s). A, D, E, F = M's body after a new hook. Space A, D, E, F apart from M; B and C count as new videos.
- Different music in every version (see build). -14 LUFS, 1080x1920, 30 fps. Evergreen.
- Not posted or scheduled by the maker.

## r74 · Kai desh bol rahe hain, cash ghar par rakho (@arshad_76__, 26 Dec 2026)
- Reference DhYCICrxHZy (finfactswithmanoj). Folder reels/2026-12-26-arshad-cash-ghar-par: M + A-F, covers, captions, _kw copies. Timely news. Facts and what we changed: build/SOURCES.md.
- User, 26 Dec: creators for this page's reels are (stocklifters removed by the user, 26 Dec) factsbyadvait, finanshu69, unfiltered_pranavv, vivekonpoint, dhruvbatra.ai, dollarswithprasad, finfactswithmanoj, univest.in, abhishekxfinance, legitfinancials, financebyankita, pratikchn (added 26 Dec). M uses the creator's same hook; MAIN RULE (user, 26 Dec: "Remember to Use the Refrence Images and Video In Our Videos"): use the reference reel's own images and clips in our videos, never the creator's face, handle or promo; no crypto; background music method, no repeated sound.
- User, 26 Dec, both pages: high quality 3D covers (pipeline/video-tools/covers3d) and sound effects from the house library in every reel. The two pages keep different editing styles.
- Arshad renderer, sound effects and how-to: pipeline/arshad-trials/kit/README.md.
- LESSON: Whisper can place the first word after a pause too early; build.py snaps it to the end of the pause. Map clips use `warp` so each country shows when it is spoken.

## Social media manager check · 26 Dec 2026, 2:20 PM IST
- Traders Station (schedule.json): sona-1-lakh M Tue 29 Dec 7 PM, hallmark M Thu 31 Dec 7 PM, trading-seekho M Fri 1 Jan 9 AM. Moved later: chhote-traders-group M Mon 4 Jan 9 AM, superstar-investors M Mon 4 Jan 7 PM, ghar-lene M Tue 5 Jan 9 AM, and five repeat Trials.
- Arshad (vidIQ): five new topics booked, times in queue.json `ready_for_manager`.
- Re-check before posting: gold near Rs 1.26 lakh / 10 g (sona, hallmark C and F); Delhi slip date 4 Jan 10 AM.

- Status Sat 26 Dec 8:20 PM IST (@arshad_76__, since Fri 8:15 PM): 16 posts LIVE, 0 failures. Page: Dal Lake M, holidays M, e-challan M, smallcaps M, gold M. Trials: UPI MDR A, Dal Lake A, COVID perijove A, EU deal D/E/F, Top 5 swing D, COVID is back A, trader community F, Gann B, LIC A. Other slots of the day were moved by the manager. Links in queue.json. MSEDCL M due 9 PM.

**Arshad r82 (traders community): Trial only**, user 26 Dec 2026: "R82 all reels will go On Trail Only". M is a Trial too, never main feed, Story or YouTube. Times in queue.json `_moves_2026_12_26_e`.

- Status Sun 27 Dec 2:15 PM IST (@arshad_76__, since Sat 8:20 PM): 11 posts LIVE, 0 failures. Page: MSEDCL M (Sat 9 PM), Transline IPO M v2 (Sun 1 PM). Links in queue.json. Old check lists (r54-C, r58 B-F) no longer match: the manager re-planned those slots.
- Status Sun 27 Dec 8:15 PM IST (@arshad_76__, since 2:15 PM): 7 posts LIVE, 0 failures. Page: bank cyber attack (8 PM). MCX evening Trial due 9 PM. Links in queue.json.

## Social media manager check, 28 Dec 2026, 8:20 AM IST
- Traders Station: Jio Payments Bank M main today 3 PM (C 30 Dec, B 1 Jan, A 4 Jan); five-banks Trials moved later to stay apart; index fund M moved to Mon 4 Jan 7 PM. Community photo story (reel 96) all Trials 5, 7, 13, 15 Jan.
- Arshad: 3-2-1 overtrading B 2 Jan, C 3 Jan, M main Mon 4 Jan 10 AM, A 6 Jan. Community photo story (r90) all Trials 2, 10, 12, 14 Jan. The two pages' community photo reels are never on the same day: the evening fill must not pull them forward.
- Carousels: Arshad demat today 5:30 PM; Traders Station bank-app-down Sat 2 Jan 12 PM (goes out of date: re-check first).
- Status Mon 28 Dec 2:15 PM IST (@arshad_76__, since Sun 8:15 PM): 14 posts LIVE, 0 failures. Page: COVID is back M (10 AM), SME IPO rules M (2 PM). r82 community M went as a Trial. US job/GCC Trial due 3 PM. Links in queue.json.
- 28 Dec 2:20 PM check (Traders Station), all times IST. Reel 98 Oswal Cables: M main Mon 28 Dec 7 PM; Trials A Wed 30 Dec 10 AM (before the IPO closes), B Thu 31 Dec 11 AM, C Sun 3 Jan 10:30 AM. Reel 99 IPO report card: M main Tue 29 Dec 7 PM; Trials C Wed 30 Dec 8 PM, A Thu 31 Dec 10 PM (both say "is saal", so before New Year), B Sat 2 Jan 10:30 AM. Moved to make room: Sagar vs Supreet M to Tue 5 Jan 9 AM, Sona 1 lakh M to Wed 30 Dec 9 AM (check the gold rate on Tue 29 Dec evening), Flight cancel M to Wed 6 Jan 9 AM; Trials Sona C, Restaurant D to 5 Jan, Ayushman C, Sagar E to 6 Jan.
- 28 Dec 5:20 PM check (Arshad), all times IST. r93 Top 50 share list: M main Tue 5 Jan 10 AM; Trials B Wed 6 Jan 12 PM, C Thu 7 Jan 3 PM, A Sat 9 Jan 11 AM. Its returns run from 29 Dec 2025 (not 24 Dec 2025) to 24 Dec 2026, so the posted captions name both dates. r92 fear and greed: all 4 scheduled posts now hold the new-voice videos, same times.
- Status Mon 28 Dec 8:15 PM IST (@arshad_76__, since 2:15 PM): 7 posts LIVE, 0 failures. Page: YES Bank M (8 PM). Due later tonight: e-challan B 9 PM, MSEDCL B 10 PM. Links in queue.json.
- 28 Dec 8:20 PM check (both pages), all times IST. Traders Station reel 100 Asset allocation: B Trial Tue 29 Dec 8:30 PM (says "saal ke aakhir", so before New Year), M main Mon 4 Jan 9 AM, Trials C Tue 5 Jan 5 PM, A Thu 7 Jan 11 AM. Arshad r94 Trading journal: B Trial Mon 4 Jan 1 PM, M main Tue 5 Jan 2 PM, Trials C Wed 6 Jan 4 PM, A Fri 8 Jan 12 PM. M and A of r94 show a man in the reference seminar holding a mic (likely a guest) for several seconds; the user was told. Next 3 days are full on both pages, no evening fill needed.
- 29 Dec 8:20 AM check (both pages), all times IST. Traders Station reel 102 Conceptia IPO: M main Tue 29 Dec 3 PM, Trials A Wed 30 Dec 4 PM (IPO closes that day), B Fri 1 Jan 10 PM, C Tue 5 Jan 8 PM. Reel 103 PM Surya Ghar: M main Thu 31 Dec 3 PM, Trials C Fri 1 Jan 6 PM, B Sat 2 Jan 10 PM, A Mon 4 Jan 10:30 AM (before the portal opens at 4 PM). Moved: fraud-paisa-wapas M to 30 Dec 3 PM, hallmark M to 5 Jan 3 PM, sarkari-app-store M to 5 Jan 7 PM; 4 older Trials to 6-7 Jan.
- Same check, Arshad: Cuba cobalt M main Tue 29 Dec 2 PM (B 30 Dec, C 31 Dec, A 2 Jan); Nifty laal saal M to 29 Dec 8 PM, RBA gold M to 5 Jan 8 PM. r95-r101: mains 6-8 Jan, Trials 4-10 Jan (times in queue.json). r94 M, A, C re-rendered videos swapped in. Carousels: Arshad bank data 4 locks 29 Dec 5:30 PM; Traders Station China AI hackers Sun 3 Jan 12 PM.
- 29 Dec, user: "Replace his shots" (Arshad r94 trading journal, man with the mic). Asked the reel-making chat for new M, A, C (and B if he is in it), same file names. When pushed: upload the new _kw files and swap them into the 4 scheduled posts (ids in queue.json), same times. If not here by Sun 3 Jan evening, chase; do not let M go out Tue 5 Jan 2 PM with him in it.
- 29 Dec 9:25 AM: Arshad r102 Cuba cobalt final videos (music the user picked, commit 564041d) swapped into all 4 scheduled posts, same times (M today 2 PM, B 30 Dec 6 PM, C 31 Dec 10 PM, A 2 Jan 11 AM).
- 29 Dec 9:49 AM, user: "yes": Traders Station hourly posting moved into the Social Media Manager chat (new task trig_01H4iYDWRhiLPaUcKMtB2CSg, :02 past, 7 AM to 11 PM IST; helper pipeline/trial-reels/tspost.py). The old task trig_01YBddczJyZNn8GRMwfUjugp is OFF, keep it off: its 9 AM run failed because the full copy of the 33.5 GB repo passed the 30-minute limit. Any task that has this repo as its source can fail the same way.
- 29 Dec, about 10:27 AM: Arshad r94 trading journal, new videos without the man with the mic (commit c58ccd4) swapped into all 4 scheduled posts at the same times: B Mon 4 Jan 1 PM, M Tue 5 Jan 2 PM, C Wed 6 Jan 4 PM, A Fri 8 Jan 12 PM. Story for M: use this version.
- Status Tue 29 Dec 2:15 PM IST (@arshad_76__, since Mon 8:15 PM): 12 posts LIVE, 0 failures. Page: SEBI algo ₹47.59 crore M (10 AM), Cuba cobalt M (2 PM). Links in queue.json.
- 29 Dec, 2:30 PM (user): Arshad = delete a topic's videos and data from GitHub once its Trials and main are up. Traders Station = delete an uploaded version (video and data) once its topic's M is on the Instagram main feed AND on YouTube. Script pipeline/trial-reels/cleanup_uploaded.py, log uploaded_deleted.json (restore commit inside). First run: 19 Traders Station and 7 Arshad folders.
- 1 Jan 2027 (user: "yes use the other records for cleanup"): while Windsor page data is paused, the nightly cleanup checks Arshad's reels in vidIQ (vidiq_social_post_list, completed, with the post's text and link), Traders Station posts in Windsor get_action_history (succeeded true), and the M versions on YouTube itself (playlistItems of UUjiQHehNstpm_N7j7CuHxFg + videos contentDetails for the length). Not confirmed = stays. First run: 3 Traders Station versions, 3 Arshad topics. Arshad Gann time cycle: C and D failed on 22 Dec and never went up; folder deleted on the user's yes, 1 Jan. Never post C or D.
- 29 Dec, 2:40 PM (user): the 174 older Traders Station videos without an M version (all on Instagram) deleted with their data; restore commit in uploaded_deleted.json.
- 29 Dec, 2:35 PM check: new r104 Shriram Food IPO (closes 30 Dec) = M 29 Dec 7 PM, A 30 Dec 8 PM, B 31 Dec 9 PM, C 2 Jan 1 PM; r105 Paise ke 6 rules = M 6 Jan 7 PM, B/C/A 8 to 10 Jan. IPO report card M to 30 Dec 7 PM, 365-day M to 31 Dec 7 PM, SEBI SME M to 6 Jan 3 PM.
- 29 Dec: Arshad r103 order book cable = M Fri 8 Jan 2 PM, Trials B 10 Jan, C 11 Jan, A 12 Jan.
- 29 Dec, 5:20 PM check: new r106 FD todi, paisa kata = Trial B 5 Jan 10 PM, M main 7 Jan 9 AM, C 8 Jan 4 PM, A 10 Jan 5 PM (SBI rates checked). No new Arshad reel, no new carousel. Arshad carousel bank data 4 locks live 5:21 PM. Gold M (30 Dec) and Lok Adalat M (1 Jan) re-checked, both stay.
- 29 Dec, 8:20 PM check: r107 mutual fund ka pehla sawaal = M main 7 Jan 3 PM, B 8 Jan 6 PM, C 9 Jan 8 PM, A 11 Jan 2 PM. r108 dukaan ke 5 money rules = M main 7 Jan 7 PM, B 8 Jan 9 PM, C 9 Jan 11 PM, A 11 Jan 5 PM. No new Arshad reel or carousel. Evening fill not needed: 30 Dec to 1 Jan hold 18/18/18 Trials (Traders Station) and 18/18/17 (Arshad). Under 15 a day from 5 Jan (Traders Station) and 4 Jan (Arshad).
- 29 Dec, 10 PM: Transline IPO Trials E and F taken out of the line-up (user: "Yes Remove"), because the IPO closes on 30 Dec. They are in posted.json "skip": never post them. Transline C stays, 30 Dec 10 PM.
- Status Tue 29 Dec 8:15 PM IST (@arshad_76__, since 2:15 PM): 7 posts LIVE, 0 failures. Page: Nifty ka pehla laal saal M (8 PM). Due tonight: bank cash C 9 PM, YES Bank B 9:30 PM, SWP B 10 PM. Links in queue.json.

- (ENDED 31 Dec 2026 by the gaps plan below) **30 Dec 2026, user OK:** Traders Station mains run at the chart times 30 Dec to 5 Jan (list in pipeline/trial-reels/schedule.json `_main_times_test`); clashing Trials moved, carousel 3 PM on Mon, Tue, Wed, Sat and 12 PM on Thu, Fri, Sun. From 6 Jan back to 9 AM, 3 PM, 7 PM unless the user decides otherwise. Compare views after 5 Jan.
- 30 Dec 2026, 8:20 AM check: new TS topics (5 kaam, IPO fail, SME IPO buyer), Arshad topics (bhagwan bharose, casino, candlestick) and quote reels are booked: see the two schedule files. DAILY PLAN, both pages (user, 31 Dec 2026: "it should go everyday", "3 Main Reel 1 Carusol 1 Quote post"): each day 3 main reels + 1 carousel + 1 quote reel, on top of the 15 to 18 Trials; the quote does not take a main reel's place and also goes on Story. GAPS (user, 31 Dec 2026: "i want a decent gap on each post"), from 1 Jan, this ENDS the chart-times week: Traders Station quote 7 AM, mains 9 AM, 6 PM, 9 PM, carousel 12 PM, performance post about 3 PM, Trials only in the hours listed under `_times` in schedule.json; 18 TRIALS A DAY ON EACH PAGE IS A MUST (user, 31 Dec 2026: "for both page 18 Trail is must", "in a day"), half-past runs at :32; Arshad quote 7:30 AM, mains 10 AM, 2 PM, 8 PM, carousel about 5:20 PM. On 31 Dec: Traders Station quote 5 PM, mains 7 and 9 PM; Arshad quote 10:30 PM. Booked: quotes 1, 2, 3 on 31 Dec, 1 Jan, 2 Jan on both pages. Quotes 4 to 10 are booked 3 to 9 Jan, one a day per page, same times (reels/2026-12-31-*-quote-reels; Traders Station folders 2026-12-31-quote-N-m). New ones are needed from Sun 10 Jan (number 11 on). Railway carousel Fri 1 Jan 12 PM, UPI fraud carousel moved to Mon 4 Jan 3 PM, FII vs SIP (Arshad) 30 Dec about 5:30 PM.
- 30 Dec 2026, 11:20 AM check: TS topic Budget 2027 watchlist (19 shares, user's own request) is in the line-up: M main Sat 2 Jan 12 PM, B 4 Jan 7:30 PM, C 6 Jan 10 PM, A 9 Jan 11 AM (prices are dated 28/29 Dec on screen; do not post after 20 Jan without a recheck). EMA M moved to Sat 9 Jan 3 PM, Budget 5 demands F to 7 Jan 10 AM.
- 30 Dec 2026, 11:25 AM: vidIQ connection for @arshad_76__ is back (was down 10:30 to 11:20 AM); the 12 cancelled bookings are scheduled again. New Arshad topics booked: UN/Cuba (M Thu 31 Dec 2 PM), LTCG/STT (M Fri 1 Jan 2 PM), Ek strategy, Share kya hai and Fibonacci part 2 (M Mon 11 Jan 10 AM, 2 PM, 8 PM). Stop-loss-bheed M and LIC M moved to Sun 10 Jan 2 PM and 8 PM. Before replacing any vidIQ booking, check canPublish first: a replace while disconnected cancels the booking and saves nothing.
- Status Wed 30 Dec 2:20 PM IST (@arshad_76__, since Tue 8:15 PM): 13 posts LIVE. Page: US company job M (10 AM), Silver FOMO M (2 PM). 2027 holidays E failed at 11 AM (reconnectRequired, the 10:30-11:20 AM outage) but the manager had already posted it through Windsor at 11:15 AM (Dhj7mD0B_mS). The 2:17 PM vidIQ retry made a DUPLICATE (DhkQUZdh3q3); the manager is asking the user which to keep. RULE: before any retry of a failed vidIQ post, check the Windsor action history for 17841445971713416 and ask the manager. Links in queue.json.
- 30 Dec 2026, @arshad_76__: 2027 market holidays E is LIVE TWICE. It went out by Windsor at 11:15 AM while vidIQ was down (https://www.instagram.com/reel/Dhj7mD0B_mS/) and again by a vidIQ retry at 2:16 PM (https://www.instagram.com/reel/DhkQUZdh3q3/). The user said to delete the 2:16 PM copy (30 Dec), but Windsor cannot delete on this account (Instagram Login) and Zapier lacks the permission: the user must delete it in the Instagram app. Rule for every chat: before retrying a failed vidIQ post, check the account's live posts and the Windsor history (17841445971713416); the manager chat may already have posted it.
- Line-up 30 Dec 2026, 2:40 PM IST. @arshad_76__ (vidIQ): NITI Aayog M Sat 2 Jan 2 PM, A Mon 4 Jan 12:30 PM (both before the 5 January cut-off), B 6 Jan 7 PM, C 8 Jan 9 AM; Pernod Ricard IPO M Mon 4 Jan 10 AM, B 5 Jan 4:30 PM, C 7 Jan 9 AM, A 9 Jan 9 AM. Moved to Tue 12 Jan: 3-2-1 overtrading M 10 AM, six websites M 2 PM. Cash ghar par M stays 1 Jan (its caption has "4 January"). @traders_station____ (schedule.json): annual report 5 page M Sat 9 Jan 7 PM, B 6 Jan 8 AM, C 7 Jan 4 PM, A 12 Jan 11 AM; candle/delta M Sun 10 Jan 3 PM, B 6 Jan 7 AM, C 7 Jan 2 PM, A 12 Jan 5 PM.
- Status Wed 30 Dec 8:15 PM IST (@arshad_76__, since 2:20 PM): 8 posts LIVE, 0 failures. Page: UPI fail, Rs 100 roz M (8 PM). Due tonight: Dal Lake E 9 PM, Nifty laal saal A 10 PM, YES Bank A 10:30 PM, RBA gold 11 PM. Links in queue.json.
- Status Thu 31 Dec 11:15 AM IST (@arshad_76__, since Wed 8:15 PM): 10 posts LIVE, 0 failures. Page: bank cash M (10 AM). Top 5 swing A, D, G already went out 27, 26 and 29 Dec. Links in queue.json.
- Status Thu 31 Dec 4:20 PM IST (@arshad_76__, since 11:15 AM): 5 posts LIVE, 0 failures. Page: UN/Cuba M (2 PM). 2027 predictions M due 8 PM. This was the last status check scheduled in the reel-making chat. Links in queue.json.
- Status Fri 1 Jan 2027 2:15 PM IST (@arshad_76__, since Thu 4:20 PM): 21 posts LIVE, 0 failures. Page: 2027 predictions M (Thu 8 PM), quote 1 (Thu 10:30 PM), quote 2 (7:30 AM), cash ghar par M (10 AM), GST 3 rahat M (2 PM). Next on page: Lok Adalat challan M 8 PM. Links in queue.json. Daily checks at 2:15 PM and 8:15 PM continue from the reel-making chat (user's ok, 1 Jan).
- Status Fri 1 Jan 2027 8:15 PM IST (@arshad_76__, since 2:15 PM): 7 posts LIVE, 0 failures. Page: Lok Adalat challan M (8 PM). Links in queue.json.
- 1 Jan 2027, 8:20 PM check: TS sarkari internship M main 4 Jan 6 PM, A 6 Jan 8 AM (never after 7 Jan), B 11 Jan, C 13 Jan; patang M main 10 Jan 6 PM, C 11, B 12, A 13 Jan. Moved: ghar-lene M to 14 Jan 6 PM, candle-delta M to 14 Jan 9 PM, annual-report B to 11 Jan 8 AM. Arshad gold 10 saal M main 8 Jan 8 PM, B 10, C 12, A 14 Jan; Fibonacci extension M main 16 Jan 8 PM, B 18, C 19, A 21 Jan; demat-account M moved to 15 Jan 8 PM.
- 1 Jan 2027, 8:33 PM: TS Trial test at the user's word (December fall F) REFUSED by Instagram, same 'unexpected error' as 2:05, 2:36, 5:34 PM. Reel back in its slot 8 Jan 11 PM. Next test 2 Jan 8 AM.
- 1 Jan 2027, 8:45 PM: December fall F given to the user to post BY HAND as a Trial from the Instagram app (test of the Trial block). If the user says it went up: mark it posted, never post it on 8 Jan 11 PM; fill that slot. Ask before 8 Jan if they never said.
- **1 Jan 2027, 8:43 PM: Traders Station has reached Instagram's limit of Trials in 30 days** (user's screenshot of a hand test: 'You've shared the maximum number of trial reels allowed within 30 days. You can share this reel to everyone now as a regular reel or wait up to 30 days'). That was the 'unexpected error' of 31 Dec and 1 Jan. 233 Trials on record since 16 Dec. User's rule (1 Jan, 8:54 PM: 'for Traders Station try posting trails as per plan only if it didnt go throgh then post that in Main'): every planned Trial is tried as a Trial at its time; only when Instagram refuses it, the same video goes on the main feed. 'dont cut down the trails stick to the plan': 18 a day stays on both pages. December fall F was not posted by hand. 
- ALL PAGES (user, 1 Jan 2027, ~9:07 PM: "If any Page Rejected the trail then post it to Main", then "but do not delay the video"): a Trial that Instagram refuses on any page goes on that page's main feed once, at once, without waiting for a gap. Arshad: the posting runs at :02 and :32 look for failed or limit-held Trials in vidIQ and re-send the same post without trialParams. Same topic never twice within 24 hours on a page, Trial or main.
- **1 Jan 2027, about 8:50 PM, user: 'sorry cut the B not C'** (corrects 'from now on dont the C version inform everyone this'). No new B versions on any page: new topics are M, A and C. B videos already finished and booked stay in the line-up. Correction sent to the reel chats (Instagram automation, Arshad Insta, Takht Insta). Then the user: 'and fron now on C will be B': new topics are named M, A, B, and the new B is the former C (cinematic B-roll look). Videos already finished keep their old letters. Posting order for new topics: M, then B, then A.
- **1 Jan 2027, about 8:52 PM, user: 'also delete all B versions from Github', 'the old b versionbs'.** All old B videos and their data deleted (661 files, both finance pages; list and restore commit in pipeline/trial-reels/old_b_deleted.json) and 39 waiting Traders Station B slots taken out of schedule.json. Do not restore or re-post them. A B made after this is the new B (former C).
- **1 Jan 2027, 9 PM: Arshad's old B Trials are cancelled in vidIQ too** (39, listed in queue.json old_b_cancelled; drafts kept) and 18 later Trials moved up so that 2, 3 and 4 Jan have 18 each. User: 'only the old B will be removed rest thing will be as per plan only'.
- **2 Jan 2027, 8:20 AM check:** new reels booked. Arshad (pin a8124f7a, times in queue.json `_moves_2026_12_26_e`): iran-dhamake-tel, 6-naye-niyam-2027, paara-se-sona, ek-daana-compounding, each M, A, B. Mains moved: IPO 2027 to 5 Jan 8 PM, RBA gold and medtech to 16 Jan, trading journal to 17 Jan. Iran M and A only while the cause of the blasts is unknown and the 2 seafarers are missing (news checks are set). Traders Station: trading-ek-joote-se and 5-candle-rang-ka-dhokha, B 5 Jan, A 7 Jan, M 15 Jan. Carousels: Arshad ATM band 3 Jan 5:20 PM, Traders Station import tax 7 Jan 12 PM.
- **2 Jan 2027, 2:20 PM check:** new reels booked. Traders Station: 4 money habits M Tue 5 Jan 6 PM (main), B 7 Jan 2 PM, A 9 Jan 7:30 PM; pani puri share B 5 Jan 11 AM, A 7 Jan 11 AM, M 15 Jan 9 AM (main); highway papers B 5 Jan 10:30 PM, A 7 Jan 8 PM, M 16 Jan 9 AM (main); hallmark M moved to 16 Jan 6 PM. Arshad: broker targets M Wed 6 Jan 2 PM (main), B 7 Jan 4 PM, A 8 Jan 7 PM; EMA M moved to Sun 17 Jan 8 PM.
- **Clean music (2 Jan 2027):** the 18 booked Arshad posts whose music was replaced now hold the new files in vidIQ. Traders Station files are taken from the repo at posting time, so they are right by themselves.
- Status Sat 2 Jan 2027 2:15 PM IST (@arshad_76__, since Fri 8:15 PM): 16 posts LIVE, 0 failures. Page: quote 3 (7:30 AM), Jio Allianz M (10 AM), NITI Aayog M (2 PM). Next on page: 8 PM, postId e47974d0 (Iran). Links in queue.json.
- **Free creator scan, tested 2 Jan 2027:** `pipeline/reel-scan/scan.py` reads creators through Instagram's own Business Discovery API (app "Reel Scan", no cost), as a replacement for Apify. 21 of 22 listed creators work; investwvinay is not found. Carousel slides come as links. Many reels come without a video link: download those by permalink with yt-dlp, and wait about a minute after a 429. The key is a saved environment secret and ends around 2 March 2027 (error 190 = ask the user for a new one). The user said yes on 2 Jan 2027 to using it for the 12 AM / 6 AM / 12 PM / 6 PM scan in place of Apify; the scheduled task's own text still says Apify, because it can only be changed from its own conversation.
- Status Sat 2 Jan 2027 8:15 PM IST (@arshad_76__, since 2:15 PM): 7 posts LIVE, 0 failures. Page: Iran jang petrol M (8 PM). Next on page: Sun 3 Jan quote 4 (7:30 AM), gold loan RBI M (10 AM). Links in queue.json.
- **2 Jan 2027, 8:20 PM check:** Traders Station reels 133 (Iran and Monday) and 134 (Monday 4 clues) jump the queue because both end at Monday's opening (Mon 4 Jan, 9:15 AM). Monday A Trial Sat 2 Jan 8:30 PM, M main Sun 3 Jan 9 PM, B Wed 6 Jan 5 PM. Iran M main Sat 2 Jan 9 PM, A Trial Sun 3 Jan 10 PM, B Tue 5 Jan 10 PM. READ THE LATEST NEWS FIRST (fate of Iran's leader, ceasefire, oil away from 90 dollars) before Iran A, Iran B and Monday M; M and A of both are never posted after Monday 9:15 AM. Moved: Gann 5 January M Sun 3 Jan 9 AM, WhatsApp group M Sun 3 Jan 6 PM, 6 scams M Mon 4 Jan 9 AM, Aadhaar lock M 16 Jan 9 PM, asset allocation M 17 Jan 9 AM, restaurant GST F 6 Jan 4 PM, ghar ke 5 words C 6 Jan 4:30 PM. Arshad: NITI Aayog C moved to Tue 5 Jan 4:30 PM. Both pages hold 18 Trials on 3, 4 and 5 Jan.
