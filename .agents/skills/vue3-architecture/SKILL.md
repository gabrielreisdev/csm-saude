---
name: vue3-architecture
description: >-
  Use this skill when creating, refactoring, or organizing Vue 3 components,
  composables, views, or routes in this project. Enforces <script setup>,
  Composition API patterns, clean component boundaries, and project conventions.
---

# Vue 3 Architecture

Guidelines for structuring and authoring Vue 3 code in `csm-saude`.

## Project Stack & Conventions

- **Framework:** Vue 3 (`<script setup>`), Vue Router 4, Vite 6 (`@` alias -> `./src`).
- **UI & Styling:** `birus-ui` components, `@lucide/vue` icons, and Tailwind CSS v4 (configured via `@tailwindcss/vite` and `src/style.css`).
- **Language:** Keep user-facing copy in Portuguese (pt-BR) consistent with the site.

## Component Design Rules

1. **Always use `<script setup>`** with Composition API (`ref`, `computed`, `watch`, `onMounted`, `onUnmounted`). Avoid Options API in new code.
2. **Typed/Explicit Props & Emits:** Define `defineProps({...})` with explicit types, defaults, and `required` flags, and declare all emitted events with `defineEmits([...])`.
3. **Single Responsibility:** Keep page views in `src/views/` or `src/pages/` focused on layout and composition; extract reusable UI blocks into `src/components/` and shared stateful logic into `src/composables/use*.js`.
4. **Reuse Before Creating:** Check existing components and `birus-ui` primitives before building custom equivalents. Use `@lucide/vue` for icons instead of inline SVGs unless custom brand artwork is required.
5. **Lifecycle Cleanup:** Always clean up event listeners, `IntersectionObserver`s, and timers inside `onUnmounted` (or `onBeforeUnmount`).
6. **Router Best Practices:** Use named routes and lazy-loaded route components (`() => import('@/...')`) for non-critical pages.

## Verification

- Run `npm run build` to confirm there are no template, import, or bundler errors.
