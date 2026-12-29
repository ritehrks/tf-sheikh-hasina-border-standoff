#!/usr/bin/env python3
"""
Download, resize (<= 1920px), and trim all photos and YouTube video clips
listed in assets/manifest.json, AND synthesize the 4 tactile UI SFX WAV files
for smooth 30fps Remotion v4 local rendering.

Usage:
    python scripts/fetch_assets.py
    python scripts/fetch_assets.py --force
    python scripts/fetch_assets.py --skip-videos
"""

import argparse
import io
import json
import math
import random
import shutil
import struct
import subprocess
import sys
import time
import urllib.request
import wave
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    print("Missing dependency: Pillow. Install with: pip install pillow")
    sys.exit(1)

ROOT = Path(__file__).resolve().parent.parent
MANIFEST_PATH = ROOT / "assets" / "manifest.json"
IMAGES_DIR = ROOT / "public" / "assets" / "images"
VIDEOS_DIR = ROOT / "public" / "assets" / "videos"
SFX_DIR = ROOT / "public" / "audio" / "sfx"
TEMP_DIR = ROOT / ".tmp_assets"

USER_AGENT = "ThreeFiveStudioAssetFetcher/1.0 (https://github.com/ritehrks/tf-sheikh-hasina-border-standoff)"


def synthesize_sfx() -> None:
    SFX_DIR.mkdir(parents=True, exist_ok=True)
    sr = 48000

    def write_wav(path: Path, samples: list[float]) -> None:
        with wave.open(str(path), "wb") as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(sr)
            raw = bytearray()
            for s in samples:
                raw.extend(struct.pack("<h", int(max(-0.95, min(0.95, s)) * 32767)))
            wf.writeframes(bytes(raw))

    n = int(sr * 0.12)
    write_wav(SFX_DIR / "soft_pop.wav", [
        0.32 * math.exp(-(i / sr) * 36.0) * min(1.0, (i / sr) / 0.004) * math.sin(2 * math.pi * (440.0 + 180.0 * math.exp(-(i / sr) * 45.0)) * (i / sr))
        for i in range(n)
    ])

    n = int(sr * 0.065)
    write_wav(SFX_DIR / "subtle_click.wav", [
        0.24 * math.exp(-(i / sr) * 75.0) * min(1.0, (i / sr) / 0.0015) * (math.sin(2 * math.pi * 1250.0 * (i / sr)) + 0.4 * math.sin(2 * math.pi * 2450.0 * (i / sr)))
        for i in range(n)
    ])

    random.seed(42)
    n = int(sr * 0.26)
    slide, lp = [], 0.0
    for i in range(n):
        t = i / sr
        lp = 0.86 * lp + 0.14 * random.uniform(-1.0, 1.0)
        slide.append(0.18 * (math.sin(math.pi * (t / 0.26)) ** 1.4) * lp)
    write_wav(SFX_DIR / "paper_slide.wav", slide)

    n = int(sr * 0.22)
    hl, lp = [], 0.0
    for i in range(n):
        t = i / sr
        lp = 0.78 * lp + 0.22 * random.uniform(-1.0, 1.0)
        tone = 0.25 * math.sin(2 * math.pi * (520.0 + 380.0 * (t / 0.22)) * t)
        hl.append(0.16 * (math.sin(math.pi * (t / 0.22)) ** 1.2) * (0.7 * lp + tone))
    write_wav(SFX_DIR / "highlighter_swipe.wav", hl)
    print("  [OK]   Synthesized 4 tactile UI SFX WAV files in public/audio/sfx/")


def download_and_resize_photo(item: dict, max_width: int, force: bool) -> bool:
    dest = IMAGES_DIR / item["filename"]
    if dest.exists() and dest.stat().st_size > 10_000 and not force:
        print(f"  [SKIP] {item['filename']} (already present)")
        return True

    req = urllib.request.Request(item["url"], headers={"User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(req, timeout=45) as resp:
            raw = resp.read()
        img = Image.open(io.BytesIO(raw))
        if img.mode in ("RGBA", "P"):
            img = img.convert("RGB")
        if img.width > max_width:
            ratio = max_width / float(img.width)
            img = img.resize((max_width, max(1, int(img.height * ratio))), Image.Resampling.LANCZOS)
        dest.parent.mkdir(parents=True, exist_ok=True)
        img.save(dest, format="JPEG", quality=88, optimize=True)
        print(f"  [OK]   {item['filename']} ({img.width}x{img.height}, {dest.stat().st_size // 1024} KB)")
        return True
    except Exception as exc:
        print(f"  [ERR]  {item['filename']}: {exc}")
        return False


def download_and_trim_video(item: dict, target_fps: int, force: bool) -> bool:
    dest = VIDEOS_DIR / item["filename"]
    if dest.exists() and dest.stat().st_size > 50_000 and not force:
        print(f"  [SKIP] {item['filename']} (already present)")
        return True

    if shutil.which("yt-dlp") is None or shutil.which("ffmpeg") is None:
        print("  [ERR]  yt-dlp and ffmpeg are required on PATH.")
        return False

    TEMP_DIR.mkdir(parents=True, exist_ok=True)
    raw_pattern = TEMP_DIR / f"{item['id']}.%(ext)s"
    start = int(item.get("startSec", 0))
    end = int(item.get("endSec", start + 7))
    duration = max(1, end - start)

    yt_cmd = [
        "yt-dlp", "-f", "bestvideo[height<=1080][ext=mp4]+bestaudio[ext=m4a]/best[height<=1080][ext=mp4]/best",
        "--download-sections", f"*{start}-{end}", "--force-keyframes-at-cuts",
        "-o", str(raw_pattern), "--no-playlist", item["url"],
    ]
    res = subprocess.run(yt_cmd, capture_output=True, text=True)
    if res.returncode != 0:
        print(f"  [ERR]  yt-dlp failed for {item['id']}: {res.stderr.strip()[-200:]}")
        return False

    downloaded = sorted(TEMP_DIR.glob(f"{item['id']}.*"))
    if not downloaded:
        return False

    src_file = downloaded[0]
    dest.parent.mkdir(parents=True, exist_ok=True)
    ff_cmd = [
        "ffmpeg", "-y", "-i", str(src_file), "-t", str(duration),
        "-vf", "scale='min(1280,iw)':-2", "-r", str(target_fps),
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-pix_fmt", "yuv420p", "-movflags", "+faststart",
    ]
    if item.get("audioMode", "muted") == "muted":
        ff_cmd.append("-an")
    else:
        ff_cmd.extend(["-c:a", "aac", "-b:a", "128k", "-ar", "48000"])
    ff_cmd.append(str(dest))

    ff_res = subprocess.run(ff_cmd, capture_output=True, text=True)
    src_file.unlink(missing_ok=True)
    if ff_res.returncode != 0:
        print(f"  [ERR]  ffmpeg failed for {item['id']}")
        return False
    print(f"  [OK]   {item['filename']} ({dest.stat().st_size // 1024} KB)")
    return True


def main() -> int:
    parser = argparse.ArgumentParser(description="Fetch media and synthesize UI SFX for Remotion v4.")
    parser.add_argument("--force", action="store_true")
    parser.add_argument("--skip-videos", action="store_true")
    args = parser.parse_args()

    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    max_w = int(manifest.get("targetMaxImageWidth", 1920))
    fps = int(manifest.get("targetVideoFps", 30))

    IMAGES_DIR.mkdir(parents=True, exist_ok=True)
    VIDEOS_DIR.mkdir(parents=True, exist_ok=True)

    print("1. Synthesizing UI SFX...")
    synthesize_sfx()

    print(f"\n2. Fetching {len(manifest['photos'])} photos (max width {max_w}px)...")
    ok_photos = 0
    for idx, photo in enumerate(manifest["photos"]):
        if download_and_resize_photo(photo, max_w, args.force):
            ok_photos += 1
        if idx < len(manifest["photos"]) - 1:
            time.sleep(1.5)

    ok_videos = 0
    if not args.skip_videos:
        print(f"\n3. Fetching {len(manifest['videos'])} video clips ({fps}fps H.264)...")
        for video in manifest["videos"]:
            if download_and_trim_video(video, fps, args.force):
                ok_videos += 1

    if TEMP_DIR.exists():
        shutil.rmtree(TEMP_DIR, ignore_errors=True)

    print(f"\nDone: {ok_photos}/{len(manifest['photos'])} photos, {ok_videos}/{len(manifest['videos'])} videos, 4/4 SFX ready.")
    return 0 if ok_photos == len(manifest["photos"]) else 1


if __name__ == "__main__":
    raise SystemExit(main())
