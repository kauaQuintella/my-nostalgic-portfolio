# Specs

One short spec per piece of work. A spec says **what** we are building and **how we will know it is done**,
before any code is written.

## Structure

Each spec is a folder with three files:

```
docs/specs/NNN-short-name/
  spec.md     what and why, with testable acceptance criteria
  plan.md     how: files to touch, order, things to check in the docs
  tasks.md    small checklist; each task fits in one pull request
```

Start by copying the `_template/` folder and renaming it (`001-prerender`, `002-design-tokens`, ...).

## Rules

1. **Write the spec before the code**, even if it is only a few lines.
2. **Acceptance criteria must be verifiable in about a minute** and must not depend on opinion.
   Good: "with reduced motion on, clicking Yes shows the content with no animation."
   Bad: "the animation feels smooth."
3. **Keep scope small.** If a spec needs more than a handful of tasks, split it.
4. **Say what is out of scope.** It stops the agent (and you) from drifting.
5. **Specs describe intent, not implementation.** Details of how go in `plan.md`.
6. **Open questions are written down**, not assumed. Anything marked `[OPEN]` in `PROJECT_CONTEXT.md`
   that the spec touches must be answered or listed here.
7. **If a spec forces an architecture decision**, record it in `docs/decisions/` and link it.
8. **Visual specs** also include the style tile, reference screenshots and exported assets. The author judges the design.
9. **The agent may draft `spec.md`, `plan.md` and `tasks.md`; the author verifies and approves them.**
   The author makes sure the acceptance criteria are right, because they define "done".

## Statuses

| Status | Meaning |
|---|---|
| Draft | Being written |
| Approved | Reviewed by the author, ready to implement |
| In progress | Tasks are being worked on |
| Done | All acceptance criteria verified |
| Dropped | Not doing it (say why) |

## Definition of done for a spec

- Every acceptance criterion was checked and passes.
- Lint, build, tests and CI are green.
- Related decisions are recorded in `docs/decisions/`.
- `PROJECT_CONTEXT.md` or the README were updated if the work changed anything they describe.

## Index

| # | Name | Status |
|---|---|---|
| — | _No specs yet_ | — |