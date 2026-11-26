#!/usr/bin/env bash
# Builds the web-ready profile photo files from a large original.
#
#   scripts/optimize-photo.sh [path/to/original.(png|jpg)]
#
# Outputs (committed, served from public/images/):
#   profile-192.webp, profile-384.webp, profile-640.webp  → hero photo (srcset)
#   profile-og.jpg                                         → embedded in the Open Graph card
# The sizes must match `images.imageSizes` + `images.deviceSizes` in next.config.ts.
#
# Needs `cwebp` (brew install webp) and macOS `sips`. The original stays in
# assets/ (git-ignored) so the large file is never deployed.
set -euo pipefail

src="${1:-assets/profile-original.png}"
out="public/images"
mkdir -p "$out"

for w in 192 384 640; do
  cwebp -quiet -q 82 -m 6 -resize "$w" 0 "$src" -o "$out/profile-$w.webp"
done
sips -s format jpeg -s formatOptions 82 -Z 400 "$src" --out "$out/profile-og.jpg" >/dev/null

ls -lh "$out"/profile-*
