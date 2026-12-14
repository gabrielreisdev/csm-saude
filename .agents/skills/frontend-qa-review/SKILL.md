---
name: frontend-qa-review
description: >-
  Use this skill when reviewing frontend changes, verifying responsive layouts,
  checking for regressions, or running build and browser QA checks before
  finishing a frontend task.
---

# Frontend QA & Review

Checklist to verify frontend changes in `csm-saude` before considering work complete.

## Code & Build Verification

1. **Production Build:** Run `npm run build` and confirm it exits with code 0 and no warnings/errors about missing imports or invalid CSS/Tailwind layers.
2. **Tailwind v4 & `birus-ui` Compatibility:**
   - Verify `src/style.css` layer order (`@layer theme, base, birus, components, utilities;`) is preserved and custom overrides do not break `birus-ui` components (e.g., `BirusSwitch`).
   - Check that no dead classes, unused imports, or `console.log` debug statements remain.

## Functional & Responsive Checklist

1. **Breakpoints:** Verify layout on mobile (`375px`), tablet (`768px`), and desktop (`1280px+`)—no horizontal overflow (`overflow-x`), clipped text, or overlapping sticky headers.
2. **Navigation & Routes:** Confirm all header/footer links, anchor scrolls, and `vue-router` routes resolve without 404s or broken states.
3. **Interactive Flows:** Test forms, switches, modals, dropdowns, and mobile menus for expected state transitions, error handling, and keyboard usability (`Tab`, `Enter`, `Escape`).
4. **Console & Network:** When inspecting in a browser, confirm zero uncaught console errors, zero Vue runtime warnings, and no failed asset requests (404/500).
