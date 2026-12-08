# Little Rubber Duck

A scroll-driven, single-scene React / TypeScript / Vite experience using Three.js, React Three Fiber and Drei. No API keys or backend.

## Local development

Use Node.js **22.12 or later**.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Scroll down to dive; scroll up to reverse. The Pause 3D control switches to a static experience. OS reduced-motion preferences automatically use this fallback.

## Production and deployment

```sh
npm run build
npm run preview
```

Deploy `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages). Build command: `npm run build`; output: `dist`; Node: 22. Point littlerubberduck.com to your hosting provider using its custom-domain instructions. For subdirectory hosting, configure Vite's `base` option.

## Editing the studio

- `src/projects.ts`: central project configuration, founder message, contact email and headshot path. Every project supports a logo, description, status and external URL. Only Live projects with URLs display visit links. Current statuses are intentionally unlaunched placeholders; confirm before publishing.
- `public/founder-placeholder.svg`: replace with a portrait and update the path in the configuration.
- `src/components/Ocean.tsx`: procedural rubber duck, water shaders, bubbles, lighting and camera keyframes. Camera progression is derived directly from scroll and reverses naturally. The founder stamp is mounted on the duck's underside; a readable HTML equivalent is also provided.
- `src/App.tsx`: accessible semantic content and scroll tracking.
- `src/style.css`: responsive editorial layout and reduced-motion styles.

The 3D environment uses locally generated lighting; no model or HDR downloads are needed. Google Fonts is optional: system sans-serif fallbacks are provided if unavailable. Rendering resolution is capped to control GPU cost. WebGL errors fall back to a static duck while the content remains available.

## Before publishing

Replace the founder portrait, confirm the founding year/contact address, and add verified project statuses and URLs. Check on target mobile hardware; animation performance depends on the GPU.
