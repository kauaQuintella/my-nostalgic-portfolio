# Decision records

Short records of decisions that shape the project's architecture, process or tooling.
Each record answers: what did we decide, why, and what did we give up?

## When to write one

Write a record when a decision:
- is hard or expensive to change later (routing, i18n approach, content format, output mode);
- adds a dependency or a tool (see constitution, rule 8);
- chooses between real alternatives and the reason would be forgotten in a month;
- changes something marked **[DECIDED]** in `PROJECT_CONTEXT.md`.

Do not write one for small, easily reversible choices (a variable name, a CSS value).

## How to write one

1. Copy `template.md` to `NNNN-short-title.md` (next free number, 4 digits, lowercase, hyphens).
   Example: `0002-static-output-mode.md`.
2. Fill it in. Keep it to one page.
3. Set the status and the date.
4. Link it from the spec or PR that needed the decision.

## Rules

- **Never delete or rewrite history.** If a decision changes, write a new record and set the old one to
  `Superseded by NNNN`. Edit the old file only to change its status line.
- **Always list the alternatives you rejected** and why. That is the main value of the record.
- Write what you decided, not what you hope to do later.
- If something is still unclear, use status `Proposed` and say what is missing.

## Statuses

| Status | Meaning |
|---|---|
| Proposed | Under discussion, not yet confirmed by the author |
| Accepted | Confirmed and in effect |
| Rejected | Considered and dropped (kept so it is not proposed again) |
| Superseded | Replaced by a newer record (link to it) |

## Index

Keep this list up to date, newest last.

| # | Title | Status |
|---|---|---|
| — | _No records yet_ | — |