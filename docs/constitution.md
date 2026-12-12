# Constitution

## Content

1. Content is data, never code. Components render whatever the data says.
2. Never invent content, metrics, testimonials or links.

## Text and i18n

3. No hard-coded user-facing strings; all text goes through i18n.
   (Exception: quotes from other people stay in their original language.)

## Visual

4. No hard-coded colors/fonts/spacing; use design tokens (CSS custom properties).
5. Readability and findability of content come before visual effects.

## Accessibility

6. Accessibility is not optional: semantic HTML, keyboard, reduced motion.

## Architecture

7. Only the content service knows how content files are loaded.
8. No new dependency without a recorded decision.
9. Decisions that shape the architecture are recorded in docs/decisions/.

## Process

10. Every change is small, reviewed, and explainable by the author.

See PROJECT_CONTEXT.md for the full picture.
