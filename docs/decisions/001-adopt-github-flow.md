# 0001 — Use GitHub Flow instead of Gitflow

- **Status:** Accepted
- **Date:** 2026-12-12

## Context
Solo project with continuous deployment and preview deploys per pull request.
No scheduled releases and no old versions to maintain.

## Decision
I chose **GitHub Flow**: a protected `main`, one short-lived branch per task,
a pull request, green CI, then squash merge. The reason is that it is the
simplest model that still gives me review points and CI gates.

## Alternatives considered
- **Gitflow (`main` + `develop` + release branches):** built for release cycles
  I don't have; more branches to manage and awkward with CI/CD.
- **Commits straight to `main`:** simplest, but no CI gate and no practice with PRs.

## Consequences
- `main` is protected by a ruleset: PR required, `ci` check must pass, squash only.
- One PR per task, matching the "one commit per task" rule.
- Releases, if ever needed, are tagged manually.