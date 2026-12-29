#!/usr/bin/env python3
"""
Download, resize (<= 1920px), and trim all photos and YouTube video clips
listed in assets/manifest.json for smooth 30fps Remotion v4 local rendering.

Usage:
    python scripts/fetch_assets.py
    python scripts/fetch_assets.py --force
    python scripts/fetch_assets.py --skip-videos
"""

import argparse
import io
import json
import shutil
import subprocess
import sys
import time
import urllib.request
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
TEMP_DIR = ROOT / ".tmp_assets"

USER_AGENT = "ThreeFiveStudioAssetFetcher/1.0 (https://github.com/ritehrks/tf-sheikh-hasina-border-standoff)"


def download_and_resize_photo(item: dict, max_width: int, force: bool) -> bool:
    dest = IMAGES_DIR / item["filename"]
    if dest.exists() and dest.stat().st_size > 10_000 and not force:
        print(f"  [SKIP] {item['filename']} (already present)")
        return True

    url = item["url"]
    print(f"  [GET]  {item['filename']} <- {url}")
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(req, timeout=45) as resp:
            raw = resp.read()
        img = Image.open(io.BytesIO(raw))
        if img.mode in ("RGBA", "P"):
            img = img.convert("RGB")
        if img.width > max_width:
            ratio = max_width / float(img.width)
            new_h = max(1, int(img.height * ratio))
            img = img.resize((max_width, new_h), Image.Resampling.LANCZOS)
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

    if shutil.which("yt-dlp") is None:
        print("  [ERR]  yt-dlp not found on PATH. Install with: pip install yt-dlp")
        return False
    if shutil.which("ffmpeg") is None:
        print("  [ERR]  ffmpeg not found on PATH.")
        return False

    TEMP_DIR.mkdir(parents=True, exist_ok=True)
    raw_pattern = TEMP_DIR / f"{item['id']}.%(ext)s"
    start = int(item.get("startSec", 0))
    end = int(item.get("endSec", start + 7))
    duration = max(1, end - start)
    section = f"*{start}-{end}"

    print(f"  [YT]   {item['filename']} ({start}s-{end}s, {item['audioMode']}) <- {item['url']}")
    yt_cmd = [
        "yt-dlp",
        "-f",
        "bestvideo[height<=1080][ext=mp4]+bestaudio[ext=m4a]/best[height<=1080][ext=mp4]/best",
        "--download-sections",
        section,
        "--force-keyframes-at-cuts",
        "-o",
        str(raw_pattern),
        "--no-playlist",
        item["url"],
    ]
    res = subprocess.run(yt_cmd, capture_output=True, text=True)
    if res.returncode != 0:
        print(f"  [ERR]  yt-dlp failed for {item['id']}: {res.stderr.strip()[-250:]}")
        return False

    downloaded = sorted(TEMP_DIR.glob(f"{item['id']}.*"))
    if not downloaded:
        print(f"  [ERR]  No downloaded file found for {item['id']}")
        return False

    src_file = downloaded[0]
    dest.parent.mkdir(parents=True, exist_ok=True)

    ff_cmd = [
        "ffmpeg",
        "-y",
        "-i",
        str(src_file),
        "-t",
        str(duration),
        "-vf",
        "scale='min(1280,iw)':-2",
        "-r",
        str(target_fps),
        "-c:v",
        "libx264",
        "-preset",
        "veryfast",
        "-crf",
        "23",
        "-pix_fmt",
        "yuv420p",
        "-movflags",
        "+faststart",
    ]
    if item.get("audioMode", "muted") == "muted":
        ff_cmd.append("-an")
    else:
        ff_cmd.extend(["-c:a", "aac", "-b:a", "128k", "-ar", "48000"])
    ff_cmd.append(str(dest))

    ff_res = subprocess.run(ff_cmd, capture_output=True, text=True)
    try:
        src_file.unlink(missing_ok=True)
    except OSError:
        pass

    if ff_res.returncode != 0:
        print(f"  [ERR]  ffmpeg failed for {item['id']}: {ff_res.stderr.strip()[-250:]}")
        return False

    print(f"  [OK]   {item['filename']} ({dest.stat().st_size // 1024} KB)")
    return True


def main() -> int:
    parser = argparse.ArgumentParser(description="Fetch and optimize media assets for Remotion v4.")
    parser.add_argument("--force", action="store_true", help="Re-download existing files.")
    parser.add_argument("--skip-videos", action="store_true", help="Only fetch photos.")
    args = parser.parse_args()

    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    max_w = int(manifest.get("targetMaxImageWidth", 1920))
    fps = int(manifest.get("targetVideoFps", 30))

    IMAGES_DIR.mkdir(parents=True, exist_ok=True)
    VIDEOS_DIR.mkdir(parents=True, exist_ok=True)

    print(f"Fetching {len(manifest['photos'])} photos (max width {max_w}px)...")
    ok_photos = 0
    for idx, photo in enumerate(manifest["photos"]):
        if download_and_resize_photo(photo, max_w, args.force):
            ok_photos += 1
        if idx < len(manifest["photos"]) - 1:
            time.sleep(1.5)  # Polite delay to avoid Wikimedia 429 rate-limiting

    ok_videos = 0
    if not args.skip_videos:
        print(f"\nFetching {len(manifest['videos'])} video clips ({fps}fps H.264)...")
        for video in manifest["videos"]:
            if download_and_trim_video(video, fps, args.force):
                ok_videos += 1

    if TEMP_DIR.exists():
        shutil.rmtree(TEMP_DIR, ignore_errors=True)

    print(f"\nDone: {ok_photos}/{len(manifest['photos'])} photos, {ok_videos}/{len(manifest['videos'])} videos ready.")
    return 0 if ok_photos == len(manifest["photos"]) else 1


if __name__ == "__main__":
    raise SystemExit(main())
