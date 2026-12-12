# My Awesome Nostalgic Portifólio

A personal portfolio that showcases projects, experience and skills, with a nostalgic Windows XP–inspired look and a modern build.

> 🚧 Work in progress.

## Concept

The site starts at a CRT monitor against a blue sky. Visitors step into its screen and browse the portfolio as if inside an early-2000s computer: XP-style windows, a profile page with a retro-social feel, and projects organized like folders and files.

## Highlights

- **Multilingual:** Portuguese, English and Spanish, with a language switcher.
- **Content-driven:** experiences, projects and skills live in content files, so adding a project doesn't require touching component code.
- **Multi-page:** real routes with prerendering, so every page has its own address and link preview.
- **Accessible and responsive:** keyboard friendly, reduced-motion aware, built for phone and desktop.

## Tech stack

- [Angular CLI](https://github.com/angular/angular-cli) version 21.2.24 with TypeScript
- CSS design tokens for the XP-inspired theme
- GitHub Actions for CI/CD

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
