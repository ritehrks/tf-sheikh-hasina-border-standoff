# tf-sheikh-hasina-border-standoff

A 3–5 minute 16:9 Hindi explainer video (with compact English subtitles) built for smooth local laptop rendering in **Remotion v4 (30fps)** using the `three-five` workflow and locked editorial identity from [`ritehrks/three-five-studio-bank`](https://github.com/ritehrks/three-five-studio-bank).

## Topic
**Why Bangladesh Blocked Sheikh Hasina at the Border — Even While Demanding Her Extradition**  
*(December 28–29, 2026 Petrapole–Benapole Standoff, 2013 Extradition Treaty Paradox & Impact on Border Workers and India–Bangladesh Ties)*

## Workflow Status
- [x] **Step 1:** Research & Storyline (`docs/01_storyline.md`)
- [x] **Step 2:** Image, Article & Video Clip Scouting (`assets/manifest.json`, `scripts/fetch_assets.py`, `docs/credits.md`)
- [x] **Step 3:** Visual Format & Animation Plan (`docs/03_visual_plan.md`, `docs/03_storyboard.json`)
- [x] **Step 4:** Hindi Voiceover, Dual-Cue Lyria Score, Tactile UI SFX & Type-Checked 30fps Remotion v4 Project (`npx tsc --noEmit` verified with 0 errors)

## Highlights & Upgrades Included
- **31 Silence-Snapped Beats (9,365 frames @ 30fps / 5m 12s)** using **23 distinct templates** with zero back-to-back repeats, 61% Light / 39% Dark canvas rhythm, zero shake, and zero random zoom.
- **Upgrade 1:** Beat 08 (`hasina_petrapole_speech.mp4`) supports live ducked audio bite mode.
- **Upgrade 2:** Saffron contrast brackets (`EditorialCalloutMarks.tsx`) highlight the diplomatic paradox on Beats 02 and 19.
- **Upgrade 3:** Dual-currency (`₹` + `$`) callouts in `JetBrains Mono` across Beats 23–25.
- **Upgrade 4:** Soft tactile `paper_slide.wav` SFX bridges the 3 major narrative pivots (Beats 05, 17, 23) with zero chapter cards.

## Local Render Commands
```bash
git clone https://github.com/ritehrks/tf-sheikh-hasina-border-standoff.git && cd tf-sheikh-hasina-border-standoff
python scripts/fetch_assets.py && python scripts/verify_project.py
npm install && npm run render:draft
npm run render
```

*(Note: Place the generated `voiceover.mp3` and `music_score.mp3` in `public/audio/` before rendering if not already in place; `scripts/fetch_assets.py` auto-downloads all 16 resized photos, 5 trimmed 30fps clips, and synthesizes all 4 UI SFX WAV files.)*
