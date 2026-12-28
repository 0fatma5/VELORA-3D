# VELORA 3D — Interactive Fragrance Showcase

An original luxury fragrance concept designed and developed by **Fatma ElZahraa Ahmed**. An interactive product landing page built around a real-time, procedural 3D perfume bottle.

**[Live demo](https://velora-3d-two.vercel.app/)**

![Desktop preview of VELORA 3D](docs/desktop.jpg)

## Features

- Interactive 3D perfume bottle with drag-to-rotate and reset controls.
- Three fragrance variants with animated liquid color, custom bottle labels, and scent notes.
- Cinematic 3D storytelling across naturally scrolling sections: the perfume bottle starts fully closed, the crown lifts in the ritual section, scent-note particles bloom, and the collection offers a closed customizable bottle.
- Fragrance-specific scene lighting, fluid color transitions, contextual scent notes, and one shared 3D renderer across separate sections on desktop and mobile.
- Smooth introductory motion with reduced-motion preference support.
- Full-screen, centered cinematic composition across three actual page sections, with an integrated fragrance selector.
- Procedural geometry and materials; no external 3D model downloads.

## Technology

TypeScript · Three.js · Vite · CSS · Vercel

## Run locally

Requires Node.js 20.19+ or 22.12+ (Node.js 24 recommended).

```bash
npm ci
npm run dev
```

To create and preview the production build:

```bash
npm run build
npm run preview
```

## Scroll experience

![Scroll-driven fragrance reveal](docs/scroll.jpg)

![Natural scroll between separate sections](docs/section-transition.jpg)

![Full-screen fragrance selection](docs/collection.jpg)

## Mobile preview

<img src="docs/mobile.jpg" alt="VELORA 3D mobile preview" width="320"> <img src="docs/mobile-scroll.jpg" alt="VELORA 3D mobile scroll experience" width="320">

## Author

**Fatma ElZahraa Ahmed** — [GitHub](https://github.com/0fatma5)

This is an independent frontend portfolio concept, not an actual fragrance store.
