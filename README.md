# Anatomy Atelier

An interactive 3D anatomy atlas — nine organs you can turn, section and read
about, presented as illustrated specimens rather than clinical renders.

## Prerequisites

- Node.js `>=22.13.0`

## Quick start

```bash
npm install
npm run dev
```

## Commands

- `npm run dev` — start the local development server
- `npm run build` — build the worker bundle with vinext
- `npm run build:next` — plain `next build`, used by the Vercel deployment
- `npm start` — serve the built worker
- `npm test` — build, then assert the rendered HTML
- `npm run lint` — ESLint over the project

## How it fits together

Everything on screen is driven by one data file. [`app/lib/anatomy-data.ts`](app/lib/anatomy-data.ts)
holds all nine organs — copy, accent colour, model path, and hand-authored
hotspot coordinates. Adding an organ means adding an entry there and dropping
its assets in `public/`.

```
app/
  page.tsx                  renders <AnatomyApp />
  components/
    AnatomyApp.tsx          shell: library, info panel, cards, modals
    OrganViewer.tsx         React side of the 3D viewer and its tools
  lib/
    anatomy-data.ts         the nine organs — single source of truth
    three/
      viewer.ts             renderer, camera, lighting, tools, render loop
      loaders.ts            GLB loading, normalisation, LRU cache
      hotspots.ts           in-scene label dots and surface snapping
      dispose.ts            geometry/material/texture teardown
worker/index.ts             Cloudflare worker entry and image optimisation
public/models/*.glb         one model per organ
public/anatomy/<organ>/     thumbnail, illustration, tissue plate, comparison
```

### The viewer

`AnatomyViewer` owns the WebGL scene directly rather than through a React
renderer, so a spinning model costs no React renders. Two things are worth
knowing before changing it:

- **It draws on demand.** The loop only renders when something has actually
  moved, tracked by a `dirty` flag plus a `busyUntil` window for animations. It
  also stops entirely when the viewer scrolls out of view or the tab is hidden.
  Anything that changes the scene must set `dirty`.
- **Organs are normalised into a fixed cube** (`FIT_SIZE`) by their longest
  axis, which is what lets hotspot coordinates in `anatomy-data.ts` mean the
  same thing for every model.

Hotspot dots are sprites inside the scene, not DOM overlays. They are snapped
onto the mesh surface once at load by a single pass over the vertices, filtered
by direction before distance so a dot cannot snap through to the far side.

## Deployment

Two targets are configured:

- **Vercel** — [`vercel.json`](vercel.json) overrides the build to `next build`
- **Cloudflare Workers** — `npm run build` via vinext, with local bindings
  simulated in [`vite.config.ts`](vite.config.ts)

## Assets

3D models live in `public/models/` as `.glb`, decoded with meshopt.
`public/draco/` ships the Draco decoder for models that need it.

Per-organ artwork lives in `public/anatomy/<organ>/` as `thumb`, `organ`,
`microscopic`, `compare` and `location` WebP files. Organs without the painted
set fall back to their accent glyph — see the `illustrated` flag in
`anatomy-data.ts`.
