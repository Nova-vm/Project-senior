# A Little New Year Surprise for Mansi: Master Spec and AI Handoff

Share this file together with `index.html` with any AI assistant to continue the work without re-explaining.
Last updated: 2026-12-31 (project status: v1 built locally, awaiting owner review).

## 1. What this is
A single-file, romantic, interactive New Year 2027 website for Dr. Mansi. It should feel like a personal letter from someone who remembers small details, not a generic greeting template.

Central line: "Maybe we missed a trip, but we didn't miss all those little moments that made the journey special."
Emotional arc: Curiosity -> Laughter -> Memories -> Appreciation -> Affection -> New Year wishes -> Final surprise.

## 2. Hard constraints
- Deliverable is ONE self-contained `index.html` (inline CSS, JS, SVG). No external libraries, fonts, images, or extra files.
- Works on GitHub Pages and on iPhone Safari (touch-friendly, safe-area aware, responsive to desktop).
- Every button must do something real. No decorative dead buttons.
- Avoid excess emojis, childish graphics, generic romantic filler, unnecessary animation. Respect `prefers-reduced-motion`.
- The toy ring (Chapter 6) is a Kinder Joy toy. Never frame it as a commitment, engagement or relationship promise.
- Owner works from an iPhone. Give iPhone-friendly instructions and no laptop assumptions.

## 3. Design system
Colours: Midnight Purple #160D29, Deep Violet #28143E, Blush Pink #F5C4D8, Rose Pink #E99ABF, Champagne Gold #E8C58C, Soft White #FFF8FC.
Type: serif (Cormorant Garamond/Playfair/Georgia fallback) for emotional text; system sans for UI/buttons.
Style: glass-like translucent cards, gold hairline accents, subtle floating hearts and stars, botanical details.

### Favourite flower: STILL TO BE CONFIRMED
Do not guess. The page uses a placeholder 8-petal flower defined once as `<symbol id="flower" viewBox="0 0 100 100">` inside the hidden SVG `<defs>` at the top of `<body>`. Every flower on the page is `<use href="#flower"/>` (opening, chapter eyebrows, Manali scene, card fronts, envelope seal, final screen). To swap in the real flower, replace only the contents of that one symbol (keep the viewBox).

## 4. Page flow and content
Opening -> Ch1..Ch8 -> Final surprise. Fixed top nav (1-8 and a star for the final) with smooth scrolling and active-chapter highlight.

| # | Title | Interaction (all implemented) |
|---|-------|--------------------------------|
| Open | "Before 2027 begins... There's something I wanted you to see." | Blooming flower, sparkles, button "Open your little surprise" reveals the site |
| 1 | The Trip That Never Happened | Tap Manali mountain scene (snow + lone flower); "What if we had gone?" reveal |
| 2 | Our Little Secret World | Three tap-to-expand memory chips; CONFIDENTIAL stamp toggles to APPROVED |
| 3 | The Rooftop, the Cold & Your Endless Talks | Tap stars to launch shooting stars; "One more rooftop conversation?" reveal |
| 4 | Your Unofficial Morning Alarm | Working alarm: ring, snooze (clock advances, witty lines), "I'm awake" |
| 5 | Doctor Mansi vs. Her Own Thoughts | 17 closable "tabs" with live counter; "Okay, I'll stop overthinking. Maybe." reveal |
| 6 | The Unexpected Little Ring | Chocolate egg opens to a spinning toy ring; "Open the little mystery" |
| 7 | Little Things About You | Six flip cards (voice, conversations, dedication, little habits, smile, overthinking) |
| 8 | A New Year, A Few Wishes | Full letter, signed "Someone who genuinely enjoys listening to you." |
| Final | One last little thing before you go... | Envelope opens, letter shown, "Make a little wish for 2027" -> particle burst, closing message, flower, ending, replay button |

All copy is taken verbatim from the owner's original brief and lives in `index.html`. The HTML is the source of truth for wording. Do not paraphrase it unless the owner asks.

## 5. Implementation notes (for the next AI)
- Chapters are `<section class="chapter" id="c1".."c8">` plus `#final`. Scroll-reveal uses IntersectionObserver on `.fade`.
- Generic reveals: any `button[data-reveal="id"]` shows the element with that id.
- Soft chimes use WebAudio and start only after a user tap (iOS requirement); failures are silently ignored.
- The page sits behind `body.locked` until the opening button is tapped (`body.started`).
- Flip cards use 3D transforms with `-webkit-` prefixes for Safari.
- Known tuning points: egg and envelope have large top margins so the opened lid and flap do not overlap text.

## 6. Status
- [x] Complete `index.html` built (all 8 chapters, opening, final, all interactions)
- [x] JS syntax check passed; no duplicate IDs; no external dependencies
- [x] Visual check in headless Edge at phone width (opening, ch1, ch3-ch7, final)
- [ ] Owner review on a real iPhone (Safari)
- [ ] Favourite flower confirmed and swapped in
- [ ] Published to GitHub Pages as a PREVIEW (not replacing the current live site)
- [ ] Owner approves -> promote to main, disable the old site

## 6b. Version 2 plan (owner feedback, 2026-12-31)
Owner likes v1 ("feels like we are talking"). v2 = same voice, a bit more engaging, NOT overdone. Backup of v1 lives in `backups/`.
- [x] Backup v1 before editing (`backups/index_v1_2026-12-31.html`)
- [x] Manali scene: stick figure replaced by an empty camp chair with a flower, steaming chai, backpack and ticket. Tapping cycles six cheeky captions, heart/sparkle pops, flower blooms, snow appears on the 4th tap.
- [x] New "Her Flowers" garden (id `garden`, nav icon): 7 buds tap-to-bloom with petal bursts, per-flower captions, butterflies after all 7. No slider.
- [x] Naming rule: use "Mansi" at the important moments (opening "For Mansi", greetings, letters, ending, headings). Keep "Doctor" only for playful lines.
- [x] Bug fixes: SVG `<use>` nested-svg quirks replaced with `<g>` (Safari safer); nav fits 10 items on small phones.
- [ ] Still to verify on a real iPhone Safari.
- [ ] Keep everything in ONE `index.html` (owner allowed extra css/js files, but single-file is safer on GitHub Pages and iPhone upload; only split if it becomes necessary).
- [ ] GitHub: check/install git + gh, authenticate, publish to a separate PREVIEW repo. Current live site stays untouched.

## 7a. Owner's deployment decision (latest, overrides 7)
- Do NOT create a new repo. Use the owner's EXISTING repo/project where the current `index.html` is published.
- Add the new version there under a DIFFERENT filename (for example `index_v2.html`) so the live `index.html` is untouched.
- After the owner approves: move old `index.html` to a backup name (for example `index_v1.html`) and rename the new file to `index.html`.
- Open question: which repo is the live one. Only local repo found: `C:\BotShare\OD\Python\trip_management_website` (remote Nova-vm/trip_management_website, a Vite app). Confirm with owner before touching it.
- Blocker seen on the dev PC: github.com unreachable from the shell (curl returns 000), so `gh` could not be installed or pushed from there. Manual iPhone upload works as a fallback.

## 7. GitHub deployment plan (superseded by 7a)
Rule from owner: DO NOT modify or replace the currently live site until the owner confirms the new one looks great.
1. Publish the new site separately, either as a new repo (for example `newyear2027-preview`) or on a new branch/folder of a separate repo, with Pages enabled only for that.
2. Owner reviews the preview URL on iPhone.
3. Only after explicit approval: make the new version the main site and disable the old one.

iPhone manual upload (fallback): GitHub app/Safari -> New repository -> Add file -> Upload files -> choose `index.html` -> Commit -> Settings -> Pages -> Source: main / root -> Save -> open the shown URL (takes 1-2 minutes).

## 8. Testing checklist
- Opening: animation plays, button reveals site, nav appears.
- Nav: each number scrolls to the right chapter; active highlight follows scroll.
- Each interaction listed in section 4 works by tap (no hover dependency).
- Layout at 360, 390 and 430 px width and desktop; no horizontal scroll; the egg lid and envelope flap do not cover text.
- iPhone Safari: audio chimes after tap, flip cards render, backdrop blur works, notch safe-area OK.
- Console has no errors; no network requests (fully offline file).

## 9. Recovery protocol
If a conversation is lost, upload this file and `index.html`. The AI should read both, check section 6 for status, continue from the first unchecked item, and avoid rewriting working code.

## 10. Live deployment and v2.1 changes (2027-01-01)
- LIVE repo: https://github.com/Nova-vm/Project-senior (branch main, root). Live URL: https://nova-vm.github.io/Project-senior/ . `index.html` = current site, `index_v1.html` = old page kept as backup. Local clone: `C:\BotShare\OD\Python\Project-senior-clone\repo`.
- Fixed: Kinder Joy egg stray triangle (zigzag clip-paths); Chapter 3 now responds to a tap anywhere in the sky (shooting star, ripple, in-scene wish toast, counter).
- Fixed: Chapter 8 was hidden because its HTML comment was never closed. It is visible now.
- Tap cues: every tappable scene has a glowing pill hint ("Tap ..."); Chapter 1 chair and Chapter 3 sky also show a pulsing finger that disappears after the first tap.
- MUSIC. Controlled by `music/songs.js` (global `SONGS_CONFIG`); mp3 files live in the same `music/` folder.
  - `manali`: song that starts when she taps the chair in Chapter 1. `sky`: song that starts when she taps the sky in Chapter 3. Each has `file`, `volume`, `loop`. Empty file = no song for that section.
  - Only one song plays at a time: starting one section's song pauses the other; playing a card in "Her Songs" pauses the background song. A round floating button (bottom right) pauses/resumes the background song.
  - `herSongs[]`: `{file,title,artist,note}` builds the "Her Songs" section (id `songs`, nav note icon). Empty list = the section and its nav link are removed. Next song auto-plays; missing file shows "This song file is not uploaded yet."
  - Songs only start after a tap (iPhone rule). Owner edits only `music/songs.js` and uploads mp3 files; no change to index.html needed.
- Still open: real favourite flower; optional doctor "Rx prescription" chapter from index_v1.html; real iPhone check of audio.

## 11. Songs wired up (2027-01-01)
- `music/` holds: tum-se-hi.mp3 (Chapter 1 Manali), teri-meri-prem-kahani.mp3 (Chapter 3 sky), and Her Songs: mann-mera.mp3, saiyaara.mp3, tera-hone-laga.mp3. Original upload names had spaces and a `|` (breaks Windows checkouts), so they were renamed to short lowercase names.
- Artist lines in `songs.js` for Her Songs are placeholders the owner may want to correct. Add a `note` per song if wanted.
- Verified on the published page with an emulated phone: Manali tap starts its song, the sky tap switches to the sky song, a Her Songs card pauses the background song, and tapping Manali again switches back.

## 12. Owner feedback round (2027-01-01 morning) - TO DO / in progress
- Garden: the 7 flowers must look genuinely DIFFERENT (different shapes and colours), not the same flower tinted. Last one ("Yours") stays the placeholder flower until her real favourite is confirmed.
- Her Songs: remove "Tera Hone Laga" (owner will upload a replacement later; owner also edits `music/songs.js` himself, so always `git pull` before pushing).
- Egg (Chapter 6): when tapped open, a square box appears. Must not. Fix.
- Beeps: no tap chime after the garden/egg or any time music has been started. Rule: chimes only on the opening button; once any song has ever started, or in the garden and egg, stay silent.
- DONE (same day): garden has 7 distinct flowers (sunflower, daisy, tulip, lavender, cosmos, cornflower, and the placeholder "Yours"); square focus box on the egg removed; tap chimes now only play on the opening button (never again afterwards); "Tera Hone Laga" removed from Her Songs list (mp3 files left in music/ for the owner to delete or replace).
- NOTE: some uploaded file names contain `|` which Windows cannot check out. Use short lowercase names.
- DONE: Her Songs third slot is now the Atif Aslam version of "Tera Hone Laga" (old remix file replaced, same file name).
- DONE: Chapter 4 alarm buttons (Ring / Snooze / I'm awake) each float up a small "Good morning" pop-up that fades after ~3.5s. Randomly one of: "Good morning", "Good morning <flower/emoji>", "Good morning, Mansi <flower/emoji>". Emoji pool is in `gmEmoji` in index.html.
- DONE: alarm pop-up pattern is fixed as "Good morning <random emoji> Mansi". Toy ring in the egg now has a small flower on top instead of the diamond. Her Songs now lists all 5 songs (Mann Mera, Saiyaara, Tera Hone Laga, Tum Se Hi, Teri Meri Prem Kahani). Owner will upload any missing files later; a missing file shows "This song file is not uploaded yet."

## 13. Follow-up (2027-01-01, later)
- DONE: Toy ring redesigned. Realistic gold band (outline, gradient, highlight, engraving, prong setting) with a WHITE flower (symbol `fl-white`) on top. The ring now sways gently (no full 360 spin) so the flower always faces the viewer. Still a toy ring, never a commitment.
- DONE: Chapter 4 alarm pop-ups are now unique per button:
  - Ring it -> "Good morning <random emoji> Mansi" (fixed pattern).
  - Snooze 5 min -> random line from `snoozePop` (e.g. "Five more minutes", "Blanket wins again").
  - I'm awake -> random line from `awakePop` (e.g. "Look who is up", "Rise and shine").
- DONE: "Tum Se Hi" is listed in Her Songs (same song as Manali).
- Sound rule unchanged: chime only on the opening button, never while a song plays.
