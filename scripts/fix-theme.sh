#!/usr/bin/env bash
set -e

# Always move to the project root (one level up from scripts/)
cd "$(dirname "$0")/.."

files=(
  "app/demos/salon/page.tsx"
  "app/demos/restaurant/page.tsx"
  "app/demos/cleaning/page.tsx"
)

sed -E -i \
  -e 's/\[#(2B1D14|2A1710|0B2E36)\]/ink/g' \
  -e 's/\[#(F6EFE7|F4E6DC|E6F4F7)\]/paper/g' \
  -e 's/\[#(8B5E3C|7C2D12|0E7490)\]/brand/g' \
  -e 's/\[#E8B34A\]/spark/g' \
  -e 's/\bbg-white\b/bg-surface/g' \
  -e 's/\bbg-bone\b/bg-paper/g' \
  "${files[@]}"

grep -noE "[a-z:-]+\[#[0-9A-Fa-f]{6}\](/[0-9]+)?" "${files[@]}" || echo "no hard-coded colour classes left"
