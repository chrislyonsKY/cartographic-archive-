#!/usr/bin/env bash
set -euo pipefail

project_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
output_dir="${project_root}/public/maps"
work_dir="$(mktemp -d)"
trap 'rm -rf "${work_dir}"' EXIT

command -v curl >/dev/null || { echo "curl is required" >&2; exit 69; }
command -v convert >/dev/null || { echo "ImageMagick convert is required" >&2; exit 69; }

mkdir -p "${output_dir}"

fetch_map() {
  local slug="$1"
  local width="$2"
  local url="$3"
  local source_file="${work_dir}/${slug}.source"
  local output_file="${output_dir}/${slug}.webp"

  echo "Fetching ${slug}..."
  curl --fail --location --silent --show-error --retry 3 --retry-all-errors \
    --connect-timeout 20 --max-time 180 \
    --user-agent "The Cartographic Archive/1.0 (educational exhibit)" \
    --output "${source_file}" "${url}"

  convert "${source_file}" -auto-orient -resize "${width}x>" -strip \
    -quality 84 -define webp:method=6 "${output_file}"
}

fetch_map "ga-sur" 1400 \
  "https://commons.wikimedia.org/wiki/Special:FilePath/CD-001a-Tablette%20de%20Ga-Sur.jpg?width=1400"
fetch_map "babylonian-world-map" 1200 \
  "https://commons.wikimedia.org/wiki/Special:FilePath/Babylonian%20Map%20of%20the%20World%2C%20700-500%20BC.jpg?width=1200"
fetch_map "peutinger-table" 3200 \
  "https://commons.wikimedia.org/wiki/Special:FilePath/TabulaPeutingeriana.jpg?width=3200"
fetch_map "tabula-rogeriana" 1900 \
  "https://commons.wikimedia.org/wiki/Special:FilePath/TabulaRogeriana.jpg?width=1900"
fetch_map "fra-mauro" 1800 \
  "https://commons.wikimedia.org/wiki/Special:FilePath/FraMauroDetailedMap.jpg?width=1800"
fetch_map "waldseemuller" 2000 \
  "https://commons.wikimedia.org/wiki/Special:FilePath/Waldseemuller%20map%2C%20complete%20100%25.jpg?width=2000"
fetch_map "mercator-1569" 2000 \
  "https://commons.wikimedia.org/wiki/Special:FilePath/Mercator%201569.png?width=2000"
fetch_map "blaeu-1649" 2400 \
  "https://commons.wikimedia.org/wiki/Special:FilePath/Wilhelm%20Blaeu%20-%20Map%20of%20the%20World%201649.jpg?width=2400"
fetch_map "snow-cholera" 1400 \
  "https://commons.wikimedia.org/wiki/Special:FilePath/Snow-cholera-map-1.jpg?width=1400"
fetch_map "minard-1869" 2200 \
  "https://commons.wikimedia.org/wiki/Special:FilePath/Minard.png?width=2200"
fetch_map "helena-1899" 1600 \
  "https://commons.wikimedia.org/wiki/Special:FilePath/Map%20of%20Helena%2C%20Montana%20%281899%29.jpg?width=1600"
fetch_map "landsat-dallas-1972" 1600 \
  "https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/s3fs-public/styles/masonry/public/media/images/L1_028037_19720725_B654_dallas_ftworth_0.jpg?itok=TN4jACER"
fetch_map "blue-marble-2002" 1800 \
  "https://assets.science.nasa.gov/dynamicimage/assets/science/esd/eo/content-feature/bluemarble/images/globe_west_2048.jpg?crop=faces%2Cfocalpoint&fit=clip&h=2048&w=2048"

echo "Map assets written to ${output_dir}."
