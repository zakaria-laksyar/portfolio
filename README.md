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

## Design and artwork

The layout draws on [Orbiq Studio’s landing-page concept](https://dribbble.com/shots/27146268-Marketing-Agency-Website-Landing-Page).

The built-in image generator created `src/assets/developer-workstation.webp` from this prompt.

> Use case: photorealistic-natural. Asset type: transparent hero cutout for a dark software developer portfolio. Original cinematic photograph of a software developer seated at a compact workstation, viewed from a three-quarter rear angle, with face hidden. Subject framed from the waist up, dark olive overshirt, with two slim widescreen monitors angled to face them. Main monitor shows abstract thin lime-green code-like lines with no readable words, second screen subdued. Matte black desk and compact keyboard at the bottom of frame. Strong soft lime rim lighting around the shoulder and monitor edges with warm natural neutral shadows, detailed studio photography. A cohesive isolated vignette, all subject edges and desk visible inside frame, landscape 4:3 framing with small transparent safety margins. Transparent background outside the subject and desk. No wall or environment, no logos, no watermarks, no recognizable identity, no extra objects.
