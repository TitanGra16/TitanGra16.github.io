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

React and TypeScript define the shared page. Vite renders both language versions to static HTML. Navigation and the two geometry projections work without client-side JavaScript. An optional Motion mini module animates the project illustrations when they enter the viewport. The trefoil tilts with the mouse and crossfades between projections once the requested image has decoded. The page skips loading this module when reduced motion is enabled and finishes active animations if the preference changes.

Project descriptions and evidence links live in `src/content.ts`. The two HTML entry points contain localized metadata and social previews. Pushes to `Main` build and publish `dist/` through the existing GitHub Pages workflow.

## Development note

This portfolio was built with substantial AI assistance, particularly for the React/TypeScript implementation and the visual components. The project entries identify my contributions and link to examples of my work.
