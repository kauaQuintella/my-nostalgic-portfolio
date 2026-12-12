# PROJECT_CONTEXT.md — Portfolio (content-agnostic base)

> Context file for AI coding agents (Antigravity + Claude).
> Read this before proposing or writing anything. Status tags:
> **[DECIDED]** confirmed by the author · **[PROPOSED]** suggested, not yet confirmed · **[OPEN]** needs the author's decision (ask, don't assume).

**This document describes models, rules and structure only. It contains no personal data and no real portfolio content.** All real content (profile, experiences, projects, skills, texts, links, images) lives in the content files described in section 4 and is provided by the author. **Never hard-code content in components, and never invent content.**

### Revision notes (v2)

What changed from v1, so the author can review quickly:

- **MVP reduced** (section 7): now split into _MVP 0 (architecture validation)_, _MVP 1 (smaller MVP)_ and _MVP 2 / Later_. Advanced CI, MCP, AI review, most skills and the third locale moved out of MVP 1.
- **New section 9: Architecture validation sequence** (checks A1–A8), each with a pass criterion. These run as a vertical slice **before** building the full XP kit and all pages.
- **i18n (section 5):** infrastructure still supports N locales from day one, but MVP 1 ships **pt-BR + en**; **es** becomes the first increment after MVP 1 and doubles as the test of the "add a locale" workflow. _This changes a previous [DECIDED] item and needs the author's confirmation._
- **Content storage (4.3):** proposed change from one file per locale to **one data file per entity with grouped translations**.
- **Hero (3.3):** added the technical contract for the enter transition (layers, state service, SSR safety).
- **Working agreement (8.3):** added the learning rule (author writes the architecture-critical pieces by hand).
- **Current status (new section 0)** and **open decisions (section 11)** updated.

---

## 0. Current status

- The author is a junior developer using this project to learn architecture and to validate spec-driven development. **Priority: understanding what gets built over speed of delivery.**
- An Angular base template exists and builds. **[OPEN]** Verify whether SSR/prerender is enabled in the generated template; this decides the order of checks A1 and A2.
- No real content, no XP kit, no i18n yet.

---

## 1. Purpose

A personal portfolio that showcases the author's work, achievements and skills. Two goals, in this order:

1. **Show the work.** A visitor should quickly understand who the author is, what they have built and what they can do, and be able to open any project with ease, on phone or desktop. Opportunities that come from it are a welcome result, not the framing.
2. **Be a portfolio project itself.** The repository must show clean architecture, good decisions and responsible AI use.

The memorable part is the visual concept; the substance is the content. **Never sacrifice readability or findability of content for visual effects.**

The portfolio is meant to be shared with different audiences, in different countries and languages, so **extensibility and multilingual support are core requirements, not extras.** (MVP 1 ships two languages; the architecture must make adding a third a content-only task.)

---

## 2. Design direction

### 2.1 Aesthetic [DECIDED]

- **Windows XP / early-2000s web look** with a modern, stylish execution (strong composition, polished assets, smooth intentional motion).
- Only a **light Aero touch** (sky, soft glow). Not a full Frutiger Aero / glossy Vista style.
- **Not minimalist.** From the "PETER" reference, take only the _scale and grandeur_ of a huge, immersive first section.
- **One coherent world.** Do not mix eras. The unifying idea: the visitor sees a CRT monitor, goes into its screen, and browses inside an XP-style computer.

### 2.2 References the author provided

- Early-2000s sites: Apple Store/home (2001–2002), 2Advanced Studios, Design Insites, Jimbotron.
- XP / Orkut-style profile page; the "Frutiger Aero" poster (sky, grass, glow).
- Blue "Design Portfolio" layout (big playful title over a sky).
- "portfolio.exe" CRT monitor mockup: CRT on a blue sky with clouds, pixel title, a Warning dialog, a sticky note, cursor, a sticker on the monitor.

### 2.3 Visual vocabulary

- XP window chrome: blue gradient title bars, beige panels, 1px borders, hard shadows (no soft blur), small bevels.
- Pixel-style display font for big titles; XP-era UI text for content (Tahoma / Trebuchet MS style, with fallbacks).
- Small details: sticky note, cursor, dialogs, stickers, clouds.
- Approximate XP Luna colors (starting points, verify visually): window background ≈ `#ECE9D8`, title bar gradient ≈ `#0058EE → #3593FF`, taskbar blue ≈ `#245EDC`.

### 2.4 Legal / asset rules

- XP is inspiration, not a copy. **Do not use Microsoft's logos, the Windows flag, the Internet Explorer logo or the Bliss wallpaper.** Create original icons and a Bliss-_like_ image.
- Orkut is a nostalgic _layout feel_ only. Use the author's own branding, not Orkut's logo or wordmark.
- Any third-party mockup or font must have a license that allows this use.

---

## 3. Site structure

### 3.1 Multi-page, not one long scroll [DECIDED]

Separate pages with hyperlinks between them. Technically still an Angular app, but with **routing + prerendering (SSR/static)**, so each route is a real HTML page with its own title, meta tags and Open Graph image, and navigation is instant.

### 3.2 Page map [PROPOSED]

| Route             | Purpose                                                                                         | Ships in               |
| ----------------- | ----------------------------------------------------------------------------------------------- | ---------------------- |
| `/` Home          | Hero (monitor + profile name/headline + scroll hint), short intro, featured items               | MVP 1                  |
| `/projects`       | All projects, with filters (by experience, tag) and sorting                                     | MVP 1                  |
| `/projects/:slug` | Project detail (case study)                                                                     | MVP 1                  |
| `/about`          | Fuller Orkut-style profile (bio, skills, education, languages)                                  | MVP 1 (simple version) |
| `/contact`        | Contact links and CV download                                                                   | MVP 1                  |
| `*`               | XP-style error dialog (not found)                                                               | MVP 1                  |
| `/experience`     | Experiences as an Explorer-style tree: each experience is a "folder" that contains its projects | MVP 2                  |

Every list must scale to **many items** (filtering, sorting, "featured only" on Home, no layout that breaks at 3 or at 30 items).

### 3.2.1 Layouts [PROPOSED]

Two layouts only:

- **Home layout:** hero layer (monitor) on top of the XP shell.
- **Inner layout:** XP shell only (pages already live "inside the screen").

The XP shell (IE-style window frame, address bar, status bar) is **one shared layout component**. The hero is a visual "lid" over the shell on Home; it is not a separate page and not a separate app.

### 3.3 Hero and enter transition

- Hero: CRT monitor on a blue sky with clouds; the profile's name and headline are **real text** on the screen, read from content data. Art is made by the author in Photoshop as **separate layers** (sky, clouds, monitor frame with transparent screen, sticky note, cursor, stickers).
- **[OPEN — leaning]** How the visitor enters the screen. Leaning option: **one interaction model on all devices** — a click/tap on the dialog's "Yes" button (or on the screen) triggers a **time-based** enter animation (not scrubbed by scroll position). A downward scroll gesture or Enter/Space also triggers the same animation, so users who just scroll are never stuck. Desktop plays the full zoom; mobile plays a lighter transition (short fade or cut). Alternatives under consideration: click-only on desktop with scroll-only on mobile; scroll-driven zoom.
- The enter gate must never block content: the trigger is a real focusable button, there is a visible way to skip, the content stays in the page HTML for SEO (visually covered and `inert` / `aria-hidden` until entered), and users who prefer reduced motion get an instant cut.
- **[DECIDED]** The zoom exists **only on Home**. Other pages already live "inside the screen".
- **[PROPOSED]** Play the intro once per session; skip it on deep links and for users who prefer reduced motion.
- **MVP 1 [PROPOSED]:** static hero image with the enter interaction using a simple transition (fade or cut). The full zoom is a later upgrade (desktop first).
- **Mobile:** needs its own portrait composition (taller sky crop, bigger monitor), a lighter transition than desktop, and real-device testing (mobile browser toolbars cause layout jumps; prefer dynamic viewport units).

#### 3.3.1 Technical contract of the enter transition [PROPOSED]

This is what makes the future zoom an _implementation swap_ instead of a refactor:

- The hero is a `position: fixed` layer over the already-rendered shell. Nothing loads or navigates on enter; the layer is only transformed and faded out.
- The zoom is `transform: scale(N)` with `transform-origin` at the center of the monitor screen, then `opacity` to 0. Only `transform` and `opacity` are animated. CSS transitions or the Web Animations API are enough; no animation library.
- **Screen position** (where the transparent screen sits inside the art) is stored as **CSS custom properties in %** (one place), never as magic numbers in code, so replacing the art means editing one set of variables.
- **State** lives in one small service as a signal: `introState: 'idle' | 'entering' | 'done'`. Everything else only reads it.
- The component/directive exposes only `enter()` and an `entered` event. Its visuals can change (fade → zoom) without touching anything else.
- **SSR safety:** `window`, `sessionStorage` and `matchMedia` are touched only in the browser (`afterNextRender` or a platform check). The server render must show the hero in its `idle` state without errors.
- **Reduced motion:** `prefers-reduced-motion` skips straight to `done`.

### 3.4 Navigation [OPEN — leaning option 1]

1. **Internet Explorer–style window frame (recommended):** title bar with page name, menu row (localized labels, classic XP menu names), toolbar with Back/Forward/Home and page links as icon buttons, an address bar showing the current path, and a status bar (with the language indicator).
2. Windows Explorer style (left task pane + file/folder icons) — natural for `/experience` and `/projects`.
3. Taskbar + Start menu at the bottom.

Leaning: option 1 for primary navigation, a small taskbar with only the language switcher and a clock, and option 2 for the tree views (MVP 2). Rules regardless of choice:

- Real `<nav>` with real links, `aria-current` on the active page, keyboard support. Menus must be proper disclosure menus.
- The fake address bar **displays** the path; it is **not** an editable input. Back/Forward use real router history.
- On mobile, collapse the menu row and some toolbar buttons into a compact menu.
- No fake-window semantics that trap focus.

### 3.5 About page: Orkut-style feel, mapped to portfolio data [PROPOSED]

Profile photo + headline → profile; "communities" → skills/tags; "friends" → projects; "scraps / recados" → contact; testimonials (only real ones) → testimonials; star ratings → skill levels. Use the author's own branding for this section. MVP 1 ships a simple version (bio, skills, education, languages); the full Orkut feel is MVP 2.

---

## 4. Content model (abstract)

Content is **data, not code.** Components render whatever the data contains. Adding, editing or removing any item must **never require changing component code**.

### 4.1 Entities and relationships

```
Profile (exactly 1)
Experience (0..N)  ──contains──▶  Project (0..N per experience)
Project   (0..N)   ── may also exist standalone (no experience)
Skill     (0..N)   ◀── referenced by Projects and Experiences (shared vocabulary)
Education (0..N)
Testimonial (0..N)       Link / Contact (0..N)       Language proficiency (0..N)
```

**Key rule — the Experience → Project hierarchy:**

- An **Experience** is a context of work (freelance, internship, job, research/volunteer lab, leadership role, course, etc.), identified by a `type`.
- An Experience can have **0, 1 or many Projects**. Example shapes: a freelance experience with many projects; a lab experience with a single project; a leadership role with none.
- A **Project** belongs to **at most one** Experience (`experienceId` optional). Projects without an experience are **standalone** (personal/academic) and are grouped under an automatic "standalone" folder in the UI.
- Store the relation **in one direction only** (on the Project) to avoid duplication; the experience's project list is **derived**.
- The UI must handle **0, 1 and N** children without special cases.
- Dates: `end` may be empty for ongoing items; ordering is by `order` first, then by dates.

> The data model includes Experience from the start even though the `/experience` page ships in MVP 2. This keeps `experienceId` valid and avoids a data migration later.

### 4.2 Fields (suggested) [PROPOSED]

Fields are split into **shared** (language-independent) and **translatable** (one value per locale).

| Entity               | Shared fields                                                                                         | Translatable fields                                         |
| -------------------- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Profile              | name, photo, contact/links, headline key                                                              | headline, bio                                               |
| Experience           | `id`, `type`, organization, period (start/end), location, `order`, `visible`                          | role title, summary, highlights                             |
| Project              | `slug`, `experienceId?`, skill ids, links (repo/demo), images, period, `featured`, `order`, `visible` | title, summary, description, role, results, image alt texts |
| Skill                | `id`, category, optional level, icon                                                                  | label (if it differs by language)                           |
| Education            | institution, degree key, period                                                                       | degree/program name, notes                                  |
| Testimonial          | author reference, `visible`                                                                           | quote, author role                                          |
| Language proficiency | language code, level                                                                                  | label                                                       |

Rules:

- Skills are a **shared vocabulary**: projects/experiences reference skill ids so tags stay consistent and can drive filters.
- `visible: false` (or a draft flag) keeps an item in the repo without publishing it.
- Results/metrics fields must be factual and supplied by the author.

### 4.3 Storage layout [PROPOSED — changed in v2]

**Change from v1:** instead of one file per locale per entity, use **one data file per entity** where each translatable field is an object keyed by locale (e.g. `title: { "pt-BR": "...", "en": "..." }`). Reasons: validation is simpler, a missing translation is visible in the same file, and the author never forgets one. Long text may still live in optional per-locale Markdown files next to the data file. This can be revisited later; the typed content service is the only place that knows the format, so changing it later is contained.

```
src/content/
  profile/            profile.json
  experiences/<id>/   experience.json
  projects/<slug>/    project.json (+ optional description.<locale>.md, images/)
  skills/  education/  testimonials/
```

A **validation script** (runs locally and in CI) must fail if: a required field is missing; a `slug` or `id` is duplicated; a reference (`experienceId`, skill id) points to nothing; any **supported locale** is missing for a translatable field; an image has no alt text in some locale.

MVP 1 validation can be a simple script (plain TypeScript, no extra dependencies) covering these five rules. No CMS for now (the separation allows adding one later).

### 4.4 Adding content must be trivial

"Add a project" = create one project folder (data file + images). "Add an experience" = one experience folder. Nothing else changes. Documented in the README. In MVP 1 only the **add a project** workflow is encoded as a skill; the others come later (section 8.2).

---

## 5. Internationalization

- **Architecture [DECIDED]:** i18n infrastructure is built **before** the pages and supports any number of locales. No hard-coded user-facing strings anywhere, from day one.
- **Locales:** target set is **Portuguese (pt-BR), English (en), Spanish (es)**.
  - **[PROPOSED — changes v1] MVP 1 ships pt-BR + en.** **es** is the first increment after MVP 1: adding it must require **only** new translation values (content + UI strings) and a config entry, **no component changes**. This makes it the real-world test of the "add a locale" workflow.
- Translations are **written by the author**, not machine-translated. Humor and tone in the Orkut section are adapted per language, not translated literally.
- **Detection:** use the **browser language**, not geolocation. A saved manual choice always overrides auto-detection.
- **Switcher:** styled like the XP taskbar-tray language indicator (PT / EN / ES); choice is remembered.
- **[OPEN]** Default language when the browser language is not a supported one (suggestion: `en`).
- **[OPEN — decide in check A3, record as a decision]** Locale-prefixed routes (`/pt-BR/projects`) vs. no prefix. Prefixes help sharing and SEO but touch every route and link, so **decide before building pages**; changing it later is expensive.
- **Implementation rules:**
  - Use a runtime i18n approach (Transloco is a candidate; runtime switching is simpler than Angular's compile-time i18n, which builds one bundle per locale). Verify against current docs.
  - Update `<html lang>` when the language changes.
  - Keep text as **real text**, not baked into images. If art contains text, provide one version per locale.
  - Pixel/display fonts must support `ã ç é ñ ¿ ¡` and other accents. **Verified in check A7 before adopting.**
  - Layouts must flex: Portuguese/Spanish are often 20–30% longer than English.
  - Dates, number formats and menu labels (classic XP menu names) are localized.

---

## 6. Architecture

### 6.1 Stack [DECIDED]

- **Angular** (standalone components, signals, built-in control flow, deferred loading, optimized image directive, lazy-loaded routes, prerender/SSR). Verify details against the current Angular docs; do not guess.
- **Strict TypeScript.** No heavy state library; small services are enough.
- Deployed on a static-capable host (Vercel / Netlify / Cloudflare Pages / GitHub Pages) with **preview deployments per pull request**. Confirm each prerendered route is served correctly (check A8).

### 6.2 Design tokens and the XP kit [DECIDED principle]

- All colors, fonts, spacing, borders, bevels and shadows are **CSS custom properties in one place**. No hard-coded colors in components.
- A small set of **presentational components**: `xp-window` (title bar, controls, content slot), `xp-button`, `xp-panel`, `xp-dialog`, `xp-icon`, tag chip, tree view (MVP 2), profile card, project card, language switcher. Feature components compose them and consume content data through a **typed content service** (the only place that knows how content files are loaded).
- **Build the kit incrementally:** only the components a page needs right now. Do not build the whole kit up front.

### 6.3 Folder structure [PROPOSED]

```
src/app/
  core/        i18n, content, theme and intro-state services
  shared/ui/   the XP kit
  layouts/     xp-shell (shared), home layout (hero over shell)
  features/    home (hero), projects, about, contact, (experience in MVP 2)
  styles/      tokens, base, fonts
src/content/   see 4.3
scripts/       content validation, missing-translation check
docs/          constitution, specs, decisions
```

### 6.4 Quality requirements

- **Accessibility:** semantic HTML, visible XP-style focus states, keyboard navigation, good contrast (decorative tiny text allowed; real content ≥16px and readable), alt text, `prefers-reduced-motion` honored.
- **Performance:** animate only transforms/opacity; lazy-load routes and images; modern image formats at sensible sizes; subset the pixel font.
- **SEO / sharing:** prerendered routes, unique title and Open Graph tags per page and per locale.
- **Responsive:** mobile-first; art-directed images with different crops per screen size.

---

## 7. Scope: staged MVP

The scope is deliberately small so the project reaches a visible, deployable state before the process and tooling grow around it.

### MVP 0 — Architecture validation (vertical slice)

Goal: expose architectural problems **early**, with the thinnest possible slice. Defined in section 9 (checks A1–A8). Nothing here needs to be pretty. Output: a working skeleton plus short decision records.

### MVP 1 — The smaller MVP

- Static hero image + simple enter interaction (fade or cut).
- XP shell (IE-style frame) with navigation.
- Pages: Home, Projects (+ detail), About (simple), Contact, not-found.
- Content model with the minimal validation script.
- **Two languages (pt-BR + en)** with auto-detect and a switcher.
- Responsive layout.
- Minimal CI: install, lint, build, content validation.
- Deployed with a preview link.

**Definition of done for MVP 1:** it loads fast and looks good on phone and desktop; a visitor can see who the author is, open projects and make contact without hunting; adding a project takes only content files; both languages are complete (validation passes); it is deployed.

### MVP 2 / Later (in this order, each as its own spec)

1. Spanish (es) as the "add a locale" test.
2. `/experience` Explorer-style tree view.
3. Full Orkut-style About.
4. Full desktop zoom animation → mobile-specific art and transition.
5. Fuller CI: type-check, tests, Lighthouse/accessibility check, dependency updates.
6. Remaining skills (add an experience, add a locale, create an XP component, pre-deploy checklist).
7. Optional: AI review in CI (advisory only), MCP servers, parallax clouds, sounds, boot/login screen, easter eggs, optional CMS, "how I work with AI" section.

---

## 8. Development process

### 8.1 Spec-driven development (lightweight)

- `docs/constitution.md`: principles (this file's rules distilled).
- One **short spec per feature** in `docs/specs/NNN-name/` with `spec.md` (purpose, scope, **testable acceptance criteria**, out of scope), `plan.md`, `tasks.md`. Tasks are small enough to review in one diff.
- **Acceptance criteria must be verifiable in about a minute** (example: "with `prefers-reduced-motion` on, clicking Yes shows the content with no animation").
- Visual specs include the style tile, reference screenshots and exported Photoshop assets; **the author judges the design**.
- Decisions go in `docs/decisions/` (short decision records). `AI_USAGE.md` documents how AI is used and what the author reviewed or reverted.
- The hero transition gets its **own spec** (suggested `005-hero-enter`) stating: the component exposes only `enter()` and the `entered` event; the visual implementation can change without altering anything else.

### 8.2 Rules vs skills vs specs

- **Rules file (`AGENTS.md` or the tool's equivalent):** short, always-on conventions.
- **Skills (on demand, small, focused):** MVP 1 has only _add a project_. Later: _add an experience_, _add a locale_, _create an XP component_, _content validation_, _pre-deploy checklist_.
- **Specs:** intent and acceptance criteria for one piece of work.
- Check the tool's docs for where rules and skills live; don't guess folder names.

### 8.3 Working agreement for the AI agent

1. Read this file and the relevant spec before acting. If something is `[OPEN]`, **ask**.
2. One small task at a time; propose a plan first for anything non-trivial; one commit per task.
3. Run build, lint, tests and content validation after each task; fix failures before moving on.
4. **Do not invent content, metrics, testimonials or links.** Use clearly marked placeholder fixtures only for development, never as real data.
5. **Do not make design decisions on your own.** Use the tokens, references and screenshots provided; avoid generic "AI-looking" UI.
6. **Never put content in components or templates.** Content belongs in content files, text in translation files.
7. Do not add dependencies, change architecture or add features outside the current spec without asking.
8. Explain non-obvious choices briefly so they can be recorded as decisions. Never commit secrets.
9. **Learning rule (the author is a junior developer using this project to learn architecture):**
   - The author writes **by hand** the architecture-critical pieces: the typed content service, routing, the i18n service and the intro-state service. The agent may explain, review and suggest, but does not write these first.
   - The agent may generate repetitive parts (XP kit components, CSS, fixtures, boilerplate) **and must explain each non-trivial diff** in plain language.
   - If the author cannot explain a diff, it is not merged.
   - Prefer the thinnest vertical slice that proves a decision over building a layer completely.

### 8.4 MCP [PROPOSED]

**None in MVP 1.** Possible later: a documentation-lookup server (current Angular docs) and a browser-automation server (screenshots, visual checks). Least-privilege, read-only access; treat tool output as untrusted input.

### 8.5 CI/CD [PROPOSED]

- **MVP 1 (minimal, GitHub Actions):** on every pull request run install, lint, build and content validation. On merge to main: deploy. Preview deployment per pull request. Branch protection.
- **Later (deterministic first):** type-check as separate step, tests, missing-translation check, accessibility/Lighthouse check, automated dependency updates.
- **AI later, advisory only:** AI pull request review, drafted PR descriptions/changelogs. **Checks decide pass/fail; AI only advises.** No auto-merge or auto-deploy without the author's approval. Minimal workflow permissions, secrets only in repository secrets, watch API costs.

---

## 9. Architecture validation sequence (MVP 0)

Run these in order as a vertical slice. Each check is a small spec with one pass criterion. Record any decision it forces in `docs/decisions/`. Do **not** start the full XP kit or all pages until A1–A6 pass.

| #   | Check                                 | What to build (minimum)                                                                                                                                                              | Pass criterion                                                                                                                                                                                                                             |
| --- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A1  | **Prerender works**                   | Two routes (Home, one inner route) with different `<title>`. Enable/verify SSR + prerender.                                                                                          | Production build outputs a static HTML file per route; each has its own title; the build shows no `window is not defined` errors.                                                                                                          |
| A2  | **Typed content service**             | One placeholder project in `src/content`, a TypeScript type, and the content service that loads it. One component renders it.                                                        | The component contains no content text; changing the data file changes the page with no component edit; a wrong field type fails at compile time.                                                                                          |
| A3  | **i18n runtime switching**            | One translated UI string + one translated content field, languages pt-BR and en, a minimal switcher, `<html lang>` update, saved choice. Decide **locale-prefix vs no prefix** here. | Switching changes both strings with no reload; `<html lang>` updates; choice persists after refresh; the prefix decision is written as a decision record; prerendered output works for both locales.                                       |
| A4  | **Shell + two layouts**               | The shared XP shell (very rough) and the two layouts: inner (shell only) and Home (hero layer over shell).                                                                           | Navigating Home → inner page keeps the shell without re-creating it; the hero layer exists only on Home; real `<nav>` links work.                                                                                                          |
| A5  | **Intro state + hero enter (simple)** | `introState` signal service, hero layer with a real `<button>`, fade/cut transition, content `inert` until entered, reduced-motion skip, session memory.                             | Keyboard-only user can enter; with reduced motion there is no animation; reload on a deep link skips the intro; the server render contains the content and the idle hero without errors; the component exposes only `enter()` / `entered`. |
| A6  | **Content validation script**         | Script implementing the five rules in 4.3, wired to `npm run` and to CI.                                                                                                             | Deliberately breaking each rule (duplicate slug, bad skill id, missing `en`, missing alt text, missing required field) makes the script exit non-zero with a clear message.                                                                |
| A7  | **Font and layout stress**            | Pick the candidate pixel font and render `ã ç é ñ ¿ ¡` plus a long pt-BR title in the hero and in a window title bar.                                                                | All accents render correctly; a title 30% longer than English does not break the layout at 360px width.                                                                                                                                    |
| A8  | **Deploy and deep link**              | Deploy the slice to the chosen host with a preview deployment.                                                                                                                       | Opening a prerendered inner route directly (and refreshing it) returns the right page, not a 404 or the Home page; the preview link appears on the pull request.                                                                           |

Order notes:

- A1 first: if prerender is not working, everything else (A3, A5, A8) is affected.
- A3's prefix decision must be taken **before** building the real pages.
- A5 is intentionally the simple version. The zoom is a later swap behind the same `enter()` / `entered` contract (section 3.3.1).

After A1–A8, continue with the build order in section 10.

---

## 10. Suggested build order

1. Repo + constitution + rules file + minimal CI (build and lint).
2. Style tile and spec 001 (design tokens).
3. **Architecture validation sequence A1–A8 (section 9).**
4. XP kit, built incrementally as pages need components (window, button, panel, dialog first).
5. Pages from the content: Home, Projects (+ detail), Contact, About (simple), not-found.
6. Replace placeholder fixtures with real content from the author; both languages complete.
7. Deploy MVP 1 with preview links; real-device test on phone.
8. MVP 2 items in the order listed in section 7.

---

## 11. Open decisions (ask the author)

Items with a suggestion are the assistant's recommendation, not a decision.

- **Confirm the MVP 1 language change:** pt-BR + en first, es right after (changes a v1 [DECIDED] item).
- **Confirm the content storage change:** one data file per entity with grouped translations (4.3).
- **SSR/prerender status of the generated template** (section 0).
- **Locale-prefixed routes or not** (decided in check A3).
- Hero entry interaction: click/tap on all devices with a lighter mobile animation (suggested) vs click on desktop + scroll on mobile vs scroll-driven zoom.
- Navigation: IE-style frame as primary nav (suggested) vs Start-menu taskbar.
- Default language when the browser language is not supported (suggested: `en`).
- How literal the XP look is: faithful Luna colors vs XP-inspired with an original twist (suggested: inspired, with a twist).
- The creative twist on the hero title in Photoshop.
- Primary audience (visitors who scan quickly vs the design/creative community).
- Whether to include an optional "how I work with AI" section.
- Whether the `/experience` tree view replaces or complements `/projects` on mobile (MVP 2).
