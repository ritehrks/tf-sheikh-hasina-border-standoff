#!/usr/bin/env python3
"""Verify all media, audio, SFX assets and run TypeScript check (npx tsc --noEmit)."""
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = json.loads((ROOT / "assets" / "manifest.json").read_text(encoding="utf-8"))

missing = []
for p in MANIFEST["photos"]:
    f = ROOT / "public" / "assets" / "images" / p["filename"]
    if not f.exists() or f.stat().st_size < 10_000:
        missing.append(f"image: {p['filename']}")

for v in MANIFEST["videos"]:
    f = ROOT / "public" / "assets" / "videos" / v["filename"]
    if not f.exists() or f.stat().st_size < 50_000:
        missing.append(f"video: {v['filename']}")

for rel in [
    "public/audio/voiceover.mp3",
    "public/audio/music_score.mp3",
    "public/audio/sfx/soft_pop.wav",
    "public/audio/sfx/subtle_click.wav",
    "public/audio/sfx/paper_slide.wav",
    "public/audio/sfx/highlighter_swipe.wav",
]:
    f = ROOT / rel
    if not f.exists() or f.stat().st_size < 1_000:
        missing.append(f"audio: {rel}")

if missing:
    print("MISSING ASSETS (run `python scripts/fetch_assets.py` first):")
    for m in missing:
        print(f"  - {m}")
    sys.exit(1)

print("All 16 images, 5 videos, voiceover, music score, and 4 SFX files verified OK.")
print("Running TypeScript check (npx tsc --noEmit)...")
res = subprocess.run(["npx", "tsc", "--noEmit"], cwd=str(ROOT))
if res.returncode != 0:
    print("TypeScript check failed.")
    sys.exit(res.returncode)

print("TypeScript check PASSED (0 errors). Ready for `npm run render:draft` and `npm run render`!")
