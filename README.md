# The AGB Gazette

Portfolio site for **Gelo Baring**: knowledge systems, help centers, client websites, and
front-end work across 2015–2026.

The site is a four-page broadsheet built with plain HTML, CSS, and JavaScript. No framework,
no build step, no runtime dependencies.

Live site: <https://gelogabz.github.io/gelobaring-intro/>

## Pages

| Page                                        | What it covers                                                                                                                                                 |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Portfolio](index.html)                     | Highlights, career, skills, toolkit, training, and contact                                                                                                     |
| [Case Studies](case-studies.html)           | Eight case studies (the 2026 knowledge system, a help-center migration, two Laravel apps, a grounded AI assistant, and a source-grounded learning-library pipeline), plus client work, evidence, and limits |
| [KM Standards](km-standards-alignment.html) | ISO 30401, CKM/MCKM, ITIL 4, KCS, and APQC mapped against the work, with limits stated up front                                                                |
| [Off the Clock](photography.html)           | Nine photographs, one from each of nine subjects, plus a handoff to the field journal and an after-hours essay                                                 |

## Run it

```sh
python3 -m http.server 8000
# http://localhost:8000
```

Opening `index.html` directly works too. A local server keeps relative paths honest and makes
cross-document page transitions behave like production.

## Test it

```sh
npm install
npx playwright install chromium
npm test
```

The suite starts its own server and checks links, assets, semantic structure, responsive
overflow, accessibility, the theme toggle, the contents drawer, the lightbox, clip playback,
the no-JavaScript fallback, print styles, and that the Markdown copies are current.

## Notes

- Employers are anonymized. Client sites are named and linked because they are public work.
- Repository links are not published; the footer says links are shared on request.
- The palette, type families, and newspaper structure are intentional.
- Most case studies open with a ten-second silent clip of the interface working. Clips
  autoplay only while in view, stop off screen, and stay still for readers who asked for
  reduced motion. The stills and diagrams open in the same viewer.
- **Markdown copies live in [`markdown_versions/`](markdown_versions/).** The pages are
  JavaScript-rendered; these generated `.md` files carry the same text for sending to a person
  or an AI agent. Run `npm run markdown` after any content change — `npm test` fails when they
  fall behind.
- Off the Clock links out to **LeaveNothing** (<https://gelogabz.github.io/leavenothing-blog/>),
  a separate Astro site that holds the full archive and the essays; this page shows nine plates
  from it, and the journal links back in its footer.

Architecture, content map, design tokens, publishing steps, and accessibility notes live in
[SITE-GUIDE.md](SITE-GUIDE.md).
