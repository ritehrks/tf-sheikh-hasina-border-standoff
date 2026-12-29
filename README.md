# tf-sheikh-hasina-border-standoff

A 3–5 minute 16:9 Hindi explainer video (with compact English subtitles) built for local laptop rendering in **Remotion v4 (30fps)** using the `three-five` workflow and reusable templates from [`ritehrks/three-five-studio-bank`](https://github.com/ritehrks/three-five-studio-bank).

## Topic
**Why Bangladesh Blocked Sheikh Hasina at the Border — Even While Demanding Her Extradition**  
*(December 28–29, 2026 Petrapole–Benapole Standoff, 2013 Extradition Treaty Paradox & Impact on Border Workers and India–Bangladesh Ties)*

## Workflow Status
- [x] **Step 1:** Research & Storyline (`docs/01_storyline.md`)
- [ ] **Step 2:** Image, Article & Video Clip Scouting (`assets/manifest.json`, `scripts/fetch_assets.py`, `docs/credits.md`)
- [ ] **Step 3:** Visual Format & Animation Brainstorm mapped to `three-five-studio-bank` (`docs/03_visual_plan.md`, `docs/03_storyboard.json`)
- [ ] **Step 4:** Voiceover, Lyria Music, SFX & 30fps Remotion v4 Project Build

## Local Render Commands (Available After Step 4)
```bash
git clone https://github.com/ritehrks/tf-sheikh-hasina-border-standoff.git && cd tf-sheikh-hasina-border-standoff
python scripts/fetch_assets.py && python scripts/verify_project.py
npm install && npm run render:draft
npm run render
```
