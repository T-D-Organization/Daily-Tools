# DailyTools

**One place. Every tool you need.**

DailyTools is a free, open-source collection of 49 browser-based
utilities. It is designed for Windows, Linux and macOS using Node.js and
standard web technologies.

## Included tools (49)

-   **Image (6):** Image Compressor, Image Resizer, Image Cropper, Image
    Converter, Image to Base64, Color Picker.
-   **PDF (7):** PDF Editor, Merge PDF, Split PDF, Compress PDF, Rotate
    PDF, Images to PDF, PDF Page Counter.
-   **Text (6):** Word Counter, Case Converter, Text Diff, Remove
    Duplicate Lines, Text Sorter, Lorem Ipsum Generator.
-   **Developer (6):** JSON Formatter, JSON Minifier, Base64 Encoder /
    Decoder, URL Encoder / Decoder, UUID Generator, HTML Entity Encoder.
-   **Calculator (6):** Standard Calculator, Percentage Calculator, Age
    Calculator, Date Calculator, Unit Converter, Time Converter.
-   **Security (6):** Password Generator, Password Strength Checker, SHA
    Hash Generator, Text Hash Generator, Random Number Generator, Secure
    Token Generator.
-   **Web & QR (6):** QR Code Generator, QR Code Reader, URL Parser,
    Meta Tag Generator, robots.txt Generator, Sitemap Generator.
-   **Everyday (6):** Wi-Fi QR Generator, Stopwatch, Countdown Timer,
    Pomodoro Timer, Notes Pad, Markdown Previewer.

## Themes and responsive layout

-   Light and dark themes, with the initial appearance following the
    system preference.
-   Responsive layouts for desktop, laptop, tablet and mobile screens.
-   Keyboard focus states and a skip-to-content link.

## Requirements

-   Node.js **20.9 or newer** (Node.js 22 LTS recommended)
-   npm 10 or newer
-   A modern browser (Chrome, Edge, Firefox or Safari)

## Run on Windows

1.  Extract the ZIP.
2.  Open the extracted `dailytools` folder in VS Code.
3.  Open a terminal in that folder (the folder containing
    `package.json`).
4.  Run:

``` powershell
npm install
npm run dev
```

5.  Open `http://localhost:3000`.

## Run on Linux

Open a terminal in the extracted `dailytools` folder and run:

``` bash
npm install
npm run dev
```

The same project scripts work on supported operating systems.

## Quality checks and production build

Run these from the project directory:

``` bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Tool processing and privacy

-   Text, calculations, passwords, hashes, UUIDs, URL helpers, notes and
    timers run in the browser.
-   Image files are read and processed in the browser using Canvas.
-   PDF operations use `pdf-lib`; QR creation uses `qrcode`; QR reading
    uses `jsqr`.
-   Files are processed locally by the application; they are not
    uploaded to a DailyTools application server.
-   Notes and favorites are stored in this browser's local storage.
-   The interface uses system fonts and does not need to request Google
    Fonts.
-   Password strength is an estimate, not a security audit.
-   PDF re-saving is best-effort and does not guarantee a smaller
    output.
-   The PDF Editor can add text and visually cover/replace a region with
    a white overlay. It does **not** rewrite the original PDF text
    objects; the underlying text may remain selectable or searchable.
-   Browser support and available memory limit the size of files that
    can be processed.

## Dependency security

The project pins patched Next.js 15.5.29 and React 19.1.10 versions.
Re-run `npm audit` after installing dependencies and keep the framework
and React packages updated as new advisories are published.

## Site URL configuration

Set `NEXT_PUBLIC_SITE_URL` to the deployed website origin before
publishing. This value is used for canonical metadata, `robots.txt` and
the sitemap. It defaults to `http://localhost:3000` for local
development.

Example `.env.local`:

``` env
NEXT_PUBLIC_SITE_URL=https://your-deployed-domain.example
```

Replace the example with the real HTTPS origin assigned by your hosting
provider.

## Project structure

``` text
src/
  app/          Next.js App Router pages and metadata
  components/   Shared interface and tool components
  config/       Site and repository configuration
  data/         Tool and category registry
  types/        TypeScript contracts
```

## Deploy

DailyTools can be deployed to a host that supports Next.js 15 and
Node.js 20.9+. Set `NEXT_PUBLIC_SITE_URL` to the actual deployed origin,
then run the production quality checks and verify the deployed pages and
tools.

## Repository

[T-D-Organization /
Daily-Tools](https://github.com/T-D-Organization/Daily-Tools)

## Connect with Us

Connect with the T-D-Organization community and follow DailyTools
updates:

```{=html}
<p align="center">
```
`<a href="https://github.com/T-D-Organization/Daily-Tools">`{=html}
`<img alt="GitHub" src="https://img.shields.io/badge/GitHub-T--D--Organization-181717?style=for-the-badge&logo=github&logoColor=white">`{=html}
`</a>`{=html}
`<a href="https://www.instagram.com/t-d-organization/">`{=html}
`<img alt="Instagram" src="https://img.shields.io/badge/Instagram-T--D--Organization-E4405F?style=for-the-badge&logo=instagram&logoColor=white">`{=html}
`</a>`{=html}
`<a href="https://www.tiktok.com/@t_d_organization">`{=html}
`<img alt="TikTok" src="https://img.shields.io/badge/TikTok-@t__d__organization-000000?style=for-the-badge&logo=tiktok&logoColor=white">`{=html}
`</a>`{=html}
`<a href="https://www.facebook.com/t-d-organization">`{=html}
`<img alt="Facebook" src="https://img.shields.io/badge/Facebook-T--D--Organization-1877F2?style=for-the-badge&logo=facebook&logoColor=white">`{=html}
`</a>`{=html} `<a href="https://discord.gg/aku4XZBkR3">`{=html}
`<img alt="Discord" src="https://img.shields.io/badge/Discord-Join%20our%20community-5865F2?style=for-the-badge&logo=discord&logoColor=white">`{=html}
`</a>`{=html}
```{=html}
</p>
```
## License

MIT. See [LICENSE](./LICENSE).
