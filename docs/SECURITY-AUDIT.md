# Security and quality audit notes

Audit date: 2026-12-03

## Changes made

- Updated Next.js from 15.5.9 to 15.5.29 and `eslint-config-next` to the matching release.
- Updated React and React DOM from 19.1.0 to 19.1.10.
- Removed the remote Google Fonts stylesheet request; the interface now uses local/system font stacks.
- Set the site origin through `NEXT_PUBLIC_SITE_URL` rather than shipping `example.com` as a canonical URL.
- Confirmed that the tool registry has unique IDs/slugs, that every registered tool has a processor or dedicated component, and that each tool category is registered.
- Added page-coordinate bounds and font-character validation to the PDF Editor.
- Added keyboard focus visibility and a skip-to-content link.

Framework and React versions were updated in response to published security advisories. Review the official Next.js and React advisories regularly; dependency versions alone do not constitute a security guarantee.

## Verification performed

- ZIP archive integrity check passed before editing.
- Parsed all 28 TypeScript/TSX source files with the TypeScript parser; no syntax diagnostics were reported.
- Checked package JSON validity, CSS brace balance, duplicate tool IDs/slugs, category references and tool processor coverage.
- Checked that the obsolete 48-tool labels and the generic GitHub/`example.com` site configuration were removed.

## Checks not completed in this environment

The dependency installation did not complete because package registry access timed out. Therefore `npm run typecheck`, `npm run lint`, `npm audit` and `npm run build` have **not** been completed here. Run these commands after `npm install` on your machine before deploying. Do not describe this ZIP as production-build verified until those checks pass.

## Known functional limitation

The PDF Editor adds text and can visually cover an existing region with a white rectangle. It does not rewrite the original PDF text objects, so the underlying text may remain selectable or searchable.
