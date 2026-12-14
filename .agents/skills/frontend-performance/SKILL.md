---
name: frontend-performance
description: >-
  Use this skill when optimizing bundle size, Core Web Vitals (LCP, CLS, INP),
  Vite build output, route/component lazy loading, images, fonts, or animations
  in the frontend.
---

# Frontend Performance (Vite + Vue 3)

Procedures and guardrails for keeping `csm-saude` fast and lightweight.

## Core Web Vitals & Loading

1. **LCP (Largest Contentful Paint):**
   - Keep above-the-fold hero content eager-loaded and avoid hiding initial hero text behind slow JS reveal delays.
   - Preload or prioritize critical hero images (`fetchpriority="high"` when appropriate) and avoid oversized unoptimized assets in `public/` or `src/assets/`.
2. **CLS (Cumulative Layout Shift):**
   - Always reserve space for images, icons, and embeds using explicit `width`/`height` or Tailwind `aspect-*` classes.
   - Ensure web fonts (`Plus Jakarta Sans`, `Inter`) use `font-display: swap` and avoid layout jumps when header height changes (`--header-height`).
3. **INP (Interaction to Next Paint):**
   - Avoid heavy synchronous work inside click/scroll handlers; use passive scroll listeners (`{ passive: true }`) and `IntersectionObserver` instead of scroll-polling.
   - Keep `v-for` lists keyed with stable unique IDs (never array index when items can reorder/filter).

## Vite & Bundle Optimization

1. **Route & Component Code Splitting:**
   - Lazy-load secondary routes in `vue-router` with dynamic `import()`.
   - Use `defineAsyncComponent` for heavy below-the-fold modals, drawers, or charts.
2. **Tree-Shaking:**
   - Import only needed icons from `@lucide/vue` (named imports) and specific utilities rather than wildcard imports.
3. **CSS & Animations:**
   - Animate only compositor-friendly properties (`transform`, `opacity`). Respect `@media (prefers-reduced-motion: reduce)` as already established in `src/style.css`.

## Verification

- Run `npm run build` and inspect the generated chunk sizes in `dist/` to ensure no unexpectedly large vendor or route chunks were introduced.
