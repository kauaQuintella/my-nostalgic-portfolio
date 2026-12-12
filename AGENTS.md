# AGENTS.md

Personal portfolio: Angular 21, strict TypeScript, Windows XP / early-2000s look.
Always-on instructions for AI coding agents. Keep this file short.

## Read before acting

- `PROJECT_CONTEXT.md` — full picture, decisions, open questions
- `docs/constitution.md` — non-negotiable rules
- the spec for the current task in `docs/specs/`

If a task conflicts with the constitution or with a [DECIDED] item in
`PROJECT_CONTEXT.md`, stop and ask. If something is [OPEN], ask; do not assume.

## Commands

- `npm ci` — install (use this, not `npm install`)
- `npm start` — dev server
- `npm run lint` — lint
- `npm run format:check` — formatting check (Prettier)
- `npm run build` — production build
- `npm test -- --no-watch` — unit tests (Vitest) (--no-watch to end)

After every task run lint, build and tests. Fix failures before moving on.

## How to work

1. One small task at a time. Propose a plan first for anything non-trivial.
2. One commit per task.
3. Do not add dependencies, change architecture or add features outside the
   current spec without asking.
4. Do not make design decisions on your own. Use the tokens, references and
   screenshots provided.
5. Never invent content, metrics, testimonials or links. Placeholder fixtures
   must be clearly marked and `visible: false`.
6. Never put content in components or text in templates (see constitution).
7. Verify Angular APIs against the current Angular docs (v21). Do not guess.
8. Explain non-obvious choices briefly so they can be recorded in
   `docs/decisions/`.
9. Never commit secrets.

## Learning rule

The author is a junior developer using this project to learn architecture.

- The author writes by hand: the content service, routing, the i18n service and
  the intro-state service. You may explain, review and suggest, but do not write
  these first.
- You may generate repetitive parts (XP kit components, CSS, fixtures,
  boilerplate). Explain every non-trivial diff in plain language.
- If the author cannot explain a diff, it is not merged.

## Structure

`src/app/{core,shared/ui,layouts,features,styles}`, `src/content`, `scripts`, `docs`.
Create folders only when a task needs them.

## Current phase

Setting up the repo and CI, then the architecture validation slice (checks A1–A8
in `PROJECT_CONTEXT.md`). Do not build the full XP kit or all pages yet.
