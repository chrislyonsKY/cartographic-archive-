<div align="center">

# The Cartographic Archive

A source-led digital exhibition tracing how maps became instruments of memory,
navigation, administration, analysis, and computation.

[![Live Site](https://img.shields.io/badge/Live_Site-Explore_the_Archive-5BD6E6?style=for-the-badge&labelColor=07131C)](https://chrislyonsky.github.io/cartographic-archive-/)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-Published-222222?style=for-the-badge&logo be=github&logoColor=white)](https://chrislyonsky.github.io/cartographic-archive-/)
![Vite](https://img.shields.io/badge/Vite-8.0.13-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-19.2.6-61DAFB?style=for-the-badge&logo=react&logoColor=07131C)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.2.1-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-D8C9A6?style=for-the-badge&labelColor=07131C)](LICENSE)

[Explore the public archive on GitHub Pages](https://chrislyonsky.github.io/cartographic-archive-/)

</div>

## Live deployments

- **Public GitHub Pages site:** [chrislyonsky.github.io/cartographic-archive-](https://chrislyonsky.github.io/cartographic-archive-/)
- **Sites deployment:** [cartographic-archive.kygeodude.chatgpt.site](https://cartographic-archive.kygeodude.chatgpt.site)

## About

The Cartographic Archive is a multi-route editorial application covering nearly
five millennia of cartographic practice. Its public collection contains 13
historical objects, a searchable archive, permanent record pages, an honest
side-by-side comparison desk, and a documented source register.

The project deliberately avoids presenting decorative overlays as real GIS.
When objects are compared, the interface states that they are not georeferenced
or normalized to a common scale.

The experience moves through five chapters:

1. **Origins** — land measurement, cosmology, and the earliest surviving maps
2. **Manuscript** — geographic scholarship across medieval cultures
3. **Exploration** — printing, projection, navigation, and empire
4. **Survey** — triangulation, contour mapping, and thematic cartography
5. **Digital** — remote sensing, spatial databases, and modern GIS

## Product features

- 13 real maps and satellite images from publicly accessible collections
- 13 permanent object routes with catalogue metadata and suggested citations
- Search, era and method filters, chronological/title sorting, and grid/index views
- Native full-screen image dialog with zoom, pan, previous/next navigation, and focus return
- Side-by-side comparison desk with explicit interpretive limits
- Methodology page with the complete source and rights register
- Locally bundled, dimensioned WebP assets with no fragile image hotlinks
- Responsive, keyboard-accessible presentation with reduced-motion support
- Sitemap, robots metadata, canonical URLs, and GitHub Pages static export

## Architecture

The codebase separates editorial content, application logic, interactive
features, and routes:

```text
app/
  archive/[slug]/page.tsx   Permanent object records
  methodology/page.tsx     Scope, editorial method, and source register
  page.tsx                 Exhibition index
components/
  archive-explorer.tsx     Search, filters, sorting, and layouts
  compare-workbench.tsx    Side-by-side object comparison
  map-viewer.tsx           Accessible image dialog
content/
  archive.json             Typed collection data and provenance
lib/
  archive.ts               Record types and query helpers
  paths.ts                 Host/base-path-safe URLs
tests/
  archive-data.test.mjs    Content integrity and local asset checks
  rendered-html.test.mjs   Built route and metadata checks
```

Adding an object is primarily a content operation: add one validated record to
[`content/archive.json`](content/archive.json) and its optimized image to
[`public/maps`](public/maps). The archive, chronology, record route, comparison
desk, sitemap, and source register all derive from that one record.

## Technology

- [Vite 8](https://vite.dev/) with [Vinext](https://github.com/cloudflare/vinext)
- [React 19](https://react.dev/) and TypeScript
- [Tailwind CSS 4](https://tailwindcss.com/) plus a custom cartographic design layer
- Cloudflare Workers-compatible production output

## Run locally

Requirements:

- Node.js 22.13 or newer
- npm

```bash
npm ci
npm run dev
```

Create and validate a production build:

```bash
npm run build
```

Run the production gate (lint, build, artifact validation, content tests, and
route tests):

```bash
npm test
```

Create the repository-path-aware static export used by GitHub Pages:

```bash
npm run build:pages
```

## GitHub Pages

The public build is available at
[https://chrislyonsky.github.io/cartographic-archive-/](https://chrislyonsky.github.io/cartographic-archive-/).
The workflow in [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml)
builds, validates, and deploys the static site whenever `main` changes.

## Map imagery and attribution

The optimized map files in [`public/maps`](public/maps) are local derivatives
of publicly accessible scans from Wikimedia Commons, the British Museum, the
Library of Congress, the U.S. Geological Survey, and NASA. Canonical image and
collection links, source labels, rights statements, dimensions, and citations
are maintained in [`content/archive.json`](content/archive.json) and displayed
on every relevant route.

See [`public/maps/README.md`](public/maps/README.md) for the asset manifest.
The repository's MIT license covers the original site software and
documentation; third-party and public-domain map images retain their respective
rights and attribution requirements.

## License

Original software and documentation are available under the [MIT License](LICENSE).
