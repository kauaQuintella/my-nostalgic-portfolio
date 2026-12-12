# PLAYBOOK.md — How I work on this project

> My working method, written down. It explains **how** I build (process, AI use, reviews), not **what** I build
> (that is `PROJECT_CONTEXT.md`) or the rules that never change (that is `docs/constitution.md`).
> It is a living document: when something does not work, I change it and note why.

## 1. The idea in one paragraph

I work in **small, verified steps**. Every piece of work starts as a short spec with criteria I can check in a minute,
becomes a small pull request, and ends only when those criteria pass. Choices that are hard to undo are written as
decision records. **AI generates first; I verify, edit and decide.** I do not need to type everything by hand, but I
own the intent and the decisions, and if I cannot explain a change, it does not get merged.

## 2. The documents and what each one is for

| Document | Question it answers | Who owns it |
|---|---|---|
| `PROJECT_CONTEXT.md` | What are we building and why? | Me |
| `docs/constitution.md` | What rules never change? | Me |
| `AGENTS.md` | How should an AI agent behave here? | Me |
| `PLAYBOOK.md` (this file) | How do I work? | Me |
| `docs/specs/NNN-name/` | What is this piece of work and when is it done? | AI drafts, I verify and approve |
| `docs/decisions/NNNN-title.md` | Why did I choose X over Y? | AI drafts options, I choose |
| `README.md` | How do I run the project? | Me |
| `AI_USAGE.md` | How was AI used, what did I review or revert? | Me |

When documents disagree, the order of authority is:
**constitution > accepted decisions > PROJECT_CONTEXT.md > spec.**
Never ignore a conflict silently: change the lower document, or write a new decision that supersedes the old one.

## 3. The cycle for every piece of work

1. **Spec.** Create `docs/specs/NNN-name/` from `_template/`. Write purpose, scope, acceptance criteria, out of scope,
   open questions.
2. **Decide.** If an open question is a real choice between alternatives, write a decision record
   (`Proposed` → `Accepted`) before coding.
3. **Plan and tasks.** Fill `plan.md` and `tasks.md`. Each task must fit in one pull request.
4. **Branch.** One branch per task, named by type: `feat/...`, `fix/...`, `chore/...`, `docs/...`.
5. **Build.** The AI generates the code from the plan, one task at a time. I review the diff and edit what needs
   changing (see section 5 for the extra-rigor pieces). Commit small.
6. **Check locally.** `npm run lint`, `npm run build`, `npm test -- --no-watch`. Fix failures before opening the PR.
7. **Pull request.** The PR links the spec (and decision, if any). CI must be green.
8. **Review my own diff** before merging (see section 6). Squash merge into `main`.
9. **Verify.** When all tasks are done, check every acceptance criterion of the spec, one by one.
10. **Close.** Mark the spec `Done`, update the indexes in `docs/specs/README.md` and `docs/decisions/README.md`,
    and update `README.md` or `PROJECT_CONTEXT.md` if the work changed anything they describe.

### When I skip the spec
A typo, a copy fix, a one-line CSS tweak, a dependency patch update: branch, PR and CI are enough.
A spec is for work whose result is worth verifying against criteria.

## 4. Git and CI

- **GitHub Flow:** `main` is always deployable and protected by a ruleset. No direct pushes.
- A pull request is required, the `ci` check (lint + build) must pass, and merges are **squash only**,
  so each PR becomes one clean commit.
- **One task = one branch = one PR = one commit on `main`.**
- Commit messages say what and why in one line (for example `feat: add content service for projects`).
- No secrets in the repository, ever.
- New GitHub Actions or dependencies need a recorded decision (constitution, rule 8).

## 5. Working with AI

### What AI is good for here
Explaining code and concepts, listing options with trade-offs, drafting repetitive code (components, CSS, fixtures),
drafting `plan.md` and `tasks.md`, reviewing my work, finding gaps in a spec, and catching mistakes.

### Who does what

The default is: **AI generates, I verify and edit.** The table says where I look harder.

| Piece | AI | Me |
|---|---|---|
| `spec.md`, `plan.md`, `tasks.md` | Drafts them | Verify, cut, approve. **I make sure the acceptance criteria are right**, because they define "done". |
| Decision records | Lists options and trade-offs, drafts the record | **I make the choice** and confirm the reasoning is true. |
| Code (components, CSS, services, fixtures) | Generates it, one task at a time | Review every diff, edit, run the checks. |
| **Extra-rigor pieces:** content service, routing, i18n service, intro-state service | Generates it and explains how it works | Review line by line and pass the explain-back test (see below) before merging. These are the pieces everything else depends on. |
| Design taste (tokens, references, screenshots) | Applies what I provide, never decides | **I decide.** |
| Content (texts, metrics, testimonials, links) | Never invents it | **I provide it.** |

**Extra rigor, in practice:** for the four pieces above I must be able to explain, in my own words, where the data
comes from, where it goes and what happens when it is missing or wrong. If I cannot, I ask the AI to walk me through
it until I can, or I simplify the code. I do not have to type it, but I have to understand it.

### How I draft with AI without getting buried in text
I tend to generate something, read it and keep what makes sense. That works only if the text is small enough to
actually read. So:

1. **Ask for short output.** "Draft the spec in at most 30 lines." "Give me 5 acceptance criteria, no more."
2. **Draft in pieces.** One section at a time (purpose, then scope, then criteria), not a whole document at once.
3. **Let the AI interview me first.** Ask it to ask me up to 5 questions before it drafts. My answers shape the draft.
4. **Ask for assumptions.** "List the assumptions you made, one line each." Wrong assumptions hide inside nice text.
5. **Review in layers, most important first:** acceptance criteria → scope → out of scope → the rest.
   If I only have energy for one layer, it is the criteria.
6. **Delete before I add.** The first move on any AI draft is to cut what is not needed. A shorter spec is a better spec.
7. **Explain-back test.** For each part I keep, I must be able to say in my own words why it is there.
   If not, I remove it or ask the AI to explain until I can.

### Warning signs that I am rubber-stamping
- I am approving text I did not read.
- A PR is too big to review in one sitting.
- I cannot explain a diff, or I keep it "because it works".
- The AI added a dependency, a folder or a feature nobody asked for.

When I notice one of these: stop, shrink the task, ask the AI to explain, or revert.

### AI rules (also in `AGENTS.md`)
- One small task at a time; plan first for anything non-trivial.
- No new dependencies, architecture changes or features outside the current spec without asking.
- Never invent content, metrics, testimonials or links.
- Verify Angular APIs against the current docs; do not guess.
- Checks (lint, build, tests, CI) decide pass or fail. AI only advises.

## 6. Reviewing my own pull request (2 minutes)

- [ ] Does the PR do what the task says, and nothing more?
- [ ] Can I explain every changed file in my own words?
- [ ] Any hard-coded text, color, font or spacing? (constitution rules 3 and 4)
- [ ] Any content inside a component? (rule 1)
- [ ] Any new dependency or tool? Is there a decision for it? (rule 8)
- [ ] Does it respect accessibility basics: semantic HTML, keyboard, reduced motion? (rule 6)
- [ ] Are lint, build, tests and CI green?
- [ ] Spec, decision or README updated if needed?

## 7. Definition of done

**A task is done when:** its own check passes, the PR is merged and CI is green.
**A spec is done when:** every acceptance criterion was checked and passes, related decisions are recorded, and docs
are updated.

## 8. Recommendations

- **Start thin.** Prove a decision with the smallest vertical slice before building a whole layer.
- **Prefer boring tools.** Fewer dependencies, fewer surprises.
- **Write down open questions** instead of assuming. Ask, then record the answer.
- **Keep documents short.** If nobody rereads it, it does not help. Cut.
- **Test the process too.** The CI should go red when it should; the rules file should actually be read by the agent.
- **Revisit this file** after each finished spec. Keep what helps, drop what only weighs.
- **Real-device checks** for anything visual or interactive, especially on phone.
- **Keep `AI_USAGE.md` honest:** note what AI produced, what I changed, and what I reverted. It is part of the portfolio.

## 9. Quick reference

```bash
npm ci                    # install exactly from the lockfile
npm start                 # dev server
npm run lint              # lint
npm run build             # production build
npm test -- --no-watch    # unit tests, run once
```

New spec: copy `docs/specs/_template/` to `docs/specs/NNN-name/`.
New decision: copy `docs/decisions/template.md` to `docs/decisions/NNNN-title.md`.