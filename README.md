# Zakaria Laksyar · Developer portfolio

A responsive portfolio built with React, Vite, and Tailwind CSS. It features projects from [Zakaria’s GitHub profile](https://github.com/zakaria-laksyar), a project filter, education, technical skills, and contact links. The site can be hosted as static files.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. To test the production version, run `npm run build` followed by `npm run preview`. The production files are in `dist/`.

## Deployment

GitHub Actions builds and publishes the site to [GitHub Pages](https://zakaria-laksyar.github.io/portfolio/) after pushes to `main`.

## Update the portfolio

- Edit `src/portfolio.js` to update the profile, contact links, technical skills, or project details.
- Edit `src/ProjectPreview.jsx` to update the project diagrams and illustrations. Project links use the `project` query parameter, for example `?project=ordex`.
- Theme colors and reusable Tailwind utilities are defined in `src/styles.css`.

## Artwork

The built-in image generator created `src/assets/cobalt-assembly.webp` from this prompt.

> Use case: product-mockup. Asset type: hero artwork for an editorial software engineer portfolio with white typography layout beside it. Wide editorial studio product photograph of a single sculptural monogram-like object made of four precisely stacked interlocking rectangular aluminum frames, oriented on the diagonal at a three-quarter angle, like modular hardware architecture. Solid electric cobalt seamless studio floor and backdrop, subtle cobalt tonal gradient, brushed silver surfaces with crisp strong specular edges, one hard daylight source from the upper left, strong graphic cast shadow, high-end design magazine photography. Centered vertically and horizontally, fill about 68 percent of the frame, enough crop-safe cobalt space all around. Landscape 4:3 composition. Avoid computer equipment, screens, wires, people, busy patterns, logos, numbers, letters, and text.
