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

The built-in image generator created the workstation artwork and the two project illustrations. The project visuals depict the context of each project.

### Violet developer workstation

`src/assets/violet-workstation.webp`

> Use case: edit-recolor. Edit the supplied transparent developer workstation hero cutout. Preserve the over-the-shoulder composition, indistinct identity, pose, camera angle, monitors, keyboard, desk, and genuine transparent background. Change the green rim lighting, screen graphics, and tinted reflections to controlled ultraviolet, cool violet, and soft lilac. Make the overshirt deep charcoal with subtle violet edge lighting. Retain realistic skin and shadows, with a polished cinematic charcoal-and-violet finish. Keep all subject edges inside a landscape 4:3 frame. No logos, new text, or added objects.

### Ordex restaurant operations

`src/assets/ordex-kitchen.webp`

> Use case: photorealistic-natural. Wide editorial hero image for a restaurant-ordering software case study. A modern restaurant kitchen pass after dark, seen at counter level. At center-right, a plated dish and a compact upright order display with an abstract, unreadable interface, under a warm pendant and subtle cool violet reflections. Stainless steel and charcoal surfaces, realistic fine textures, depth of field, sleek and atmospheric. Plenty of deep shadow toward the lower left for a small overlay. 3:2 landscape. No people, readable text, logos, watermarks, or branding.

### cub3D maze concept

`src/assets/cub3d-maze.webp`

> Use case: stylized-concept. Wide landscape key art for a student project about a simple C raycasting maze renderer. An original first-person corridor in a minimalist stone maze, authentic early 1990s low-resolution rendering style with dithered coarse textures, flat stone and a strongly centered vanishing point. Cool charcoal walls, a restrained violet ambient glow and small warm light at an offset doorway. Clean geometrical view, original maze scene. 3:2. No HUD, guns, characters, recognizable game textures, text, logos, or watermark.
