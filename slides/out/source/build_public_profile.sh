#!/bin/bash
# 会社案内（公開版）を作り、PDFとWeb用のスライド画像（WebP）を出す
set -e
cd "$(dirname "$0")"
SK=$(ls -d /root/.claude/skills/synced/*/pptx | head -1)
F="TB_会社案内_公開版_v1"
WEB="$PWD/../web/company-profile"
NODE_PATH="$PWD/node_modules" node build_public_profile.js
python3 fix_ea_fonts.py "../$F.pptx"
cd ..
python3 "$SK/scripts/office/soffice.py" --headless --convert-to pdf "$F.pptx" >/dev/null 2>&1
rm -rf render_public && mkdir render_public
pdftoppm -png -scale-to-x 1920 -scale-to-y 1080 "$F.pdf" render_public/s
mkdir -p "$WEB/slides" "$WEB/thumbs"
rm -f "$WEB"/slides/*.webp "$WEB"/thumbs/*.webp
python3 - "$WEB" <<'PY'
import sys, glob, os
from PIL import Image
web=sys.argv[1]
for i,f in enumerate(sorted(glob.glob("render_public/s-*.png")),1):
    im=Image.open(f).convert("RGB")
    im.save(f"{web}/slides/s{i:02d}.webp","WEBP",quality=86,method=6)
    im.resize((480,270),Image.LANCZOS).save(f"{web}/thumbs/s{i:02d}.webp","WEBP",quality=80,method=6)
    if i==1: im.resize((1200,675),Image.LANCZOS).save(f"{web}/og-image.jpg","JPEG",quality=86)
print("slides", i)
PY
cp "$F.pdf" "$WEB/TrillionBank_company_profile.pdf"
python3 "$OLDPWD/make_web_viewer.py" "$WEB" && du -sh "$WEB"
