# Archie Junio — Journal & Portfolio

An exhibition-style personal portfolio and journal built with React, TypeScript, and Vite.

## Features

- **Right-to-left horizontal scroll** on desktop/landscape with smooth inertia, drag-to-pan, keyboard navigation, and viewport-adaptive landing layout
- **Aspect-ratio vertical mode** (`width / height < 1.05`) that switches seamlessly to top-down vertical scrolling with 90°-rotated hand artwork for portrait/mobile devices
- **Layered parallax** on the landing hero and standalone hand illustrations
- **Interactive exhibits & journal entries**:
  - **UPsolve** (`https://www.upsolve.study/`)
  - **Jane Street SEE ’26 — SWE Track** (`#/jane-street` staggered Polaroid photo journal with lightbox)
  - **Selected Works, Experience & Honors** (`#/work/:slug` editorial detail pages)
- **Expanding Resume Tab** with downloadable PDF (`public/Archie_Junio_Resume.pdf`)

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```
