#!/usr/bin/env python3
"""Fails when a screenshot on the site would look soft or grainy.

Run before every commit that touches assets/ or a page (no dependencies):

    python3 scripts/check-images.py

Rules, for every image file under assets/ and every <img>/<video poster> on a page:

- Lossless only: PNG, or WebP in its lossless form (VP8L). JPEG, GIF and lossy
  WebP (VP8) are refused: their compression smears text.
- Honest size: an <img> with a width attribute must say the file's real width.
- Sharp on Retina: the file must be at least 2x the widest it is ever shown, in
  CSS pixels. The widths come from the page's layout (WIDE below); an <img> can
  say its own with data-css-width="N" when it's shown smaller.

Make screenshots with `noaam snap` or `screencapture -l <window>` on a Retina
display (native 2x), keep them at that size or crop them, never scale them by an
uneven factor, and encode with:

    cwebp -lossless -z 9 -exact -metadata icc shot.png -o shot.webp
"""
import pathlib
import re
import struct
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
# The widest a content image is shown, in CSS pixels, per page kind.
WIDE = {"index.html": 1160, "_posts": 950, "docs": 760, "blog": 950}
IMAGE = {".png", ".webp", ".jpg", ".jpeg", ".gif"}


def size_and_kind(path):
    data = path.read_bytes()[:64]
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        w, h = struct.unpack(">II", data[16:24])
        return w, h, "png"
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        chunk = data[12:16]
        if chunk == b"VP8L":
            b = data[21:25]
            w = 1 + (((b[1] & 0x3F) << 8) | b[0])
            h = 1 + (((b[3] & 0xF) << 10) | (b[2] << 2) | ((b[1] & 0xC0) >> 6))
            return w, h, "webp-lossless"
        if chunk == b"VP8X":
            w = 1 + int.from_bytes(data[24:27], "little")
            h = 1 + int.from_bytes(data[27:30], "little")
            whole = path.read_bytes()
            return w, h, "webp-lossless" if b"VP8L" in whole and b"VP8 " not in whole else "webp-lossy"
        if chunk == b"VP8 ":
            w, h = struct.unpack("<HH", data[26:30])
            return w & 0x3FFF, h & 0x3FFF, "webp-lossy"
    if data[:3] == b"\xff\xd8\xff":
        return None, None, "jpeg"
    if data[:3] == b"GIF":
        return None, None, "gif"
    return None, None, "unknown"


def page_width(page):
    rel = page.relative_to(ROOT).as_posix()
    for key, width in WIDE.items():
        if rel == key or rel.startswith(key + "/"):
            return width
    return 760


problems = []
for path in sorted((ROOT / "assets").rglob("*")):
    if path.suffix.lower() in IMAGE:
        _, _, kind = size_and_kind(path)
        if kind not in ("png", "webp-lossless"):
            problems.append(f"{path.relative_to(ROOT)}: {kind}; use PNG or lossless WebP")

tag = re.compile(r"<(?:img|video)\b[^>]*>", re.S)
attr = lambda name, text: (re.search(rf'(?<![\w-]){name}="([^"]*)"', text) or [None, None])[1]
for page in sorted(list(ROOT.glob("*.html")) + list(ROOT.glob("_posts/*.md")) + list(ROOT.glob("docs/*.md")) + list(ROOT.glob("blog/*"))):
    if page.is_dir():
        continue
    for t in tag.findall(page.read_text()):
        src = attr("poster", t) or attr("src", t)
        if not src or src.endswith(".mp4"):
            continue
        src = re.sub(r"\{\{\s*'([^']+)'.*?\}\}", r"\1", src).lstrip("/")
        file = ROOT / src
        if file.suffix.lower() not in IMAGE or not file.exists():
            continue
        w, _, _ = size_and_kind(file)
        if w is None:
            continue
        declared = attr("width", t)
        css = attr("data-css-width", t)
        if t.startswith("<img") and declared and int(declared) != w and not css:
            # A width attribute that isn't the file's width is a display width.
            css = declared
        elif t.startswith("<img") and declared and int(declared) != w:
            problems.append(f"{page.relative_to(ROOT)}: {src} says width={declared}, the file is {w}")
        shown = int(css) if css else page_width(page)
        if w < 2 * shown:
            problems.append(f"{page.relative_to(ROOT)}: {src} is {w}px, shown up to {shown}px: needs at least {2 * shown}px")

if problems:
    print("\n".join(problems))
    sys.exit(1)
print("images ok")
