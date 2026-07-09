#!/usr/bin/env bash
set -euo pipefail

BASE="https://images.squarespace-cdn.com/content/v1/69b70f557e6004391bce96e9"
OUT="public/images"

mkdir -p "$OUT"

download() {
  local name="$1"
  local path="$2"
  local dest="$OUT/$name"
  if [[ ! -f "$dest" ]]; then
    echo "Downloading $name..."
    curl -fsSL "$BASE/$path" -o "$dest"
  else
    echo "Skipping $name (exists)"
  fi
}

# Logo — Squarespace serves WebP with a baked-in black background; convert to transparent PNG
if [[ ! -f "$OUT/logo.png" ]]; then
  echo "Downloading logo..."
  curl -fsSL "$BASE/532cbf60-e204-4505-b948-93bdbb45bead/LPM+White+Logo.png?format=1500w" -o "$OUT/logo-source.webp"
  if command -v magick >/dev/null 2>&1; then
    echo "Creating transparent logo.png..."
    magick "$OUT/logo-source.webp" -alpha off \
      \( "$OUT/logo-source.webp" -alpha off -colorspace gray \) \
      -compose CopyOpacity -composite \
      -trim +repage \
      PNG32:"$OUT/logo.png"
    rm -f "$OUT/logo-source.webp"
  else
    mv "$OUT/logo-source.webp" "$OUT/logo.png"
    echo "Warning: ImageMagick not found — logo may retain black background"
  fi
else
  echo "Skipping logo.png (exists)"
fi

download "website-background.png" "5eddde92-9c6b-41b4-ad3f-ae30ac0b1d06/website+background.png?format=1500w"
download "four-pillars.png" "3a554b97-a5a9-45d3-9ccb-7480bb9d1472/4+Pillars.png?format=1000w"
download "creed.png" "f6b41c18-b1de-4131-9004-961eb61a1116/Creed.png?format=750w"
download "covenant.png" "8c3644aa-796b-47b8-bb1c-5cc4b9ed903e/Covenant.png?format=750w"
download "coin.png" "73ef4def-072f-4ac7-b987-8048f824c0a9/Coin.png?format=750w"
download "your-journey.png" "cbe51968-721e-4cef-ac7b-818e3e2bcadd/Your+Journey.png?format=1000w"
download "coffee-hero.png" "31fcd3f6-9333-4e3a-ba6c-346f874c29d8/Website+Pic.png?format=1500w"
download "courage-roast.png" "656c6d21-3791-439e-9091-684c676f5d75/Courage+Roast+Bag+Front.png?format=750w"
download "discipline-roast.png" "3358214e-ad38-4c78-80f2-601cdf54dc52/Discipline+Roast+Bag+Front.png?format=750w"
download "faith-roast.png" "bc6ebf51-80ec-4b31-a2e2-bef4627d03dd/Faith+Roast+Bag+Front.png?format=750w"
download "integrity-roast.png" "cea62c50-3d66-4d8a-89ba-94f093f554ee/Integrity+Roast+Bag+Front.png?format=750w"
download "get-involved-1.png" "cb600db6-abc5-47b9-b5c1-b91bf643a167/ChatGPT+Image+May+7%2C+2026%2C+09_04_19+AM.png?format=1500w"
download "get-involved-2.png" "18a183d9-0a7d-4135-b833-aef28b6857bc/ChatGPT+Image+May+7%2C+2026%2C+09_12_55+AM.png?format=1500w"
download "field-guide.png" "0bd5927b-0f85-4481-ad1f-e7cf72c52035/Field+Guide+Front+Cover.png?format=750w"
download "fathers-guidebook.png" "f40537f1-7d33-4a96-a7b6-be769308b5e8/Fathers+Guidebook+Front+Cover.png?format=750w"
download "sons-guidebook.png" "75b244f0-7f20-4802-84fe-1441e4059578/Sons+Guidebook+Cover+Front.png?format=750w"
download "field-companion.png" "e4387d82-fa60-44c4-a2c7-53ece2925ba5/FC.png?format=750w"

echo "Done. $(ls -1 "$OUT" | wc -l | tr -d ' ') images in $OUT"
