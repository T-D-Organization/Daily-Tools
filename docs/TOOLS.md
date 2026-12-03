# Tool implementation notes

The application registers 49 tools in `src/data/tools.ts`. Standard tools are handled by `ToolWorkbench`; the dedicated PDF Editor is rendered by `ToolWorkbench` through its PDF-specific component branch.

## Categories

- Image (6): image-compressor, image-resizer, image-cropper, image-converter, image-to-base64, color-picker
- PDF (7): pdf-editor, merge-pdf, split-pdf, compress-pdf, rotate-pdf, images-to-pdf, pdf-page-counter
- Text (6): word-counter, case-converter, text-diff, remove-duplicate-lines, text-sorter, lorem-ipsum
- Developer (6): json-formatter, json-minifier, base64-encoder-decoder, url-encoder-decoder, uuid-generator, html-entity-encoder
- Calculator (6): standard-calculator, percentage-calculator, age-calculator, date-calculator, unit-converter, time-converter
- Security (6): password-generator, password-strength-checker, sha-hash-generator, text-hash-generator, random-number-generator, secure-token-generator
- Web (6): qr-code-generator, qr-code-reader, url-parser, meta-tag-generator, robots-txt-generator, sitemap-generator
- Everyday (6): qr-wifi-generator, stopwatch, countdown-timer, pomodoro-timer, notes-pad, markdown-previewer

## Processing

Text and utility operations run in the browser. Image processing uses Canvas. PDF operations use `pdf-lib`. QR creation uses `qrcode`; QR reading uses `jsqr`. Notes and favorites use local browser storage.

PDF re-saving is best-effort and may not reduce file size. Browser memory and browser codec support constrain file sizes and image formats.

## PDF Editor

The PDF Editor supports local PDF loading, page preview, page rotation, blank-page insertion, page deletion, text overlays, and visual text replacement by covering a manually positioned region with white and drawing replacement text. Text replacement is a visual overlay, not a structural edit to the original PDF text objects; hidden original text may remain searchable or copyable. Coordinates are PDF points from the bottom-left corner.
