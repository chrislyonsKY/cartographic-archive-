#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [[ "${SITES_ENV_READY:-}" != "1" ]]; then
  exec "${script_dir}/sites-env.sh" -- "$0" "$@"
fi

client="${SITES_PROJECT_ROOT}/dist/client"
index="${client}/index.html"
base_path="/cartographic-archive-/"

[[ -f "${index}" ]] || {
  echo "Missing GitHub Pages entry: dist/client/index.html" >&2
  exit 66
}
[[ -f "${client}/.nojekyll" ]] || {
  echo "Missing GitHub Pages .nojekyll marker" >&2
  exit 66
}

for map in "${SITES_PROJECT_ROOT}"/public/maps/*.webp; do
  [[ -s "${client}/maps/${map##*/}" ]] || {
    echo "Missing exported map asset: ${map##*/}" >&2
    exit 66
  }
done

node --input-type=module - "${index}" "${base_path}" <<'NODE'
import { readFile } from "node:fs/promises";

const [indexPath, basePath] = process.argv.slice(2);
const html = await readFile(indexPath, "utf8");

for (const attribute of html.matchAll(/(?:src|href)=["'](\/[^"'#?]+)["']/g)) {
  const url = attribute[1];
  if (!url.startsWith(basePath)) {
    throw new Error(`root-relative asset escaped the Pages base path: ${url}`);
  }
}

if (!html.includes(`${basePath}maps/waldseemuller.webp`)) {
  throw new Error("featured map does not use the GitHub Pages base path");
}

const requiredRoutes = [
  "methodology/index.html",
  "archive/ga-sur-tablet/index.html",
  "archive/waldseemuller-1507/index.html",
  "archive/nasa-blue-marble-2002/index.html",
];

const { stat } = await import("node:fs/promises");
for (const route of requiredRoutes) {
  await stat(new URL(route, new URL(`file://${indexPath.replace(/index\\.html$/, "")}`)));
}
NODE

echo "Validated GitHub Pages artifact at dist/client."
