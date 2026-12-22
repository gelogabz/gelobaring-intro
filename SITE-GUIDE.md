# Site guide

Architecture, content map, design system, publishing, and maintenance notes for
[The AGB Gazette](README.md). The README is the short introduction; this file is the reference.

The site is four pages of plain HTML, CSS, and JavaScript. No framework, no build step, no
runtime dependencies. Most case studies open with a ten-second silent clip of the real
interface working; the clips are shipped files under `assets/video/`, built from a HyperFrames
project kept out of the repo.

- `index.html` is the portfolio: nine highlights, a five-role career timeline, skills,
  a toolkit, training, and contact.
- `case-studies.html` is the detail page, in nine sections: context, how the work fits, seven
  case studies (the four 2026 knowledge-system projects, a help-center migration, two
  full-stack Laravel applications, and a grounded AI assistant), current work (two side
  projects and the study builds), earlier work (six client sites), training, engineering,
  evidence, and limits. Current and earlier work are separate sections on purpose: the
  self-directed builds are live and ongoing, the client sites are finished 2023 work.
- `km-standards-alignment.html` is the mapping layer: ISO 30401, CKM/MCKM, ITIL 4, KCS, and
  APQC set against the work, each row linking to the case study or career entry that supports
  it, with a visible Limits section. No certifications are claimed.
- `photography.html` is the picture desk: a 3×3 grid of nine photographs, one from each of
  nine subjects in the LeaveNothing journal, a handoff to that journal, and an after-hours
  essay. It is a selection from the archive; the full collection lives in the journal.

Employers are anonymized throughout. Client sites are named and linked because they are public
work.

### LeaveNothing journal

Off the Clock is nine plates selected from the journal. The full photo archive and the essays live in
**LeaveNothing**, a separate Astro site at <https://gelogabz.github.io/leavenothing-blog/>,
in its own repo (`gelogabz/leavenothing-blog`). The portfolio shows nine plates, one from
each of nine subjects in the journal's taxonomy, and links out in three places: the hero CTA,
the lead notice box, and the `#journal` section. The journal's footer links back to the
portfolio.
Only the nine plates in `assets/photography/` are used here; the rest of the collection is
the journal's to serve.

## Files

```
gelobaring-intro/
├── index.html              portfolio: highlights, career, skills, toolkit, training, contact
├── case-studies.html       detail: seven case studies, current and earlier work, training, engineering, limits
├── km-standards-alignment.html  mapping: ISO 30401, CKM/MCKM, ITIL 4, KCS, APQC, limits
├── photography.html        Off the Clock: 9 plates in a 3×3 grid, journal handoff, after-hours notes
├── robots.txt              crawler policy; points to the sitemap
├── sitemap.xml             canonical URLs for the four pages
├── package.json            test-only dependencies; the site has no build step
├── package-lock.json       locked test dependencies
├── tests/
│   ├── server.mjs          ephemeral static server used by the browser tests
│   ├── static.test.mjs     data, asset, link, and safety checks
│   ├── browser.test.mjs    Playwright behavior and axe accessibility checks
│   └── markdown.test.mjs   fails when markdown_versions/ falls behind the site
├── tools/
│   ├── markdown.mjs        renders each page to Markdown (shared by the build and the test)
│   └── build-markdown.mjs  `npm run markdown` writes markdown_versions/*.md
├── css/
│   ├── tokens.css          design system: palette, type scale, spacing, z-index
│   ├── styles.css          newspaper structure: masthead, nav, lead, ruled grids, plates
│   └── print.css           paper output (loaded with media="print")
├── data/
│   ├── contents.js         one contents list per page, keyed by <body data-page>
│   ├── index.js            portfolio copy and records
│   ├── case-studies.js     case studies content, one block per section
│   ├── km-standards-alignment.js  standards mapping content, one block per section
│   └── photography.js      picture desk content, one block per section
├── js/
│   ├── contents.js         renders the contents drawer from data/contents.js
│   ├── render.js           builds <main> from the page's data module
│   ├── lightbox.js         shared image viewer: case-study stills and picture-desk plates
│   ├── video.js            case-study clip playback: play in view, pause off screen
│   └── main.js             reading progress, drawer controls, pager, print, dateline, theme toggle
├── assets/
│   ├── 02–06.png           anonymized product screenshots (1440w fallback)
│   ├── 02–06.webp          same screenshots, smaller
│   ├── 02–06-720.*         responsive 720w variants used by srcset
│   ├── curriculum-map.svg  Case C curriculum map
│   ├── agent-gate.svg      Case D review-gate diagram
│   ├── video/              seven clips: cases A–E and G, plus the Asteroids card: MP4 + WebM + WebP poster at 1600×900
│   ├── og-card.png         1200×630 social card
│   ├── og-card.svg         social-card source
│   ├── og-photography.png  1200×630 picture-desk social card
│   ├── photography/        9 plates as JPEG + WebP at 1600w, 800w, plus 1200w for the two portraits
│   ├── sites/              six client home-page screenshots, JPEG + WebP at 800w and 400w
│   ├── projects/           project screenshots (cases E–G and earlier cards), JPEG + WebP at 1200w and 600w
│   ├── favicon-32.png      white GB monogram, ink background
│   ├── favicon-180.png     apple-touch icon
│   ├── favicon-512.png     high-resolution favicon
│   ├── gelo-avatar-80.*    byline avatar, 1x (JPEG + WebP)
│   ├── gelo-avatar-160.*   byline avatar, 2x
│   ├── gelo-portrait-320.* contact portrait, 1x (4:5)
│   ├── gelo-portrait-640.* contact portrait, 2x
│   └── signature.png       personal mark
├── markdown_versions/      generated Markdown copies of the four pages (+ a README)
├── .gitignore              excludes local/private material from the repo
├── video/                  HyperFrames source for the clips; gitignored, not deployed
├── README.md               short introduction to the site
└── SITE-GUIDE.md           this reference
```

The private briefing lives **outside** this folder, at `../private/SHOWCASE-BRIEFING.md`. The
interview-prep notes live at `../private/SHOWCASE-COMMENTS.md`. Do not move either back into
`gelobaring-intro/`; anything tracked in this folder is deployable.

## View it

```sh
cd gelobaring-intro
python3 -m http.server 8000
# http://localhost:8000
```

Opening `index.html` directly also works, but a server is closer to production and keeps
relative paths honest. Cross-document page transitions are more reliable over HTTP; some
browsers skip them on `file://`.

## Test it

```sh
npm install
npx playwright install chromium
npm test
```

The suite starts its own server, so no separate process is needed. It checks every local
asset and anchor, the four-link navigation, contents/section parity, native list and figure
markup, image alt text and dimensions, safe external links, horizontal overflow at
320/390/1280px, axe WCAG A/AA in light and dark themes, the theme toggle, the contents drawer,
the lightbox, clip playback (in view, on request, and off screen), reduced-motion handling,
the no-JavaScript fallback, print-only controls, and that `markdown_versions/`
matches the site. `npm test` does not modify the site (the Markdown check renders in memory
and compares; `npm run markdown` is the only thing that writes).

## Edit it

| What                                | Where                                                                                            |
| ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| Masthead, ears, date strip          | all four HTML files: `.masthead`                                                                |
| Page navigation                     | all four HTML files: `.paper-nav` (four page links only)                                        |
| Contents list (per page)            | `data/contents.js`: keyed by `<body data-page>`                                                 |
| Contents drawer                     | `js/contents.js` renders it; `js/main.js` handles open/close                                     |
| Page body and section shells        | `js/render.js`: builds `<main>` from the page data module                                       |
| Lead story, sidebar, byline         | `data/index.js`, `data/case-studies.js`, `data/km-standards-alignment.js`, `data/photography.js` |
| Highlight cards                     | `data/index.js`: `sections[0].items`                                                            |
| Career history                      | `data/index.js`: the `career` section                                                           |
| Skills and capabilities             | `data/index.js`: the `skills` section                                                           |
| Toolkit tools and practices         | `data/index.js`: the `toolkit` section                                                          |
| Training and education              | `data/index.js`: the `training` section                                                         |
| Contact details                     | all four HTML files: `.contact` block                                                           |
| Author portrait and byline          | `index.html` — `.author-card`; `js/render.js` — `.byline-avatar`                                 |
| Case-study copy                     | `data/case-studies.js`: the `#work` part                                                        |
| Current work (side projects, study)  | `data/case-studies.js`: the `#current` part                                                     |
| Earlier work, client sites          | `data/case-studies.js`: the `#earlier` part                                                     |
| Client site screenshots             | `assets/sites/`: six home-page captures                                                         |
| Engineering notes, code samples     | `data/case-studies.js`: the `#engineering` part                                                 |
| Evidence table and timeline         | `data/case-studies.js`: the `#evidence` part                                                    |
| Limits                              | `data/case-studies.js`: the `#limits` part                                                      |
| Standards mapping, framework tables | `data/km-standards-alignment.js`: one part per framework                                        |
| Photo plates and captions           | `data/photography.js`: the `#gallery` part                                                      |
| Journal handoff copy                | `data/photography.js`: the `#journal` part                                                      |
| Photo files                         | `assets/photography/`: nine plates, resized from `old/assets/images/`                           |
| LeaveNothing journal URL            | `data/photography.js`, in three places (hero CTA, notice box, journal section)                       |
| Lightbox                            | `js/lightbox.js` (stills, diagrams, and picture-desk plates)                                     |
| Case-study clips                    | `data/case-studies.js`: the seven `case-video` figures (cases A–E and G, plus the Asteroids card) |
| Clip playback                       | `js/video.js`: play in view, pause off screen, honour reduced motion                            |
| Clip files                          | `assets/video/`: seven clips, MP4 + WebM + WebP poster                                          |
| Clip source project                 | `video/`: the gitignored HyperFrames project that renders them                                  |
| Favicon                             | `assets/favicon-32.png`, `favicon-180.png`, `favicon-512.png`                                    |
| Colors, fonts, spacing              | `css/tokens.css` only                                                                            |
| Dark theme                          | `css/tokens.css`: the `[data-theme="dark"]` block                                               |
| Component styling                   | `css/styles.css`                                                                                 |
| PDF behavior                        | `css/print.css`                                                                                  |
| Theme bootstrap                     | all four HTML files: inline pre-paint script in `<head>`; toggle logic in `js/main.js`            |
| Print button, contents state, pager | `js/main.js`                                                                                     |
| Dateline and last updated           | `js/main.js`: `[data-dateline]`, `[data-updated]`                                               |

### Page structure

`index.html`

| #   | Section    | ID            | Role                                           |
| --- | ---------- | ------------- | ---------------------------------------------- |
| 01  | Highlights | `#highlights` | Nine project cards, four linking to full cases |
| 02  | Career     | `#career`     | Five roles, 2015–2026, employers anonymized    |
| 03  | Skills     | `#skills`     | Six capabilities                               |
| 04  | Toolkit    | `#toolkit`    | Tools and practices grouped by use             |
| 05  | Training   | `#training`   | Courses, awards, and education                 |
| —   | Contact    | `#contact`    | Email, LinkedIn, GitHub                        |

`case-studies.html`

| #   | Section      | ID             | Role                                                               |
| --- | ------------ | -------------- | ------------------------------------------------------------------ |
| 01  | Context      | `#problem`     | The documentation problem and its cost                             |
| 02  | How it fits  | `#system`      | The method, four capabilities, working principles                  |
| 03  | Case studies | `#work`        | Seven cases, with an at-a-glance index above them                  |
| 04  | Current work | `#current`     | Two side projects plus the AWS course and Boot.dev builds          |
| 05  | Earlier work | `#earlier`     | Six client sites, 2023                                             |
| 06  | Training     | `#training`    | Courses, awards, and education                                     |
| 07  | Engineering  | `#engineering` | Architecture, code samples, delivery choices                       |
| 08  | Evidence     | `#evidence`    | Output counts, sources, 2026 timeline                              |
| 09  | Limits       | `#limits`      | What is not proven                                                 |
| —   | Contact      | `#contact`     | Email, LinkedIn, GitHub                                            |

`km-standards-alignment.html`

| #   | Section    | ID           | Role                                               |
| --- | ---------- | ------------ | -------------------------------------------------- |
| 01  | Alignment  | `#alignment` | Framing and the five-framework summary table       |
| 02  | ISO 30401  | `#iso`       | Six management-system areas against the work       |
| 03  | CKM / MCKM | `#ckm`       | Certification coverage and the MCKM leadership bar |
| 04  | ITIL 4     | `#itil`      | Strategy, structuring, and tooling                 |
| 05  | KCS        | `#kcs`       | Solve and evolve loop, plus the Zendesk 0→1 build  |
| 06  | APQC       | `#apqc`      | Four levers; people and culture marked partial     |
| 07  | Limits     | `#limits`    | No certifications, no exec mandate, no case study  |
| —   | Contact    | `#contact`   | Email, LinkedIn, GitHub                            |

`photography.html`

| #   | Section     | ID         | Role                                           |
| --- | ----------- | ---------- | ---------------------------------------------- |
| 01  | Plates      | `#gallery` | Nine plates in a 3×3 grid, one from each of nine journal subjects |
| 02  | Field journal | `#journal` | Why the archive lives in LeaveNothing, plus the CTA |
| 03  | After hours | `#notes`   | Essay, interests, pull quote, and print note   |
| —   | Contact     | `#contact` | Email, LinkedIn, GitHub                        |

Section numbers, the contents labels in `data/contents.js`, the edition index in the lead
sidebar, and the CSS section comments must stay in sync. Section copy and records live in
`data/index.js`, `data/case-studies.js`, `data/km-standards-alignment.js`, and
`data/photography.js`; `js/render.js` builds the body before `main.js` runs.
`js/contents.js` renders the drawer list from its data before `main.js` wires up scroll-spy
and the pager. The `.section-next` pager is generated from the same rendered list at runtime,
so it follows the same order automatically. Deep links are re-aligned after the pager is
injected and again once the webfonts settle. The four pages cross-link from the top
navigation.

### Navigation and contents

The top navigation is page-level only and never changes shape: **Portfolio**, **Case
Studies**, **KM Standards**, and **Off the Clock**, with `aria-current="page"` on the active
page. It wraps to two rows below 1200px. Section links live in a floating contents drawer
instead of the header.

- The drawer is a native `<dialog>` on every page. A fixed vertical **Contents** tab on the
  right edge opens it on desktop; below 900px it becomes a bottom-right pill.
- The list is data-driven: `data/contents.js` holds one list per page, keyed by
  `<body data-page>`, and `js/contents.js` renders it before `main.js` wires up scroll-spy
  and the pager. The drawer shell stays in HTML, so its heading, close button, and
  accessibility labels are not rebuilt at runtime.
- The trigger starts with the `hidden` attribute. `main.js` reveals it only after the rendered
  contents list exists, so a failed data load never exposes a dead control. The page body is
  rendered from `data/*.js`, so JavaScript is required; `<noscript>` explains that and gives
  the contact email.
- Open and close work through the trigger, the close button, a backdrop click, and Escape.
  Focus moves into the drawer and returns to the trigger when it closes. The page behind it
  does not scroll while the drawer is open.
- The panel slides in from the right over 340ms with a fade on the backdrop. The trigger is
  hidden while the drawer is open so it cannot shift or peek through the backdrop.
  `prefers-reduced-motion` removes the animation.
- The drawer doubles as the scroll-spy source: the current section gets
  `aria-current="true"` and a teal inset rule, and the same list feeds the previous / next
  pagers at the end of each section.

### Anonymization policy

All employers are described by what they do, never by name:

| Period              | Label                                            |
| ------------------- | ------------------------------------------------ |
| Jan – Oct 2026      | B2B SaaS company selling into cloud marketplaces |
| Sep 2023 – Dec 2025 | HR SaaS company serving restaurant teams         |
| Mar – Aug 2023      | Web development agency serving Japanese clients  |
| Dec 2017 – Jan 2023 | On-demand delivery platform                      |
| Jan 2015 – Jan 2016 | E-commerce marketplace                           |

The six 2023 client sites are named and linked because they are public portfolio pieces:
HYEG, Life Support Center Tomonokai, Maeda Chiropractic, Mori No Shion, Aladdin, and
Hanamizuki Chiropractic. The internal invoice system is described, not linked.

Screenshots use `Cloud GTM Reference` and `CloudCo Docs` instead of the real brand. Do not
reintroduce employer names, product names, internal links, or customer details.

### American English

The copy uses American spelling and usage: anonymized, organized, optimized, analyzed,
labeled, behavior, color, center, specialized, modeled, toward, normalizes. Keep it that way
when editing.

## Themes

Light is the default: khaki `#f4ecdc`. Dark uses a green-tinted charcoal page
`#131c18`, raised surfaces `#1c2a24`, and panels `#22332c` — no pure black. The desk behind
the sheet is `#0a100e`.

- On first visit the theme follows the visitor's OS (`prefers-color-scheme`).
- The theme button in the masthead and in the footer toggles it. Both stay in sync, the visible
  label switches between **Dark mode** and **Light mode**, and the accessible name switches
  between **Switch to dark mode** and **Switch to light mode**.
- The choice is stored in `localStorage` under `showcase-theme` and survives reloads.
- The pre-paint bootstrap is inline in `<head>` so the attribute, theme-color meta, and stored
  choice are set before first paint — no white flash. `js/main.js` wires the toggles, labels,
  and OS listener. With JavaScript disabled the page shows the `<noscript>` notice instead of content.
- Print always renders light, whichever theme is active on screen.

Only the semantic roles change between themes: `--bg`, `--ink`, `--ink-2`, `--muted`,
`--muted-2`, `--teal-800`, `--rule`, `--stat-ink`, `--surface-raised`. `--forest` becomes a
lighter green panel in dark mode so panels, the code block, and button hovers read as raised
stock rather than black holes.

## Design tokens

| Token        | Value     | Role                                                 |
| ------------ | --------- | ---------------------------------------------------- |
| `--teal`     | `#00a385` | Accent fills, rules, markers: **not text on light** |
| `--teal-800` | `#00614f` | Derived: text-safe accent (6.33:1 on khaki)          |
| `--forest`   | `#00493a` | Dark panels, headings, strong numbers                |
| `--lint`     | `#d7d7a8` | Highlight wash                                       |
| `--khaki`    | `#f4ecdc` | Page background (light)                              |
| `--black`    | `#001f17` | Body text (light theme); dark ink is overridden      |

Dark mode is a full override of the semantic block, not a filter: the desk, sheet, raised
cards, and panels sit on four close but distinct surfaces, and product screenshots are dimmed
(`brightness(0.84)`) so light-UI captures do not glare off the dark page. The lightbox shows
them undimmed.

Typography: **Outfit** for display and UI labels, **Google Sans Flex** for body copy. The
Google Fonts request loads Outfit 400/500/600/700/800 and Google Sans Flex 400/500/600/700 —
the weights the CSS uses for the masthead, headlines, and labels.

**Body copy sits at 1.62 line-height** (`body`), with 1.55–1.6 on summaries and 1.5 on
figcaptions — all inside the 1.5–1.75 band, so line-height is not a lever here.

**Nothing in the label scale is below 11px.** A 2026-12-21 pass found 55 declarations between
0.5rem and 0.68rem — i.e. 8–11px — across the pills, table headers, captions, the case meta
line, the masthead ears, and the footer colophon. Small uppercase with wide tracking is the
newspaper voice, but at 8px it renders as mush at 100% zoom. The scale was remapped:
`0.5`–`0.56rem` all collapse to `0.6875rem` (11px), then `0.58 → 0.7`, `0.6 → 0.72`,
`0.62 → 0.74`, `0.64 → 0.76`, `0.66 → 0.78`, `0.68 → 0.8`. The sub-0.6rem spread was a
four-step ladder inside 1px — invisible as hierarchy, so collapsing it costs nothing. The
masthead tagline's `clamp()` floor was raised to match.

### Newspaper components

- `.sheet`: the ruled broadsheet that wraps the masthead, nav, main, and footer. It sets the
  outer border, the paper background, and the faint horizontal texture. The body behind it is
  the desk tone; a small responsive body padding and a soft shadow make the sheet read as
  paper on a desk. Both are removed in print.
- `.masthead`: utility strip (date, edition, theme toggle), then a three-column grid: left
  ear, centered kicker/title/tagline, right ear. The title is **The AGB Gazette**; the kicker
  is **Gelo Baring · Portfolio** on the portfolio and case studies, **Gelo Baring · KM
  Standards** on the mapping page, and **Gelo Baring · Off the Clock** on the picture desk. The title is a `<p>`, not the page `h1`; each page keeps one `h1` in the lead.
- `.paper-nav`: the page-level navigation bar. It is a wrapping flex row of bordered cells
  linking the four pages; links invert to ink when active or hovered. It is not a section
  index.
- `.toc` / `.toc-toggle`: the floating contents drawer and its fixed trigger. The drawer is
  a native `<dialog>` with a right-side panel, numbered section links, a close button, and a
  backdrop. The trigger is a vertical tab on desktop and a pill on small screens. Hidden in
  print.
- `.section-next`: previous / next links injected at the end of each section by `main.js`.
  They mirror the contents-drawer order and give the reader a way to keep moving without
  scrolling back to the top. Hidden in print.
- `.colophon__top`: the **Back to top** link in the footer. Hidden in print.
- Page transitions — `@view-transition { navigation: auto; }` in `styles.css` enables
  cross-document view transitions. The root snapshots use a 5deg paper fold (2.5deg below
  600px) for 300ms with a light opacity fade. Chrome/Edge 126+ and Safari 18.2+ animate it;
  Firefox ignores the rule and navigates instantly. Same-page anchors and external links do
  not animate, and `prefers-reduced-motion` turns the fold off.
- Dateline — `js/main.js` fills `[data-dateline]` with today's date in `Asia/Manila` and
  `[data-updated]` with `document.lastModified`. The static text in the HTML is the no-JS
  fallback; changing a page updates its footer stamp automatically.
- `.lead`: the lead story grid: headline, deck, byline, and calls to action on the left; a
  signature, stat box, and notice on the right. The detail page swaps the stat box for an
  edition index.
- `.highlights` / `.hl-card`: the nine-card portfolio grid. Two columns at 760px, three at
  1060px. Each card is a flex column so the link sits at the bottom, and the link's `::after`
  covers the card for a full-card target. Cards carry `P. 01`–`P. 09` page labels.
- `.skills` / `.skill`: a hairline grid of six capabilities. Same breakpoints as the
  highlights grid, with automatic `01`–`06` numbering.
- `.toolkit` / `.toolkit-card`: the six tool groups as two CSS columns with a
  `column-rule` between them; each card is a rule-topped block that cannot be split across
  the column (`break-inside: avoid`). Columns rather than a grid because the groups are
  wildly different lengths — a grid row would stretch the short group into empty space.
  One column below 760px.
- `.projects` / `.project`: the project grid used by current work (one column, two from
  760px). `.project--wide` spans both columns and splits into a screenshot and a
  `.project__body` text column at 760px; the two side-project cards use it.
  `.project--wide.project--flip` moves the screenshot to the second column so the pair
  alternates. Below 760px both stack picture-first.
- `.training` / `.training__item`: the training and education grid: three columns on
  desktop, two at 760px, one on phones. Each item carries a provider/date label.
- `.interests` / `.interest`: the four-card after-hours grid on the picture desk: four
  columns on desktop, two at 700px, one on phones.
- `.case` / `.case-grid`: each case study is a feature with a ruled head, a body column, and
  a sidebar for facts and links. The head carries the kicker, headline, summary, a `.case-meta`
  line (role and span), the skill pills, and a `.case-shows` takeaway; the measured numbers
  stay in the sidebar. **Every case opens with a `3px double` rule**, including the first:
  `#work` now starts with the lede and the `.glance` index, so Case A needs the separator as
  much as the rest. (The old `.case:first-of-type { border-top: 0 }` was written when Case A
  sat directly under the section head; it is gone.)
- `.glance`: the seven-case index table at the top of `#work`: case, one-line purpose, skills,
  span, each row linking to its case. It replaces the old `.paths` jump list.
- `.flow`: the four-step method grid (find the truth, decide what matters, make it usable,
  keep it current) in `#system`.
- `.capabilities` / `.capability`: the four capability cards in `#system` (knowledge
  management, enablement and learning, web and front-end, AI and automation), each with a
  label, a headline, a description, and `.capability__proof` links to the work that shows it.
- `.plates-grid` / `.plate`: the picture-desk grid. CSS grid: one column on phones, two from
  620px, three from 960px, so the nine plates land as a 3×3 on desktop. Each `.plate` is a
  bordered figure with a plate number, title, subject, and a one-line note. Grid tiles crop to
  a uniform 4:3 with `object-fit: cover`; the lightbox and the journal show each frame
  uncropped. The crops are disabled in print.
- `.lightbox`: the native `<dialog>` viewer injected by `js/lightbox.js` and shared by the
  case-study stills and the picture-desk plates. Arrow keys move within a group; Escape and
  the close button dismiss it and return focus to the link that opened it. Each link points at
  the full-size file; the script intercepts the click. Groups come from `data-lightbox-group`
  (`case-a` … `case-g`, `current`, `sites`).
- `.case-video`: a clip: a bordered frame holding the `<video>`, a `figcaption`
  row with the caption and a play/pause button, and a still that only shows in print. The
  button sits under the frame, never over the picture. It carries the case-study openings and
  the Asteroids card. `js/video.js` starts the clip when half
  of it is on screen, pauses it when it leaves, and leaves it still under
  `prefers-reduced-motion: reduce`. There is no `autoplay` attribute; the script decides.
- `.field-notes` / `.pullquote`: the after-hours essay and the ruled pull quote on the picture desk.
- `.code-tabs`: the tabbed code showcase in the engineering section: a `role="tablist"` row
  over `role="tabpanel"` panels, each panel reusing `.code-wrap` for its caption and `<pre>`.
  Selection and arrow / Home / End keys are wired in `main.js` (roving tabindex, one panel at
  a time). The wrapper keeps `id="code-snippets"`, which Case A links to. Print hides the tab
  bar and stacks every sample.
- `.pills`: a list reset, so pill lists can use `<ul>` / `<li>` without browser markers or
  indentation. The case studies content still uses `<span class="pill">` inside `.pills`.

### Contrast (measured, not assumed)

Light theme:

| Pair                            | Ratio      | Verdict                   |
| ------------------------------- | ---------- | ------------------------- |
| Ink `#001f17` on khaki          | 14.80:1    | AAA                       |
| Forest `#00493a` on khaki       | 8.88:1     | AAA                       |
| `--teal-800` `#00614f` on khaki | 6.33:1     | AA                        |
| Muted `#4a5f56` on khaki        | 5.84:1     | AA                        |
| **Teal `#00a385` on khaki**     | **2.72:1** | **Fails: graphics only** |

Dark theme, measured against the page `#0f1211`:

| Pair                            | Ratio   | Verdict |
| ------------------------------- | ------- | ------- |
| Ink `#ded4bd` on page           | 12.79:1 | AAA     |
| Ink-2 `#c2ccbb` on page         | 11.34:1 | AAA     |
| `--teal-900` `#85d5c3` on page  | 11.03:1 | AAA     |
| `--teal-800` `#67bfac` on page  | 8.63:1  | AAA     |
| Muted `#8a9990` on page         | 6.31:1  | AAA     |

`--muted-2` collapses into `--muted` in dark mode. The raised surface sits only 1.16:1 above
the page, so a second, dimmer step cannot clear 4.5:1 on it — one secondary level is better
than shipping one that fails.

On raised `#1a2220` surfaces: ink 11.02, ink-2 9.78, accent 7.44, muted 5.44.
On panels `#1e2825`: ink 10.29, accent 6.95, muted 5.08.

Two rules the dark theme is built on, both learned the hard way:

1. **The reading surface is nearly neutral.** `#0f1211` is ~9% saturation: a charcoal with a
   whisper of green, not a green panel. Long-form text on a saturated surface reads tinted
   and tiring. The green identity lives in the accents, in the raised cards (`#1a2220`), and
   in the panels (`#1e2825`) — surfaces that hold less text and can carry more colour. The
   desk (`#070a09`) stays a shade darker than the sheet, so the page still reads as a lit
   sheet on a desk rather than a hole in one.
2. **The ladder is shallower than light mode's, and that is deliberate.** Light runs
   14.8 → 12.2 → 5.8 → 4.6; dark runs 12.8 → 11.3 → 6.3. Copying light's *ratio* (muted at
   ~39% of ink) would push the floor under 4.5:1. The 2026-12-21 revision pulled the whole
   ladder down from 14.8/9.9/8.3/11.9: every pair passed AAA, but at those levels secondary
   copy competed with the body text and the accents glowed, which read as flat and washed
   out. High contrast is not the same thing as hierarchy.

If you add a color, measure it in both themes before it becomes text.

## Content accuracy

The site's argument is that claims are verified. Keep it that way. Headline figures and where
to re-check them:

| Claim                                    | Where                                                                                                                                                    |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 507 terms, 1,477 cross-links     | `marketplaceglossary-prototype-gelobaring/data/terms.js`                                                                                                 |
| 21 paths / 269 steps                     | `.../data/learning-paths.js`                                                                                                                             |
| 37 walkthroughs / 194 steps / 486 checks | `.../data/walkthroughs.js`                                                                                                                               |
| 36 comparison rows                       | `.../app/compare-data.js` (derived from aliases)                                                                                                         |
| 1,761 feed entries, 13 monitored sources | `.../data/whats-new.js`, `.../scripts/fetch-whats-new.js`                                                                                                |
| 319 commits                              | `git -C marketplaceglossary-prototype-gelobaring rev-list --count HEAD`                                                                                  |
| ~11k lines hand-written app code         | reference repo, excluding `data/`, `temp/`, and `scripts/`                                                                                               |
| 5 editions, 43 topics, 15 published      | briefing-platform repo, `data/`                                                                                                                          |
| 13 modules, 13 quizzes, 146 questions    | `lms-courses/training-modules/`, `lms-courses/quiz-content/`                                                                                             |
| 246-row source map, weeks 1–6            | `lms-courses/contexts/source-map.md`                                                                                                              |
| 108 commits                              | `git -C lms-courses rev-list --count HEAD`                                                                                                               |
| 7 agent specs / 554 lines                | `cloud-marketplace-news-universal-guide/contexts/agents/`                                                                                         |
| 777-line writing guide                   | `cloud-marketplace-news-universal-guide/contexts/writing-guide.md`                                                                                |
| ~170-entry decision log                  | `cloud-marketplace-news-universal-guide/contexts/features.md`, `marketplaceglossary-prototype-gelobaring/TODOFORLATER.md`, and project changelogs |
| 178-source inventory                     | `marketplaceglossary-prototype-gelobaring/info-sources.md` (unique URLs)                                                                                 |
| 295-line project manual                  | `marketplaceglossary-prototype-gelobaring/AGENTS.md`                                                                                                     |
| 23 lessons, 40 corrections + 3 gaps      | `aws-ccp-coursework/aws-clf-c02-flagged-content-and-changes.md`                                                                                          |
| Furlinks capstone: 2023, six contributors | `WD20P-Capstone-Furlinks/composer.json`; `git -C WD20P-Capstone-Furlinks shortlog -sne`                                                                  |
| Full-stack rebuilds: 65 tests            | `furlinks-adoption-project/` (31), `Voltec Projects/loopus-invoice-project/` (34)                                                                        |
| Grounded assistant: ~1,100 docs, 8 tests | `bootdev-projs/ai-bot/` (`data/services.json`, `data/guides.json`, `tests/`)                                                                             |
| Help-center migration                    | Staff work; no repo. Screenshot is the public help center (employer anonymized in copy)                                                                  |
| Three Boot.dev builds                    | `bootdev-projs/static-site-gen/`, `bootdev-projs/asteroids-py/`, `bootdev-projs/bookbot/`                                                                 |
| Gelo’s Toolkit: 24 tools, 67 tests       | `fun-projs/gelo-toolkit/js/registry.js` (`TOOLS`), `npm test` in `fun-projs/gelo-toolkit/`                                                                |
| Gubat map: 4,508 buildings, 244 tests    | `fun-projs/gubat-interactive-map-proj/SITE-DETAILS.md` (data tables); `node --test tests/*.test.cjs tests/*.test.mjs tests/tools/*.test.mjs`             |

Career claims come from the LinkedIn profile text, not from repository evidence. Re-check them
against the profile before publishing:

| Claim                                   | Source                                                               |
| --------------------------------------- | -------------------------------------------------------------------- |
| Five roles, Jan 2015 – Oct 2026         | LinkedIn profile, Experience                                         |
| HR SaaS role, Sep 2023 – Dec 2025       | LinkedIn profile; two titles in one tenure                           |
| Agency role, Mar – Aug 2023             | LinkedIn profile                                                     |
| Delivery platform, Dec 2017 – Jan 2023  | LinkedIn profile                                                     |
| Marketplace role, Jan 2015 – Jan 2016   | LinkedIn profile                                                     |
| Six client sites, Mar – Jul 2023        | Live URLs linked in `#earlier`; dates from the profile/project notes |
| Internal invoice system, Apr – May 2023 | Internal tool; not linked publicly                                   |

Deliberate wording choices:

- **8 pages**, not 10 — the two `temp/` samples are not production pages.
- **~11k lines** of hand-written application code, excluding data modules and tooling
  (`app/`, page scripts, CSS, and HTML). Including the ingestion script and the `temp/`
  samples pushes the count to ~13.7k; the site uses the narrower, deployable figure.
- **Cross-links** (`related`) are hand-authored.
- **Term difficulty is assigned per term against a rubric**, not derived from data.
- **Comparison rows are derived from the alias graph**, not parsed from prose.
- **13 monitored sources** feed the archive; a separate **16-source monitoring set** drives the
  AI agents. They are different systems and are labeled separately.
- **Curriculum scope**: weeks 1–4 are drafted; weeks 5–6 and the capstone are mapped only.
- **Answer key**: only Week 1–2 keys are hashed, and the file itself says the hashing is
  obfuscation, not security.
- **Earlier roles carry no invented metrics.** The site states scope and responsibilities, not
  percentages or impact figures, because none were measured or recorded.
- **Furlinks is two things, kept apart.** The 2023 capstone was a six-person team (not solo
  work); the 2026 rebuild in Case E is solo. The copy does not claim sole authorship of the
  original. The original repository has six contributors.
- **The Boot.dev builds are guided coursework.** Asteroids, BookBot, and the static site
  generator are labeled as such; repository links are shared on request. The static site
  generator, Gelo’s Toolkit, and the Gubat map are the three earlier cards with a live page to
  link to. The last two are self-directed side projects, not coursework: Gelo’s Toolkit has 24
  tools in five role categories with 67 unit tests, and the Gubat map has 4,508
  satellite-derived building footprints with 244 tests. The grounded assistant (Case G) began
  as a Boot.dev function-calling exercise and was rebuilt self-directed — the copy states that
  origin.
- **The Gubat map is a port, and carries other people’s data.** It is built after
  [mrdoob/slop-newyork](https://github.com/mrdoob/slop-newyork) (MIT; the licence travels with
  the repo, not the portfolio card), with streets, coastline, blocks, water, landmarks and
  street trees from OpenStreetMap (ODbL 1.0) and building footprints from Microsoft Global ML
  (CDLA Permissive 2.0) merged with Google Open Buildings v3 (CC BY-4.0 / ODbL). The card copy
  credits OpenStreetMap and the satellite-derived footprints; the map itself shows its own
  credits on screen. Keep those notices in the project’s `README.md` and generated headers,
  and never hand-edit its generated `js/*-geodata.js` files.
- **Repository links are not published.** The capstone and coursework cards name the work and
  stack but link to no repository. The footer says links are shared on request; keep those in
  sync if that policy changes.
- **Current work is separated from earlier work.** `#current` holds the two side projects and
  the AWS course and Boot.dev builds (live and ongoing); `#earlier` holds only the six 2023
  client sites. Keep the split when adding a project: if it is still being worked on, it goes
  in `#current`.
- **Every employer is anonymized.** Client sites remain named and linked; the internal
  invoice system is anonymized in Case E. (The old `#system` copy named the employer once; the
  2026-12-21 rewrite removed it.) The help-center screenshot (Case F) shows the public
  help center as-is, while the surrounding copy stays anonymized.
- **Output counts are not impact metrics.** Usage, completion, and repeat-question volume were
  not instrumented; the limits section says so.

## Publish it

GitHub Pages, no build required:

1. Deploy `gelobaring-intro/` as the site root (or a subpath).
2. Update the absolute URLs if the deployment path is not
   `https://gelogabz.github.io/gelobaring-intro/`:
   - `<link rel="canonical">` on all four pages
   - `og:url` on all four pages
   - `og:image` and `twitter:image` (the work pages use `og-card.png`; the picture desk uses
     `og-photography.png`)
   - `url` in the JSON-LD blocks on all four pages
   - `<loc>` entries in `sitemap.xml`, and the `Sitemap:` line in `robots.txt`
3. Commit `index.html`, `case-studies.html`, `photography.html`, `robots.txt`, `sitemap.xml`,
   `css/`, `js/`, `assets/` (including `assets/video/`), `markdown_versions/`, `.gitignore`,
   `README.md`, and this guide. `package.json`, `tests/`, and `tools/` are optional in
   production; commit them if you want the checks to travel with the repo. Do **not** commit
   `video/` (the HyperFrames source); it is gitignored as `/video/`.
4. **Do not** commit `SHOWCASE-BRIEFING.md`, `SHOWCASE-COMMENTS.md`, the `old/` folder, the
   parent workspace, `AGENTS.md` files, or `contexts/` directories. The `.gitignore`
   already excludes `old/`, `showcase-comments.md`, `.DS_Store`, `*.pdf`, and `/video/`.

   > **The `/video/` slash is load-bearing.** An unanchored `video/` pattern also matches
   > `assets/video/`, which silently keeps the shipped clips out of the repo — they 404 on the
   > live site while every local test still passes. `assets/video/` **must** be committed.

The work pages use `assets/og-card.png` (1200×630). The picture desk uses
`assets/og-photography.png` (1200×630), built from the sea-of-clouds plate. If you change a
headline or masthead, regenerate the relevant card:

```sh
magick -background none assets/og-card.svg -resize 1200x630 assets/og-card.png
```

Without ImageMagick, screenshot the SVG at 1200×630 in a headless browser and save the result
over `assets/og-card.png`. The photography card is rendered from a small HTML overlay on the
photo; re-render it the same way if the copy changes.

### Privacy check before publishing

- Every employer is anonymized **in the copy**. The product screenshots use
  `Cloud GTM Reference` / `CloudCo Docs` rather than the real brand. **One deliberate
  exception:** the Case F help-center screenshot is the public help center as-is, brand
  visible, because the site is public anyway (Gelo's call, 2026-12-07). Product names and
  internal links still stay out of all four pages.
- Client sites **are named**, with links to the live sites. That is intentional: they are
  public work and the links are the evidence. Do not add client contact details, contract
  values, or unpublished material.
- Client-site cards now include home-page screenshots. These are public pages, but several
  show recognizable people (Lifesuppo, Maeda, Hanamizuki, Aladdin). Confirm the client is
  comfortable with the capture before publishing or swapping one; do not add private pages,
  logged-in views, or customer data.
- Repository links for the capstone and Boot.dev builds are intentionally omitted. The footer
  says repository links are shared on request. Do not add them back without updating that
  sentence. Gelo’s Toolkit’s repository is public (and links to its live page), but the card
  follows the same rule: live page only.
- Two of the source repositories are public and still contain real brand names, internal
  docs, and `contexts/` material. Either sanitize them or do not link them from the
  site. The exact paths are in the private briefing.
- `showcase-comments.md` is interview-prep material and must not be tracked or deployed. It
  has been moved to `../private/SHOWCASE-COMMENTS.md`.
- The `old/` folder is the previous personal site and contains personal photos and the old
  employer logo. It is ignored by git and must not be deployed. The picture desk uses only
  the resized copies in `assets/photography/`.
- Some plates include recognizable people. Confirm you have permission to publish a face
  before adding or swapping a photo.
- Keep customer names, revenue figures, internal Slack links, and unredacted strategy docs out
  of all four pages and any public repo.

## Assets and screenshots

Screenshots are 1440px wide. Each has a WebP source, a PNG fallback, and 720w variants:

```html
<picture>
  <source
    srcset="assets/02-compare-720.webp 720w, assets/02-compare.webp 1440w"
    sizes="(min-width: 1180px) 1100px, 100vw"
    type="image/webp"
  />
  <img
    src="assets/02-compare.png"
    srcset="assets/02-compare-720.png 720w, assets/02-compare.png 1440w"
    sizes="(min-width: 1180px) 1100px, 100vw"
    width="1440"
    height="1500"
    ...
  />
</picture>
```

- Keep the declared `width` and `height` equal to the real file dimensions; a mismatch causes
  layout shift. `04-whats-new.png` is 1440×1400.
- The 720w files are generated with `sips --resampleWidth 720` (PNG) and
  `cwebp -resize 720 0` (WebP). Regenerate them if a screenshot changes.
- Images below the fold use `loading="lazy"`. `main.js` switches them to eager on
  `beforeprint` so the PDF is not full of blank frames.
- The two diagrams are SVG so they stay sharp in print and at any zoom.
- On mobile, wide tables and diagrams scroll inside labeled regions (`tabindex="0"`,
  `role="region"`); no page scrolls horizontally.

### Client site screenshots

The six 2023 client cards in `#earlier` each carry a home-page capture in `assets/sites/`.
Captures are taken at 1440×900 with a headless browser, then resized to 800×500 and 400×250:

- `slug-800.jpg/.webp`: 2x card image, 800×500
- `slug-400.jpg/.webp`: 1x fallback, 400×250

The JPEGs use quality 72 and the WebPs use `cwebp -q 80` (800w) or `-q 78` (400w). Images are
`loading="lazy"`, declared 800×500, and use the card grid's `sizes`. HYEG links to
`https://www.hyeg.jp/`; the old `/s/` path now returns a 404. Re-capture a site if its home
page changes, and keep the frame free of cookie banners, logged-in views, or personal data.

### Case-study clips

Each 2026 case study opens with a ten-second, silent, looping clip of the interface working,
shot from the real prototypes. They live in `assets/video/`:

- `case-{a,b,c,d}.mp4`: H.264, CRF 23, 1600×900
- `case-{a,b,c,d}.webm`: VP9
- `case-{a,b,c,d}-poster.webp`: the first-frame still, used as the `poster` and the print image

The clips are muted and loop, so they may autoplay; `js/video.js` — not the markup — decides
when. There is deliberately no `autoplay` attribute, so a reader with reduced motion (or no
JavaScript) sees the poster and a Play button and nothing moves on its own. The caption text
and the play/pause button live in the figure's `figcaption`, never over the picture.

The print-only `.case-video__still` is loaded **eagerly** on purpose: it is `display: none` on
screen, and a lazy image inside a hidden frame never loads, which would stall the browser
test's image check. It is the same poster file, so it comes from cache.

They are built from a HyperFrames project in `video/` (gitignored, not deployed). That folder
holds seven films (`video/films/case-{a,b,c,d,e,g}/` and `video/films/asteroids/`), the capture
and render helpers (`video/tools/`), the source plates (`video/plates/`), and the renders
(`video/renders/`). `video/tools/render-all.sh` writes the MP4/WebM/poster set; copy the output
into `assets/video/` after a re-render. Bloat is expected here — the seven clips are ~26 MB
together. The Asteroids film is the only one built on real recorded gameplay rather than still
plates: the game's motion is the point, so it plays a trimmed `<video>` clip instead.

### Author portrait assets

The byline avatar and the contact portrait come from `old/assets/images/20210310_215950.jpg`.
The original is 6528×4896 with EXIF orientation 6 (rotate 90° clockwise). Browsers apply
that tag, but command-line tools do not, so crop from the browser-oriented 4896×6528 image
or bake the rotation first.

- `gelo-avatar-80.jpg/.webp` and `-160`: 1x/2x for the 32px circular byline avatar on all
  four pages. Decorative (`alt=""`) because “By Gelo Baring” is adjacent.
- `gelo-portrait-320.jpg/.webp` and `-640`: 1x/2x for the 160×200 contact portrait in the
  portfolio footer. The crop is 4:5 and keeps the full face and chest, not just the head.

Crops are taken with browser canvas from the oriented image, exported as JPEG, then converted
with `cwebp -q 82`. Keep the `<img>` `width` and `height` equal to the display size (32×32,
160×200) so the box is reserved before the file loads. The contact portrait is lazy-loaded.
The original stays in `old/` and is gitignored. In print, the small byline avatar is hidden
because it turns into a dark dot; the larger contact portrait is kept.

### Photography assets

The picture desk shows nine plates, one from each of nine subjects in the LeaveNothing journal
taxonomy (mountains, forest, coast, water, plants, people, built, churches, sky). They were
drawn from the full set in `old/assets/images/` and resized into `assets/photography/`. Each
plate has at least four web files:

- `slug.jpg` and `slug.webp`: 1600px on the long edge, used as the high-density `srcset`
  candidate and, through its WebP source, by the lightbox.
- `slug-800.jpg` and `slug-800.webp`: 800px on the long edge, the default grid image.

The two portrait plates (`08-crater-lake`, `27-rain-lilies`) also ship `slug-1200.jpg` and
`slug-1200.webp` at 1200×900. Without that middle step the browser jumps from 600w to 1200w
on phones and downloads twice the bytes it needs.

The JPEGs are made with `sips -Z 1600` (and `800`), then converted with `cwebp -q 78` (and
`-q 72`). Strip the EXIF block from new JPEGs after resizing so location data does not ship;
`cwebp` does not copy metadata by default. Keep the `width` and `height` attributes in the
HTML equal to the 1600px file's real dimensions. The originals stay in `old/`; do not link to
them from the site.

The nine plates are the only photo assets kept in `assets/photography/`. The other 27 sets
were deleted when the page became a nine-plate selection; the full collection lives in the
LeaveNothing repo, which has its own copies under `src/assets/photography/`. To swap a plate,
keep the same file pattern and update the `<picture>` `srcset`, `width`, `height`, alt text,
and caption together.

Plate 09 (`40-daraga-church-mayon`) was copied from the LeaveNothing repo to cover the
`churches` subject, which the portfolio set did not have. It was resized to 1600×1200 and
800×600, and the EXIF block was stripped.

## Accessibility checklist

- [x] Skip link, single `h1` per page, page-level `contentinfo` footer outside `<main>`
- [x] Heading order: `h1` → `h2` → `h3`/`h4`, no skipped levels
- [x] Every `figcaption` is inside its `<figure>`
- [x] Data tables use `<th scope="col">` and `<th scope="row">`
- [x] Wide tables and diagrams are keyboard-focusable and labeled
- [x] Page navigation is four links with `aria-current="page"` on the active page
- [x] Contents drawer is a native `<dialog>`: trigger, close button, Escape, and backdrop
      click all dismiss it; focus enters and returns; background scroll locks
- [x] Contents trigger is revealed by JavaScript, so it never appears as a dead control
- [x] Theme toggle is a real `button`; its visible label and accessible name both describe the
      action
- [x] Keyboard-visible focus on all interactive elements
- [x] Picture-desk lightbox and case-study stills share one native `<dialog>` viewer with
      arrow-key navigation, Escape, and a close button
- [x] Case-study clips are muted, loop, and never carry `autoplay`; `js/video.js` plays them
      only while half in view and pauses them off screen and on tab hide
- [x] Clips carry a labelled play/pause button, a poster, and a text alternative; reduced
      motion shows the poster and never starts a clip on its own
- [x] Every plate has alt text and a visible caption; the grid reflows to one column on phones
- [x] Contrast measured for every text/background pair
- [x] `prefers-reduced-motion` respected
- [x] All images have alt text (decorative signature and byline avatar use `alt=""`)
- [x] Responsive from 320px to 1440px, no page-level horizontal scroll
- [x] Press states use the independent `translate` property, never `transform`. Several
      controls are positioned with a transform of their own (the contents trigger is
      `translateY(-50%)`); a `transform` in an `:active` rule replaces it rather than adding
      to it, and the control jumps by half its height on press
- [x] Touch: `touch-action: manipulation` and an intentional tap highlight on controls;
      pager links, back-to-top, and the two small buttons raised to a 44px minimum on
      coarse pointers (`@media (pointer: coarse)`), so the desktop chrome stays tight
- [x] Figures that sit in a column (the lead stat box, `td.num`) use
      `font-variant-numeric: tabular-nums`
- [x] `<noscript>` notice explains the JavaScript requirement and gives the contact email
- [ ] Verify tab order once in a real browser after editing
- [ ] Run one screen-reader pass (VoiceOver or NVDA) before publishing

## Markdown export

`markdown_versions/` holds a plain-Markdown copy of all four pages, for sending the content to
a person or an AI agent without opening the site. The site stays JavaScript-rendered; this is
the escape hatch.

The files are **generated, never hand-written**. `tools/markdown.mjs` opens each page in a
headless browser, walks the rendered DOM, and writes Markdown; `tools/build-markdown.mjs`
(`npm run markdown`) writes the four files. Because the source is the rendered page, the text
matches what the site shows, including anything built by `js/render.js`.

```sh
npm run markdown     # rewrite markdown_versions/*.md
```

`tests/markdown.test.mjs` regenerates the same output in memory and compares it with the
committed files, so **`npm test` fails when the Markdown falls behind the site**. Run
`npm run markdown` after any content change and commit both.

How the converter reads the page:

- Headings keep their level; a section's `.section-num` is folded into its `h2` (`## 01 · …`).
- `.pills` becomes one `**Skills:**` or `**Tags:**` line instead of a bullet list.
- `.case-meta`, `.hl-card__meta`, and `.lead__byline` join their spans with ` · `, because
  the site separates them with CSS rather than characters.
- `.glance`, the standards tables, and the evidence table become GFM tables; `<pre>` becomes a
  fenced code block; `<dl>` becomes a `- **Term**: definition` list.
- Images and clips become `![alt text](path)` — the description travels, the file does not.
  Decorative images (`alt=""`), buttons, icons, the contents dialog, and the section pagers are
  dropped.
- Links to the other pages are absolute (the live site); same-page links stay as `#anchors`.
- Contact details are read from the footer, so they stay in step with it.

## Print

`css/print.css` is loaded with `media="print"`:

- The sheet drops its desk frame and paper texture and prints white. The masthead keeps its
  rules and ears; the title prints at 40pt.
- Panels invert to white; links print black and external URLs expand in parentheses.
- Output is A4 with 16mm margins. Measured in Chrome at 2026-12-21: the portfolio is 8 pages,
  the detail page is 41, the standards page is 8, and the picture desk is 4. The detail page is
  long by design (seven cases with clips and screenshots); the counts drift as content changes,
  so re-measure rather than trusting them.
- The lead collapses to one column, with the stat/index and notice boxes side by side beneath.
- Screenshots cap at 260px; tall screenshots at 340px; client-site captures cap at 150px and
  stay top-aligned; diagrams stop scrolling and shrink to the page width. A case-study clip
  prints its poster still (capped at 300px) and drops the play/pause button.
- `.case` is allowed to break across pages; individual figures, clips, notes, flow steps,
  capability cards, roles, projects, client-site cards, highlight cards, skills, and toolkit
  cards stay intact. Headings never split from their following content.
- The highlights, skills, toolkit, projects, client-site, flow, capability, and principle
  grids collapse to a single column for print, and `.project--wide` stacks its picture above
  the text. The picture-desk grid prints in three columns, and each plate stays whole.
- The theme toggle, page nav, contents drawer and trigger, section pager, back-to-top link,
  progress bar, hero CTAs, clip transport controls, and lightbox are hidden.
- The small byline avatar is hidden; the 160×200 contact portrait prints with its caption.
- Print from any page's **Print / save as PDF** button, or `Ctrl/Cmd + P`.

## Known gaps

- No automated visual regression check yet. Link, asset, accessibility, and behavior checks live in
  `tests/`; live third-party URLs are not requested by the suite.
- Some accessibility work in the source projects is incomplete; the detail page says so in
  **Limits**.
- Impact is not measured. There is no usage analytics, completion data, or repeat-question
  count; the detail page states that in **Limits** rather than inventing a number.
- The canonical URLs are defaults. Update them if the site moves.
- The detail page is long by design. The contents drawer, the previous / next links at the end
  of each section, the edition index in the lead sidebar, the `.glance` index at the top of
  `#work`, and per-case deep links (`#case-a` … `#case-g`) are the way through it.
- Client sites link to live pages; the AWS course and the Boot.dev builds carry screenshots.
  The static site generator, Gelo’s Toolkit, and the Gubat map have hosted pages of their own,
  so those are the three current-work cards with an external link. The Gubat map needs a
  WebGPU browser (Chrome/Edge 113+, Safari 26+); the card does not say so.
- The picture desk uses a plain CSS grid, not a layout library. The nine plates read
  left-to-right across each row, so the plate numbers run in order.
- Photo dates come from EXIF where the file has it; a few frames are undated and labeled only
  **Philippines**. Locations are kept general on purpose. Add a place name only when it is
  verified.
- The photo originals stay in the gitignored `old/` folder. Only the resized copies in
  `assets/photography/` are deployable.

## Internal docs

- `../private/SHOWCASE-BRIEFING.md`: private prep notes, evidence index, interview talking points,
  and claims to avoid. **Not for publication.**
