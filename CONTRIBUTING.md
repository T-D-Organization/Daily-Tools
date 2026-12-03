# Contributing to DailyTools

Thanks for considering a contribution.

## Before you start

1. Check existing issues and discussions to avoid duplicate work.
2. For a new tool, open an issue describing the use case, expected inputs and outputs, privacy implications and browser support.
3. Keep pull requests focused and explain how you tested the change.

## Local setup

```bash
npm install
npm run dev
```

Before submitting:

```bash
npm run typecheck
npm run build
```

## Adding a tool

1. Add a typed entry to `src/data/tools.ts`.
2. Choose an existing category or propose a new one.
3. Add meaningful search keywords and a concise description.
4. Implement the feature independently under `src/features/<category>/`.
5. Add validation, loading and error states.
6. Prefer browser-side processing where practical.
7. Never claim an operation succeeded unless it actually completed.
8. Add tests for normal inputs, invalid inputs and edge cases.
9. Update the relevant documentation.

## Code guidelines

- Use TypeScript and strict types.
- Keep components small and accessible.
- Use semantic HTML and keyboard-accessible controls.
- Avoid unnecessary dependencies.
- Do not collect or transmit user content without a clear need and disclosure.
- Do not commit secrets, generated build output or personal files.

## Pull requests

Include a summary, screenshots for UI changes, test commands and any known limitations.
