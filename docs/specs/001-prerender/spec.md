# 001 — Prerender

- **Status:** Draft

## Purpose
Prove that each route is served as a real HTML page with its own title, before
anything else is built on top. Everything later (i18n, SEO, deploy) depends on this.

## Scope
- Two placeholder routes: Home (`/`) and one inner route (`/projects`).
- Each route sets its own page title.
- Prerender enabled and verified in the production build.

## Acceptance criteria
1. `npm run build` finishes with no errors and no `window is not defined` or
   `document is not defined` messages.
2. The build output has a separate HTML file for each of the two routes.
3. Opening each HTML file as plain text (no JavaScript) shows a different `<title>`.
4. The visible text of each placeholder is present in that HTML, not only added
   by JavaScript in the browser.
5. In the browser, navigating from Home to the inner route works and the title updates.
6. Lint, tests and CI are green.

## Out of scope
Real content, i18n, the XP shell, styling, deploy, locale prefix in URLs.

## Open questions
- `outputMode`: `server` or `static`? Result goes to `docs/decisions/0002-...`.