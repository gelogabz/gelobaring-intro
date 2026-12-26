# markdown_versions

Plain-Markdown copies of the four portfolio pages, so the content can be read, sent, or handed to an AI agent without opening the site. The site stays JavaScript-rendered; this is the escape hatch.

| File                        | Page                          |
| --------------------------- | ----------------------------- |
| `portfolio.md`              | `index.html`                  |
| `case-studies.md`           | `case-studies.html`           |
| `km-standards-alignment.md` | `km-standards-alignment.html` |
| `photography.md`            | `photography.html`            |

## Generated, not hand-written

These files are **generated**. Each page is rendered in a headless browser first, so what is here is exactly what the site shows. Do not edit them by hand; the next build overwrites the change.

Regenerate after any content change:

```sh
npm run markdown
```

`npm test` fails when these files fall behind the site, so a stale copy cannot ship quietly.

## How to read them

- Images and clips appear as `![alt text](path)`. The description travels; the file does not.
- Links to the other pages are absolute (the live site). Same-page links stay as `#anchors`, which still work inside the document.
- The provenance line at the top of each file names the page it came from.
