#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [[ "${SITES_ENV_READY:-}" != "1" ]]; then
  exec "${script_dir}/sites-env.sh" -- "$0" "$@"
fi

vinext="${SITES_PROJECT_ROOT}/node_modules/.bin/vinext"
if [[ ! -x "${vinext}" ]]; then
  echo "vinext is unavailable. Run npm ci before building." >&2
  exit 69
fi

export GITHUB_PAGES=true

echo "Running source lint and archive validation..."
"${SITES_PROJECT_ROOT}/node_modules/.bin/eslint" . --ignore-pattern dist --ignore-pattern .next
node --test "${SITES_PROJECT_ROOT}/tests/archive-data.test.mjs"

echo "Building the static GitHub Pages export..."
"${vinext}" build

touch "${SITES_PROJECT_ROOT}/dist/client/.nojekyll"
"${script_dir}/validate-pages-artifact.sh"
