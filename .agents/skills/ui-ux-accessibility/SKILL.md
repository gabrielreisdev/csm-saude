---
name: ui-ux-accessibility
description: >-
  Use this skill when building or reviewing UI components, forms, navigation,
  modals, contrast, keyboard navigation, ARIA attributes, or responsive layouts.
  Ensures WCAG accessibility and polished UX.
---

# UI/UX & Accessibility (a11y)

Standards for accessible, responsive, and user-friendly interfaces in `csm-saude`.

## Semantic HTML & Landmarks

1. Use proper landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) and a single `<h1>` per page with a logical heading hierarchy (`h1` -> `h2` -> `h3`).
2. Use `<button type="button">` for actions and `<a href>` / `<router-link>` for navigation—never attach click handlers to `<div>` or `<span>` without full keyboard/role support.

## Keyboard, Focus & ARIA

1. **Visible Focus:** Never remove focus outlines (`outline-none`) without providing a clear `focus-visible:ring-*` replacement.
2. **Interactive Controls:**
   - Icon-only buttons must have an explicit `aria-label` in Portuguese.
   - Decorative icons must have `aria-hidden="true"`.
   - Toggles, accordions, and mobile menus must manage `aria-expanded` and `aria-controls` accurately.
   - Modals/drawers must trap or manage focus, close on `Escape`, and restore focus to the trigger element.
3. **Scroll & Anchor Navigation:** Account for the fixed header offset (`--header-height` / `scroll-margin-top` in `src/style.css`) when linking to page sections.

## Forms, States & Motion

1. Every form input must have an associated `<label>` (or `aria-label` when visually hidden), clear validation feedback (`aria-invalid`, `aria-describedby`), and disabled/loading states on submit buttons.
2. Provide clear **loading**, **empty**, and **error** states for async UI.
3. Respect `prefers-reduced-motion: reduce` for transitions and `[data-reveal]` animations.
4. Maintain WCAG AA color contrast (at least 4.5:1 for normal text, 3:1 for large text/UI components) against `#FFFFFF` and `#F6F9FC` surfaces.
