# AGENTS.md

Personal portfolio: Angular 21, strict TypeScript, Windows XP / early-2000s look.
Always-on instructions for AI coding agents. Keep this file short.

## Read before acting
- `PROJECT_CONTEXT.md` — full picture, decisions, open questions
- `docs/constitution.md` — non-negotiable rules
- `PLAYBOOK.md` — how the author works (spec cycle, PRs, AI model)
- the spec for the current task in `docs/specs/`

If a task conflicts with the constitution or with a [DECIDED] item in
`PROJECT_CONTEXT.md`, stop and ask. If something is [OPEN], ask; do not assume.

## Commands
- `npm ci` — install (use this, not `npm install`)
- `npm start` — dev server
- `npm run lint` — lint
- `npm run format:check` — formatting check (Prettier)
- `npm run build` — production build
- `npm test` — unit tests (Vitest)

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

## Working model
The author is a junior developer. You generate; the author reviews, edits and decides.
See `PLAYBOOK.md` for the full method.
- Keep drafts and diffs short and focused. Draft specs one section at a time, and
  list the assumptions you made, one line each.
- Explain every non-trivial diff in plain language.
- Extra-rigor pieces: the content service, routing, the i18n service and the
  intro-state service. After generating them, walk the author through where the
  data comes from, where it goes and what happens when it is missing or wrong.
- The author owns the acceptance criteria, architecture decisions, design taste
  and all content. You propose options and trade-offs; the author chooses.
- If the author cannot explain a diff, it is not merged.

## Structure
`src/app/{core,shared/ui,layouts,features,styles}`, `src/content`, `scripts`, `docs`.
Create folders only when a task needs them.

## Current phase
Setting up the repo and CI, then the architecture validation slice (checks A1–A8
in `PROJECT_CONTEXT.md`). Do not build the full XP kit or all pages yet.