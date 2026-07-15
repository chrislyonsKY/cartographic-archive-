<div align="center">

# The Cartographic Archive

An immersive, source-backed history of mapmaking—from early clay tablets to modern GIS.

[![Live Site](https://img.shields.io/badge/Live_Site-Explore_the_Archive-5BD6E6?style=for-the-badge&labelColor=07131C)](https://cartographic-archive.kygeodude.chatgpt.site)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-Published-222222?style=for-the-badge&logo=github&logoColor=white)](https://chrislyonsky.github.io/cartographic-archive-/)
![Vite](https://img.shields.io/badge/Vite-8.0.13-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-19.2.6-61DAFB?style=for-the-badge&logo=react&logoColor=07131C)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.2.1-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-D8C9A6?style=for-the-badge&labelColor=07131C)](LICENSE)

[Explore the live archive](https://cartographic-archive.kygeodude.chatgpt.site)

</div>

## About

The Cartographic Archive is a single-page visual exhibition tracing nearly five
millennia of cartographic history. It presents maps as technologies of memory,
measurement, navigation, argument, and analysis—not merely as geographic
illustrations.

The experience moves through five chapters:

1. **Origins** — land measurement, cosmology, and the earliest surviving maps
2. **Manuscript** — geographic scholarship across medieval cultures
3. **Exploration** — printing, projection, navigation, and empire
4. **Survey** — triangulation, contour mapping, and thematic cartography
5. **Digital** — remote sensing, spatial databases, and modern GIS

## Highlights

- 13 real historical and modern map images from publicly accessible collections
- Public-domain and open-license source records for every exhibit
- Locally bundled, optimized WebP assets with no fragile runtime image hotlinks
- Interactive object-story dialogs with keyboard support
- Mercator-to-Blue-Marble comparison control
- Modern GIS milestone timeline
- Responsive museum-style presentation with reduced-motion support
- Automated build test that fails if any exhibit image is missing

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

Run the full build and asset test suite:

```bash
npm test
```

Create the repository-path-aware static export used by GitHub Pages:

```bash
npm run build:pages
```

## GitHub Pages

The workflow in [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml)
builds and deploys the static site whenever `main` changes. Before the first
deployment, open the repository's **Settings → Pages** screen and choose
**GitHub Actions** as the publishing source.

## Map imagery and attribution

The optimized map files in [`public/maps`](public/maps) are local derivatives
of publicly accessible scans from Wikimedia Commons, the British Museum, the
Library of Congress, the U.S. Geological Survey, and NASA. Each exhibit links
to its canonical image or collection record and displays its applicable rights
statement.

See [`public/maps/README.md`](public/maps/README.md) for the asset manifest.
The repository's MIT license covers the original site software and
documentation; third-party and public-domain map images retain their respective
rights and attribution requirements.

## License

Original software and documentation are available under the [MIT License](LICENSE).
