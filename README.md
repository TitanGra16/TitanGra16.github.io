# Giuseppe Maglione — Portfolio

[Italiano](https://titangra16.github.io/) · [English](https://titangra16.github.io/en/)

My personal portfolio presents my Computer Science studies at the University of L’Aquila and my work on backend development, relational databases and developer tools. Project entries link to source code, a specific contribution or a working demonstration.

## Development

Use Node.js 22 and install the locked dependencies.

```sh
npm ci
npm run dev
```

Open `/` for Italian or `/en/` for English. To check types, build both pages and preview the production output locally, run:

```sh
npm run build
npm run preview
```

## The pixel scene

React and TypeScript define the shared page. Vite renders both language versions to static HTML. The navigation, project links and both trefoil projections work without JavaScript.

- Click or focus the developer and press Enter to cycle through his lines. Tap the moon for a meteor shower or the rose window of Santa Maria di Collemaggio to see the local time in L’Aquila.
- The speaker enables short Web Audio effects for the current page. Sound starts off.
- On load, a pixel intro plays (boot screen, ordered-dither pixel dissolve, landscape resolving from coarse blocks, stepped entrance of the hero). Click, key press or scroll skips it. It lives in `src/pixel-intro.ts` and is switched on by an inline script in each HTML head only when motion is allowed.
- The CSS animations and optional Motion mini effects respect reduced motion. The trefoil in the profile section keeps its native radio controls and loads the plan view on demand.

The interactive scene uses a 2:1 frame. When changing `public/gran-sasso.webp`, keep the buttons in `src/components/Scene.tsx` aligned using percentage positions in `src/styles.css`. The landscape and four project covers are original AI-generated illustrations. Jersey 10 and Space Grotesk are bundled locally via Fontsource. The OFL licenses ship in `public/`.

Project descriptions and evidence links live in `src/content.ts`. The two HTML entry points contain localized metadata and social previews. Pushes to `Main` build and publish `dist/` through the existing GitHub Pages workflow.

## Development note

This portfolio was built with substantial AI assistance, particularly for the React/TypeScript implementation and the visual components. The project entries identify my contributions and link to examples of my work.
