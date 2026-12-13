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

The built-in ImageGen tool edited Zakaria’s public LinkedIn photo and created five illustrative project covers.

### Headshot

`src/assets/zakaria-headshot.jpg`

> Use case: identity-preserve. Edit the supplied photograph into a realistic professional headshot for the same person. Input image 1 is the edit target and the sole identity reference. Preserve the person's exact face, age, natural skin tone, eye shape and gaze, nose, lips, facial proportions, slight smile, hairstyle, hairline, moustache, and small goatee. Do not reconstruct, beautify, reshape, age, or change any facial features. Replace the logo T-shirt with a clean charcoal blazer over a plain black open-collar shirt, no tie. Use soft balanced studio lighting that brings out both sides of the original face and a solid matte dark-charcoal backdrop with no visible gradient, patterns, or props. Straighten the crop to a clean square shoulders-up composition, with natural skin texture and breathing room around the top of the hair. Preserve the direct, approachable expression. No logos, retouching artifacts, text, watermark, or framing border.

The portfolio displays the original headshot with its charcoal backdrop. A transparent ImageGen variant is available at `src/assets/zakaria-headshot-cutout.webp`.

> Use case: background-extraction. Input image 1 is the edit target. Remove only the dark charcoal backdrop from this exact professional headshot so the background is genuinely transparent with an alpha channel. Preserve the original person and every foreground detail exactly, including the face, hair shape and fine strands, hairline, expression, skin texture, lighting, facial hair, black shirt, charcoal jacket, shoulder edges, size, placement, and the existing square crop. Keep the original photograph's pixels in the opaque foreground. Do not redraw, retouch, relight, change, or reposition the person. The area outside the hair and shoulders must be fully transparent, with clean natural antialiased edges and no gray halo, painted background, border, or shadow.

### Ordex

`src/assets/ordex-red.webp`

> Use case: lighting-weather. Regrade the supplied photograph of a restaurant kitchen pass into a black-and-red editorial project cover. Keep the plating, counter, lamp, and abstract order display in their positions. Change the purple and amber highlights to crimson and neutral white, with charcoal steel and naturally neutral grays for the rest; only red carries saturation. Wide landscape, high contrast, black shadows, and clear food and tablet silhouette. No new words, branding, people, or added objects.

### Webserv

`src/assets/webserv-cover.webp`

> Use case: photorealistic-natural. Editorial cover photo for an educational HTTP web-server project. A shallow three-quarter view into a dark server rack with angular black network equipment, two sweeping vivid red Ethernet patch leads in the center, and a neat line of tiny red activity LEDs. Charcoal metal, neutral silver highlights and black shadows; red is the only saturated color. Sharp industrial details, premium technology editorial photography, balanced landscape 3:2 composition safe for a wider crop. No visible people, logos, text, or watermark.

### Minishell

`src/assets/minishell-cover.webp`

> Use case: photorealistic-natural. Editorial cover photo for a C command-shell project. A matte black open laptop showing a restrained terminal window with abstract short neutral gray and red monospace-like rows, a few red backlit keys, photographed close at a low diagonal from the front left. Black studio setting with defined graphite surfaces and neutral reflections; red is the only saturated color. Strong composition, horizontal 3:2 safe for wide crop. No readable branding, people, or watermark.

### Inception

`src/assets/inception-cover.webp`

> Use case: product-mockup. Industrial concept photograph for a Docker Compose portfolio project. Three thin modular black server enclosures neatly stacked on a black studio table, with crisp machined charcoal surfaces and a slim red status strip on each unit. Shot from a centered three-quarter angle, balanced and tactile, with neutral gray highlights against solid black, red as the only saturated tone. Landscape 3:2, crop-safe centered subject. No words, brands, stamps, or watermark.

### cub3D

`src/assets/cub3d-red.webp`

> Use case: lighting-weather. Recolor the supplied original low-resolution raycast-inspired maze illustration for a black-and-red software portfolio. Preserve corridor geometry, original textures, center vanishing point, low-resolution dither, and right-side opening. Use black and neutral charcoal for the stone and bright blood-red light at the doorway, with restrained deep red reflections on the ground. Remove purple and amber hues. Wide landscape. No added game assets, text, logos, people, or HUD.
