# My Nostalgic Portfolio

A personal portfolio that showcases projects, experience and skills, with a nostalgic Windows XP–inspired look and a modern build.

> 🚧 Work in progress. See [Status](#status).

## Concept

The site starts at a CRT monitor against a blue sky. Visitors step into its screen and browse the portfolio as if inside an early-2000s computer: XP-style windows, a profile page with a retro-social feel, and projects organized like folders and files.

## Design goals

- **Multilingual:** Portuguese (pt-BR) and English first, Spanish right after, with a language switcher. The architecture supports any number of languages.
- **Content-driven:** experiences, projects and skills live in content files, so adding a project doesn't require touching component code.
- **Multi-page:** real routes with prerendering, so every page has its own address and link preview.
- **Accessible and responsive:** keyboard friendly, reduced-motion aware, built for phone and desktop.

## Tech stack

- [Angular CLI](https://github.com/angular/angular-cli) 21 with strict TypeScript
- CSS design tokens for the XP-inspired theme
- ESLint ([angular-eslint](https://github.com/angular-eslint/angular-eslint)) and Prettier
- [Vitest](https://vitest.dev/) for unit tests
- GitHub Actions for CI (lint and build on every pull request)

## Getting started

Requirements: Node.js (use the version pinned in `.nvmrc`) and npm.

```bash
npm ci          # install dependencies from the lockfile
npm start       # dev server at http://localhost:4200/ (live reload)
```

## Commands

| Command                | What it does                                           |
| ---------------------- | ------------------------------------------------------ |
| `npm ci`               | Install dependencies exactly as in `package-lock.json` |
| `npm start`            | Start the development server (`ng serve`)              |
| `npm run build`        | Production build into `dist/`                          |
| `npm run watch`        | Development build that rebuilds on changes             |
| `npm run lint`         | Lint the project with ESLint                           |
| `npm run format:check` | Check formatting with Prettier                         |
| `npm test`             | Run unit tests with Vitest (`ng test`)                 |

To generate a component with the Angular CLI:

```bash
ng generate component component-name
```

Run `ng generate --help` for the full list of schematics.

## Project documentation

- [`PROJECT_CONTEXT.md`](PROJECT_CONTEXT.md) — full project picture: design, structure, content model, scope and open decisions
- [`docs/constitution.md`](docs/constitution.md) — the project's non-negotiable rules
- [`AGENTS.md`](AGENTS.md) — instructions for AI coding agents
- `docs/specs/` — one short spec per feature
- `docs/decisions/` — records of architecture decisions

## Status

Early stage. The base Angular app and the project documentation exist; the next steps are the CI pipeline and a thin vertical slice that validates the architecture (prerendering, content service, i18n, shell layout, hero transition). The roadmap lives in `PROJECT_CONTEXT.md`.

Adding a project or an experience will be documented here once the content model is in place.

## License

See [LICENSE](LICENSE).
