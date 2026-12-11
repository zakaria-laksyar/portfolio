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

The built-in image generator created `src/assets/retro-terminal.webp` from this prompt.

> Use case: product-mockup. Asset type: hero artwork for a refined full-stack developer portfolio. In a pitch-dark charcoal studio with a faint fine graphite grid wall, show a handsome charcoal late-1980s CRT desktop computer with a chunky keyboard, viewed from the front at a slight three-quarter angle, with the right side of the computer visible. The large monitor screen displays a precise acid-lime green wireframe torus, with a few muted tiny green terminal indicators. Subtle chartreuse light emanates from the monitor and illuminates the keys and tabletop on its left. Premium cinematic editorial product photography, crisp dark matte metal and plastic, film grain, distinctive silhouette, deep black shadows with visible edges. Compose subject centered and entirely inside the frame, keyboard fully visible, with 12 percent breathing room all around. Landscape 4:3 composition, edge-to-edge dark graphite, no people, no logo, no watermark, no readable letters or overlays.
