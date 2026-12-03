# Architecture

DailyTools uses a client-first Next.js App Router architecture.

## Main layers

- `src/app/`: routes, layouts, metadata, robots and sitemap
- `src/components/`: shared interface, search, navigation and tool workspaces
- `src/data/`: typed tool and category registries
- `src/config/`: site and repository configuration
- `src/types/`: shared TypeScript contracts

## Registry

`src/data/tools.ts` is the source of truth for tool identity, category, search keywords, icon and featured status. The homepage, search, category pages, directory and tool detail routes read from this registry.

## Tool processing

Most text and utility tools run in the browser. Image operations use Canvas. PDF operations use `pdf-lib`; QR generation and scanning use `qrcode` and `jsqr`. The dedicated PDF Editor is implemented in `src/components/pdf-editor.tsx`.

## Processing boundary

Prefer browser APIs for file and text processing. The current application does not require a DailyTools application API for its tools. Notes and favorites are stored in browser local storage. Any future network-dependent feature must document what information it sends.

## Dependency maintenance

Next.js and React versions are pinned in `package.json`. Run `npm audit` after installation and review official security advisories before upgrading framework versions. The app uses the Next.js App Router; avoid adding Server Actions or server-side file handling unless a feature genuinely requires them.
