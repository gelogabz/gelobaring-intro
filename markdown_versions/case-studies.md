<!-- Generated from https://gelogabz.github.io/gelobaring-intro/case-studies.html by tools/build-markdown.mjs. Do not edit by hand: run `npm run markdown` after any content change. -->

_Eight case studies, current and earlier work, training, engineering, evidence, and limits._

_The AGB Gazette · Case Studies Edition · <https://gelogabz.github.io/gelobaring-intro/case-studies.html>_

---

# The work in detail.

Eight projects, from a knowledge-system reference to two full-stack applications, a grounded assistant, and a source-grounded learning-library pipeline. Each case covers the problem, what I built, the decisions behind it, and the limits of the evidence.

Every number on this page is one I can point at. Where a figure comes from a prototype and not from production use, the case says so. Anything I could not verify stayed off the page, and the Limits section collects what the work does not prove.

Read one case or read them in order. Case A is the deepest single example. Case F is the one that ran against a live help center, where the customer-facing coverage could not go dark.

By Gelo Baring · Philippines · UTC+8 · 2015–2026

[Back to portfolio](https://gelogabz.github.io/gelobaring-intro/index.html)

[Email me](mailto:gabrielgelo93@gmail.com)

**Inside this edition**

1. [01 Context](#problem)
2. [02 How it fits](#system)
3. [03 Case studies](#work)
4. [04 Current work](#current)
5. [05 Earlier work](#earlier)
6. [06 Training](#training)
7. [07 Engineering](#engineering)
8. [08 Evidence](#evidence)
9. [09 Limits](#limits)

**Scope**

Eight cases, current and earlier work, training, and the evidence behind them.

[Back to the portfolio →](https://gelogabz.github.io/gelobaring-intro/index.html)

[How this maps to KM standards →](https://gelogabz.github.io/gelobaring-intro/km-standards-alignment.html)

## 01 · Complex work, badly documented.

The knowledge that runs a business is usually load-bearing and scattered across six documentation sites, three internal docs, and one person who happens to know. I have spent eleven years making that knowledge legible, teachable, and current.

The clearest example is cloud marketplaces. They are where software companies list, price, and sell through AWS, Microsoft, Google, Snowflake, and Oracle, and the rules are contractual, regional, and different on every platform. A sales team has to answer *“can this customer pay from their committed cloud spend?”* or *“who authorizes a channel resale in EMEA?”* and the same concept is called a **CPPO** on AWS, an **MPO** on Azure, and an **MCPO** on Google. Searching any of those acronyms returns marketing pages, not definitions.

**One concept, five vocabularies**

| Concept | AWS | Microsoft | Google Cloud |
| --- | --- | --- | --- |
| **Channel resale offer** | Channel Partner Private Offer (CPPO) | Multiparty Private Offer (MPO) | Marketplace Channel Private Offer (MCPO) |
| **Contract of record** | Agreement | Entitlement | Subscription |
| **Committed spend** | Enterprise Discount Program (EDP) | MACC | Committed Use Discount |

That is one instance of a pattern I keep meeting: a help center organized around the ticketing queue, a curriculum that does not exist, an internal tool nobody maintains. The fix is never more documentation. It is *one place* where the vocabulary, the mechanics, and the next action live together and stay current.

## 02 · How the work fits together.

A glossary, a help center, a curriculum, two Laravel applications, a 3D map of my hometown. Different mediums, one method: find where the truth lives, decide what a reader needs, make it usable, and keep it current. What changes between projects is the format, not the discipline.

1. **Find the truth** — Every project starts from the source that decides things: the platform contracts behind a marketplace term, the tickets behind a help center, the official blueprint behind a course, the real street network behind a map.
2. **Decide what matters** — Knowing a thing and publishing it are different calls. Candidates get scored, most of them are cut, and the reason is written down.
3. **Make it usable** — The reader ends up with one place where the vocabulary, the mechanics, and the next action live together: a search, a path, a walkthrough, a working form, or a map.
4. **Keep it current** — Sources are watched, claims carry citations, and a review gate stands between a draft and a reader, so nothing ships on its own.

### Where it shows up

Four capabilities, and the work that proves each one.

- **Knowledge management · Make the truth findable** — Taxonomy, reference architecture, migration, and content governance, all pointed at the same goal: a help center built for readers. [Reference platform](#case-a) · [Help-center migration](#case-f) · [KM standards mapping](https://gelogabz.github.io/gelobaring-intro/km-standards-alignment.html)
- **Enablement & learning · Make it teachable** — Curriculum design, assessment, and enablement material: a seven-week onboarding path, an AWS study course, and the practice builds I keep running. [Onboarding curriculum](#case-c) · [AWS course and Boot.dev builds](#current)
- **Web & front-end · Build the thing** — Static, data-driven sites and full-stack applications: no framework where none is needed, Laravel where the domain asks for it, and WebGPU when the work is a 3D town. [Full-stack applications](#case-e) · [Gelo’s Toolkit, Gubat map](#current)
- **AI & automation · Keep it honest at volume** — Agent specs, review gates, and source-grounded retrieval: drafting that stays traceable, and an assistant that answers only from what it retrieved. [AI content model](#case-d) · [Grounded assistant](#case-g)

### Working principles

1. **Start with the decision.** Write down what the reader needs to do differently before choosing a format or a tool.
2. **Ship something reviewable.** Deliver in phases a collaborator can inspect, so progress never waits on one big reveal.
3. **Record the trade-off.** Every choice gets its rationale and the alternative I rejected.
4. **Check the source.** If a claim cannot be traced, it does not ship until someone can trace it.

## 03 · Eight projects, from a reference to a full-stack app.

Four are the 2026 knowledge system: a reference, a briefing, a curriculum, and an AI content model. Three more show the rest of the range: a help center moved between platforms, two Laravel applications built end to end, and a grounded assistant that answers only from its sources. The last turns the same machinery on learning: a generator and two source-grounded libraries that turn a snapshot into lessons, paths, quizzes, a glossary, and cited chat.

**The eight cases at a glance**

| Case | What it is | Skills | Span |
| --- | --- | --- | --- |
| [A · Reference platform](#case-a) | A 507-term marketplace glossary with learning paths, guided walkthroughs, and a cross-platform comparison map. | Knowledge architecture · Vanilla JS | Mar – Oct 2026 |
| [B · Monthly briefing](#case-b) | Five editions comparing AWS, Microsoft, Google, and Snowflake on the same themes, with a source under every claim. | Editorial · Data rendering | May 2026 |
| [C · Onboarding curriculum](#case-c) | A seven-week path from marketplace concepts to co-sell judgment, assessed at every module. | Instructional design · Assessment | Aug – Sep 2026 |
| [D · AI content model](#case-d) | Seven agent specs and a two-gate review model for research-heavy content, piloted with a human in the loop. | AI operations · Review gates | May – Jun 2026 |
| [E · Full-stack applications](#case-e) | Two Laravel applications built end to end: a Japanese billing workspace and a dog-adoption platform. | Laravel · PHP · Testing | 2026 |
| [F · Help-center migration](#case-f) | A live support knowledge base moved from Salesforce Knowledge to Intercom, every article rewritten. | Migration · Content governance | 2023 – 2025 |
| [G · Grounded assistant](#case-g) | An assistant that answers questions about a public services portal from retrieved pages only, citing every claim. | Retrieval · Python · Citations | 2026 |
| [H · Learning libraries](#case-h) | A generator and three standalone libraries that turn a source snapshot into a lesson, a learning path, a quiz, a glossary, and cited chat. | Instructional design · Pipelines · Python | 2026 |

**Case A · Reference platform**

### A 507-term reference built like a product.

A searchable glossary with learning paths, guided walkthroughs, and a cross-platform comparison map. All of it renders from one data layer, with no framework and no build step.

Sole designer, engineer, editor · Mar – Oct 2026

**Skills:** Vanilla JS · Static site · Accessibility · Content ops

**What it shows** Knowledge architecture at scale: 507 terms, a comparison layer derived from the alias graph, and a search that forgives typos.

![A ten-second loop of the glossary being searched and opened.](https://gelogabz.github.io/gelobaring-intro/assets/video/case-a-poster.webp)

***Search, in motion.** A typo with no hyphen (`privte offer`) finds no exact match, so the subsequence fallback runs and lands on **Private Offer — AWS** anyway ([code ↓](#code-snippets)). Ten-second loop, no sound.*

#### Problem

New hires, sales engineers, and partner managers kept asking the same twenty questions. Existing docs described features; nobody described the *mechanics*: how money, contracts, and authorization move through a marketplace deal.

#### What I built

- **507 terms** with aliases, difficulty, category, audience, use cases, and 1,477 cross-links.
- **21 learning paths** (269 steps) sequenced by role and prerequisite, with per-step progress saved locally.
- **37 guided walkthroughs** (194 steps) with 486 “before you move on” checks. The operational layer the glossary alone could not provide.
- 36 comparison rows across up to seven platforms, derived from the alias graph, so there is no second hand-maintained table.
- A **What’s New** feed: 1,761 entries from 13 monitored sources, ingested by a scheduled Node script.

#### Decisions

**No framework, no build.** Vanilla ES modules and one CSS file. A content site with no state to manage did not need a bundler, and the constraint kept deployment to a push to `main`.

**One data layer, eight pages.** Terms, tags, paths, and walkthroughs live in plain JS modules. The comparison view is *derived* from alias syntax with a union-find pass, so adding a term can improve three pages at once.

**Do not guess.** Every term carries a source URL. If a claim had no authoritative source, it stayed out, even when a stakeholder asked for it twice.

#### Scope and limits

A static, solo-built prototype. There is no server, auth, analytics pipeline, or load testing. `terms.js` is ~795 KB and loads before first paint with no code-splitting. Impact was not measured; the evidence is qualitative. Some accessibility work is incomplete.

[See the full limits list ↓](#limits)

#### At a glance

- **Commits**: 319
- **Code**: ~11k lines JS/CSS/HTML
- **Data**: ~40k lines of content
- **Pages**: 8
- **Stack**: ES modules, CSS, GitHub Actions

![Cross-platform comparison table with a concept column and one column per platform, showing equivalent product names or a dash where no equivalent exists.](https://gelogabz.github.io/gelobaring-intro/assets/02-compare.png)

***Comparison.** The same concept across seven platforms, with explicit gaps where platforms have no equivalent.*

![Learning paths hub with a role selector at the top and path cards showing difficulty, term count, estimated time, and prerequisite chips.](https://gelogabz.github.io/gelobaring-intro/assets/03-paths.png)

***Learning paths.** Role-based entry points, difficulty labels, and prerequisite hints. A curriculum with an order to it.*

![What's New feed with platform and type filters, entries grouped by month, and a second column listing monitored documentation sources.](https://gelogabz.github.io/gelobaring-intro/assets/04-whats-new.png)

***What’s New.** A scheduled ingestion job normalizes 13 sources into one filterable feed, with a hard guard against overwriting the archive on a failed parse.*

**Case B · Publishing**

### A briefing that explains what changed and why it matters.

Five editions of a monthly briefing. Each picks two or three themes, compares how AWS, Microsoft, Google, and Snowflake approach them, and ends with what it means for a specific reader.

Publishing, topic discovery, frontend · 9 days to working prototype

**Skills:** Editorial design · Data-driven rendering · Export & print · Persona model

**What it shows** Editorial systems: a repeatable edition format, a persona model, and a source under every claim.

![A ten-second loop of the briefing feed reordering when the reader changes.](https://gelogabz.github.io/gelobaring-intro/assets/video/case-b-poster.webp)

***The same feed, two readers.** Switching the reader from **All** to **Explorer** moves the deep-dive section above what's new. Same edition, same cards, different order. Ten-second loop, no sound.*

![Newsletter feed page with an edition title, persona filter pills, a What's New section of cards, a Deep Dive section, and quick links.](https://gelogabz.github.io/gelobaring-intro/assets/05-feed.png)

***Feed.** Discovery layer: edition summary, persona toggle, and cards grouped by “what changed” and “deep dive.”*

![Edition page showing a full topic with a numbered heading, platform tags, an intro, and per-platform analysis sections with source links.](https://gelogabz.github.io/gelobaring-intro/assets/06-edition.png)

***Edition.** Reading layer: topic-first, with the same theme analyzed per hyperscaler and a source link under each claim.*

#### Problem

Marketplace rules change constantly: fee structures, co-sell eligibility, committed-spend rules. A weekly changelog was accurate and useless. It told people *what happened* without telling them *whether to care*.

#### What I built

- A two-layer architecture: a scannable **feed** for triage and a long-form **edition** page for depth, sharing one data layer.
- **43 topic objects** across **5 editions** (15 published), ~6,300 words of published analysis, every hyperscaler section carrying a source.
- A **persona model** (Explorer / Tracker) that reorders the page by intent: learning or monitoring.
- **Export to self-contained HTML and print/PDF**, because the real distribution channel was email and a forwarded file.
- A glossary drawer embedded as a 480px iframe, so a reader can resolve a term without losing their place.

#### Decisions

**Comparison over convenience.** A section per hyperscaler would have been easier to write and worse to read. Organizing by theme forces the comparison and surfaces where the platforms diverge.

**Every claim gets a source, inline.** The link sits under the claim it supports, so the reader never has to chase a bibliography at the bottom; their next move is usually “show me.”

**Reuse the glossary.** Definitions live in one place. The briefing links into the reference, so there is no second, drifting copy.

#### Scope and limits

A nine-day prototype built with sample data. The editions show the architecture and editorial model. They were not distributed to customers, and there are no open or click metrics. The real channel was email and a forwarded file, which is why export and print exist.

[See the full limits list ↓](#limits)

#### At a glance

- **Commits**: 27
- **Code**: ~5k lines
- **Editions**: 5
- **Topics**: 43 drafted, 15 published
- **Stack**: ES modules, CSS, no build

**Case C · Curriculum**

### A seven-week onboarding curriculum, sourced before it was written.

A path from marketplace concepts to co-sell judgment. Thirteen modules and thirteen quizzes are drafted. All six content weeks are source-mapped, with gaps marked.

Curriculum design, drafting, assessment, source mapping · Aug – Sep 2026

**Skills:** Instructional design · Curriculum architecture · Assessment · Source mapping

**What it shows** Instructional design: a seven-week sequence, assessed at every module, with the gaps marked.

![A ten-second loop of the curriculum map and drafting process being drawn.](https://gelogabz.github.io/gelobaring-intro/assets/video/case-c-poster.webp)

***The map, drawn in order.** Seven weeks, then the eight steps each module is drafted through. Thirteen modules and thirteen quizzes, 146 questions between them. Ten-second loop, no sound.*

![Curriculum map: six content weeks moving from marketplace concepts through integrations, CRM, co-sell, customer success, and BizOps case studies, followed by a graduation week and a skills-verification capstone. Weeks 1 to 4 are drafted; weeks 5 and 6 are mapped.](https://gelogabz.github.io/gelobaring-intro/assets/curriculum-map.svg)

***Curriculum map.** Six content weeks, a graduation week, and a capstone. Drafted modules are filled; mapped-only weeks are outlined.*

#### Problem

New hires were expected to learn a contractual, regional, multi-platform product by shadowing. There was no reading order, no shared vocabulary, and no way to check whether someone understood a process before putting them in front of a customer. The source material existed in a knowledge base, product docs, call recordings, and three people’s notes, but it had never been sequenced.

#### What I built

- **13 modules and 13 quizzes** (146 questions), paired one-to-one by folder. The first four content weeks are drafted; weeks 5–6 are mapped but not yet written.
- A **246-row source map** covering weeks 1–6, with two columns per topic (a company source and an official platform source), and gaps marked explicitly.
- **~17,000 words** of module prose using one skeleton: why it matters, mental model, mechanics, worked example, and a check for understanding.
- An **answer key kept out of the quiz files**: Week 1–2 keys are stored as SHA-256 hashes in a separate file, with the limitation stated in the file. That is obfuscation, not security.
- **108 commits over four weeks**, with a changelog and per-change diff backups for every module and quiz.

#### Decisions

**Source map before prose.** The first artifact was a two-column source map. If a topic had no authoritative source, it was marked as a gap and left blank.

**Make the pairing rule structural.** Every module folder has a matching quiz folder, and a module without a quiz fails review.

**Keep answers out of the quiz files.** Week 1–2 keys live as SHA-256 hashes in a separate file, which states plainly that the hash only stops casual reading. It keeps plain-text answers out of the quiz source.

**Keep drafting and publishing separate.** The repository is the drafting layer. Publishing to the internal LMS is an explicit, approved step. Nothing is live by default.

#### Scope and limits

The curriculum was drafted and reviewed but never delivered to a live cohort. Weeks 5–6 and the capstone are mapped but not written. There is no completion, retention, or assessment-outcome data yet. This case covers the design, sourcing, and assessment structure.

[See the full limits list ↓](#limits)

#### At a glance

- **Modules**: 13 drafted (weeks 1–4)
- **Quizzes**: 13 · 146 questions
- **Source map**: 246 rows, weeks 1–6
- **Commits**: 108
- **Stack**: Markdown, structured quiz schema

**Case D · Operations model**

### An AI content pipeline built around the review gate.

Seven agent specifications, three skill documents, and a two-gate review process. A repeatable way to produce research-heavy content without publishing hallucinations.

Discovery and orchestration; integrated two collaborators’ skill docs · May – Jun 2026

**Skills:** AI operations · Process design · Prompt engineering · Editorial standards

**What it shows** AI operations: agent specs and review gates that keep a human between the model and the reader.

![A ten-second loop of a pipeline run report, an agent's reasoning, and the writing guide.](https://gelogabz.github.io/gelobaring-intro/assets/video/case-d-poster.webp)

***A run leaves a paper trail.** Six sources scanned, 72 entries fetched, five candidates kept, then every agent's reasoning is written down, because that is what the first gate reads. Ten-second loop, no sound.*

![Pipeline diagram: sources feed a discovery agent, which writes a reasoning report. Gate 1 is a human review of the reasoning before a draft is opened. The draft then goes through Gate 2, which verifies claims and sources before publishing.](https://gelogabz.github.io/gelobaring-intro/assets/agent-gate.svg)

***Review gates.** The reasoning report is reviewed before the draft is opened; a rejected topic costs one read; a bad draft would have cost a rewrite.*

#### Problem

Research-heavy content has two failure modes: it is slow, or it is confidently wrong. LLM drafting solved the first and made the second worse. A plausible sentence about a fee schedule looks the same as a verified one until someone checks.

#### What I built

- **Seven agent specs** (554 lines), each with a typed output schema, confidence field, and explicit failure behavior.
- **Three skill documents**: topic discovery (198 lines), UX outline (263), and a writing guide (777) with six content types, worked examples, and persona reframings.
- A **two-gate review model**: the reasoning report is reviewed *before* the draft is opened, so a bad topic is rejected in one read.
- An **anti-approximation rule** in the writing guide: if you cannot cite an exact number, you do not publish. You flag it `[VERIFY]`.
- **Two documented pipeline runs** producing 3 drafts and 10 topics, including a verification pass that caught a bad CAGR figure, a press release from the wrong year, and two wrong product versions.

#### Decisions

**Review the reasoning first.** Rejecting a topic costs one read of its reasoning report instead of a draft rewrite, and the alternatives list becomes a swap mechanism. This was the most useful idea in the system.

**Define every handoff.** Every handoff has a JSON schema, a confidence level, and a defined failure mode. “Never output `unchanged` if the hash comparison was skipped” is the kind of rule that prevents silent corruption.

**Write for the newcomer.** When in doubt, the writing guide defaults to the 101 reader. Practitioners can skim an explanation; newcomers cannot fill a gap they do not know exists.

#### Scope and limits

This was a designed and piloted operating model. Nothing ran automatically: agents worked as prompted sessions with a human in the loop. There was no orchestration code, scheduler, or evaluation harness. The value is in the contracts and the review design, and in knowing what was missing.

[See the full limits list ↓](#limits)

#### At a glance

- **Agents**: 7 specs
- **Skills**: 3 documents, ~1,240 lines
- **Runs**: 2 documented
- **Output**: 3 drafts, 10 topics
- **Status**: Piloted, human-in-the-loop

**Case E · Full-stack web development**

### Two Laravel applications, built end to end.

A Japanese billing workspace and a dog-adoption platform. Server-rendered Laravel with Blade, a relational schema, PHP enums for every state, money handled as integers, and a test suite on each.

Sole developer (2026 rebuilds) · 2026

**Skills:** Laravel 13 · PHP 8.6 · Blade · Tailwind 4 · SQLite

**What it shows** Full-stack delivery: schema design, money held in integers, and a test suite on both applications.

![A ten-second loop of the billing dashboard, an invoice's live tax total, and a foster's approval page.](https://gelogabz.github.io/gelobaring-intro/assets/video/case-e-poster.webp)

***Money that rounds the same way twice.** Raising a line item from 4 to 9 recomputes the invoice's tax (¥143,000 → ¥280,500) before the record is saved. Then a foster's approval page. Ten-second loop, no sound.*

#### Problem

The rest of this site shows front ends. The harder half of the work lives behind a server: a schema, an auth model, a state machine, and money that has to round the same way twice. These two applications carry that half: one rebuilt from a real internal tool, one rebuilt from a team capstone.

#### What I built

- **A billing workspace** for a small web studio: invoices and estimates with line items, clients with lifetime totals, a dashboard for the month (billed, collected, outstanding, overdue), and an A4 PDF for each document with an embedded Japanese serif face.
- **A dog-adoption platform:** searchable listings, one application per adopter per dog, a foster workspace that approves or declines, and a public rehoming record for every dog placed.
- **State as types.** Dog status (`available → under review → adopted → rehomed`) and application status are PHP enums, so an illegal transition is caught before it runs.
- **65 tests** across the two apps (PHPUnit), with Laravel Pint on both.

#### Decisions

**Server-rendered pages.** Blade and Tailwind, with Alpine only where a form needed live arithmetic. Two apps with no shared client state did not need a JavaScript framework, and the simpler stack is easier to test and to hand over.

**Money is an integer.** All amounts are yen, with tax computed server-side in one service class and mirrored in the form, so the live preview never disagrees with the saved record.

**Approving one applicant closes the rest.** The cascade runs in a transaction: one approval marks the dog adopted and closes every other pending application for it, so two fosters can never promise the same dog twice.

**Soft deletes keep the ledger.** Deleting a document never destroys it, and a deleted invoice keeps its number reserved so the next one cannot reuse it.

#### Scope and limits

Both are portfolio rebuilds, and neither has been deployed. SQLite is the default database; nothing here is load-tested or behind a CDN. The billing workspace is anonymized: the original was an internal tool for a Japanese web studio, and the screenshots use invented companies.

[See the full limits list ↓](#limits)

#### At a glance

- **Stack**: Laravel 13, PHP 8.6, Blade, Tailwind 4, Alpine, SQLite
- **PDF**: dompdf with a registered Japanese face
- **Tests**: 65 (PHPUnit), Pint
- **Deployed**: No — local, seeded demo data

![Billing dashboard with billed, collected, outstanding and overdue totals for the month, a twelve-month billing chart, an overdue queue, and an open estimate pipeline.](https://gelogabz.github.io/gelobaring-intro/assets/projects/billing-dashboard-1200.jpg)

***The billing workspace.** Billed, collected, outstanding, and overdue for the month, a twelve-month chart, and an overdue queue.*

![Invoice ledger with status and issue-month filters and a row per invoice showing client, number, amount, and status.](https://gelogabz.github.io/gelobaring-intro/assets/projects/billing-invoices-1200.jpg)

***Invoices.** Filter by status or issue month; mark paid; download the A4 PDF.*

![Adoption search page with filters for sex, size, and color and a grid of dog cards.](https://gelogabz.github.io/gelobaring-intro/assets/projects/adoption-search-1200.jpg)

***Adoption search.** Filter by sex, size, color, or a text term; adopted and closed dogs drop out automatically.*

![A public dog profile showing breed, size, color, age, location, fee, the foster's profile, and other dogs from the same foster.](https://gelogabz.github.io/gelobaring-intro/assets/projects/adoption-detail-1200.jpg)

***A dog's profile.** The foster's details, the fee, and other dogs from the same foster.*

**Case F · Knowledge management**

### Moving a help center without the customers noticing.

A live support knowledge base moved from Salesforce Knowledge to Intercom, every article rewritten in the move, and moved in reviewable steps so coverage never dropped.

Knowledge management specialist; Salesforce Knowledge admin · Sep 2023 – Dec 2025

**Skills:** Intercom · Salesforce Knowledge · Content migration · Governance

**What it shows** Migration and governance: a live knowledge base moved platform to platform with no gap in customer-facing coverage.

#### Problem

The help center had grown inside Salesforce Knowledge, which was built around support cases. Articles were hard to scan, search was weak, and the authoring model did not fit a small team. The platform had to change, but the help center is the surface customers hit the moment something breaks, so a migration that went wrong would be the most visible failure the team could ship.

#### What I did

- **Ran the platform before proposing to leave it.** I administered the Salesforce Knowledge base first (permissions, article types, and the authoring workflow), so the case for moving came from someone who had run the current system.
- **Rewrote every article.** Each one was reworked to a consistent skeleton (why it matters, the mechanics, the steps, a check), so nothing was pasted across with the old structure intact.
- **Moved in reviewable steps.** The work went in ordered passes that could each be reviewed and rolled back on their own, so the migration never depended on one big cut-over.
- **Held the line on coverage.** The goal was that a customer never noticed the platform changed: same answers, better structure, no gap in between.

#### Decisions

**Measure before you move.** The migration was scoped by reading the whole corpus first, so the plan matched what was there.

**The rewrite is the point.** A like-for-like platform swap would have carried the old problems across. Treating the move as a rewrite is what made the help center easier to read afterward.

**Small, reversible steps.** Content migrations fail in the middle. Splitting the work into independently reviewable passes is what kept a partial migration from becoming a visible one.

#### Scope and limits

This was staff work inside a company, so the detail here is the public part: the platform move, the rewrite, and the no-gap requirement. The employer is anonymized on this site. The screenshot is the public help center as it stands.

[See the full limits list ↓](#limits)

#### At a glance

- **From**: Salesforce Knowledge
- **To**: Intercom Help Center
- **Content**: Markdown, custom CSS/HTML
- **Constraint**: Zero loss of customer-facing coverage

![The public help center home page: a search field over a headline asking how the team can help, a getting-started row, and category cards for products and guides.](https://gelogabz.github.io/gelobaring-intro/assets/projects/help-center-1200.jpg)

***The help center.** A search-first home page with getting-started paths and category cards, rebuilt on Intercom.*

**Case G · AI operations**

### A grounded assistant that cites, or says it does not know.

Bayan answers questions about a public government services portal using only pages retrieved from a snapshot of the site, with a citation on every claim. Retrieval is hand-written BM25; the model never sees anything it was not given.

Sole developer · 2026

**Skills:** Python · BM25 retrieval · Grounded generation · Citations

**What it shows** Retrieval engineering: hand-written BM25 search over a committed snapshot, with a citation on every answer.

![A ten-second loop of Bayan taking a passport question and answering it with numbered citations.](https://gelogabz.github.io/gelobaring-intro/assets/video/case-g-poster.webp)

***Grounded, and cited.** A passport question is answered from a 1,134-document snapshot, every step carrying a numbered chip that links back to its source page. Ten-second loop, no sound.*

#### Problem

The site it answers from is a client-rendered app with no usable search. Pointing a model at public information is risky in a specific way: it fills the gaps with plausible fiction, which is the wrong failure for a government service, where a wrong permit or a wrong office sends someone to the wrong place.

#### What I built

- **Answers built from retrieved pages.** Every reply is written from retrieved passages and carries bracketed citations that link back to the source page.
- **A hand-written BM25 retriever.** About 1,100 documents across two corpora (the site's directory index and its rendered how-to guides), ranked with BM25 and no retrieval dependency.
- **Says when it does not know.** If the snapshot holds no answer, it says so and points at the nearest related service.
- **Three backends, one path.** OpenRouter (free models, the default), a local Ollama model, or Gemini's free tier, all through the OpenAI-compatible API.
- **Offline retrieval.** `--offline` prints the ranked passages without calling a model, so the retriever can be inspected on its own.

#### Decisions

**Retrieval is deterministic and model-free.** The corpus is a committed snapshot, so the assistant runs with no network access and gives the same answer twice. The model only ever sees the passages that were retrieved, which is what keeps the answers tied to the source.

**A committed snapshot.** Rendering the guides with a headless browser once and committing the result makes the answers reproducible and the tests hermetic.

**Citations are part of the answer.** Numbered chips that jump to the source list are what make a grounded answer checkable at a glance.

#### Scope and limits

Built out from a Boot.dev function-calling exercise into a standalone tool: guided coursework at the start, self-directed from there. The corpus is a point-in-time snapshot, and the interface is a single-purpose demo. Neither runs in production.

[See the full limits list ↓](#limits)

#### At a glance

- **Stack**: Python 3.11+, standard-library HTTP, openai SDK
- **Retrieval**: Hand-written BM25, ~1,100 docs
- **Backends**: OpenRouter, Ollama, Gemini
- **Tests**: 8 (pytest)

![The Bayan web interface answering a question, with the answer text and a numbered list of source pages below it.](https://gelogabz.github.io/gelobaring-intro/assets/projects/bayan-ui-1200.jpg)

***The web interface.** A question answered from retrieved pages, with numbered citations that link to the source.*

![The same assistant on the command line: the question, the ranked passages with their retrieval scores, then the answer.](https://gelogabz.github.io/gelobaring-intro/assets/projects/bayan-cli-1200.jpg)

***The same engine on the command line.** The ranked passages and their scores, then the grounded answer.*

**Case H · Learning libraries**

### A pipeline that turns a source snapshot into a lesson, a path, and a quiz.

A generator and three standalone libraries. Each takes a source snapshot — public-service guides for BetterGov, developer posts for daily.dev, Linux and open source news from It's FOSS and DistroWatch — and produces a Markdown lesson, a custom learning path, a five-question quiz, a local glossary, a static site, and a chat assistant that answers from the library's own pages. Nothing publishes until two review gates pass.

Sole developer · 2026

**Skills:** Python · Instructional design · Retrieval · Static site

**What it shows** Pipeline and product design: knowledge management for the vault and citations, instructional design for objectives and practice, and review gates between a draft and a published library.

**Fan project.** All three libraries are independent builds from public source material, not affiliated with, endorsed by, or operated by BetterGov.ph, daily.dev, It's FOSS, or DistroWatch. Details can change; the official source is always the guide.

![A twelve-second loop of the library shelf, the Linux and FOSS library page, a generated passport learning path, and a chat answer with numbered sources.](https://gelogabz.github.io/gelobaring-intro/assets/video/case-h-poster.webp)

***Three libraries, one pipeline.** The shelf lists all three libraries and their thirty-two published topics. The Linux and FOSS hub groups entries by distribution; the passport path is built from the source's own steps; the chat answers from retrieved passages and lists six numbered sources. Twelve-second loop, no sound.*

#### Problem

Source-grounded learning usually breaks in one of two places. Drafts drift into generic summaries that no longer match the source, or they quietly reuse a canned course with the source's own steps stripped out. Public-service guides, developer posts, and news feeds also change; a library built by hand goes stale. The other risk is publishing generated material unchecked. A wrong step in a passport guide or a permit checklist sends someone to the wrong office, and a lesson still needs objectives, practice, and feedback before it teaches anything.

#### What I built

- **Three standalone libraries.** BetterGov holds 10 published guides, 68 site pages, and 36 glossary concepts, built from a public-service snapshot of guides and directory records. daily.dev holds 10 published posts across web development and AI agents, 63 site pages, and 31 glossary concepts. Linux and FOSS holds 12 published entries, 48 site pages, and 10 glossary concepts, built from It's FOSS and DistroWatch feeds and tagged by focus distribution: Fedora, Ubuntu, Linux Mint, Pop OS, and Debian. Each library folder carries its own pipeline, snapshot, site builder, chat bot, and tests.
- **Three products per topic.** A Markdown lesson with objectives, key concepts, a practice task, and sources; a custom learning path built from the source's own steps; and a five-question quiz — four single-choice, one ordering — with explanatory feedback and an objective behind each item.
- **Two human gates.** Discovery writes a Gate 1 report. Approval generates drafts and a Gate 2 report whose checklist covers source metadata, objectives, practice, path structure, local glossary links, quiz mix, feedback, and parsing. Rejection stops the run and leaves the library unchanged.
- **A local glossary and sourced chat.** Publishing rebuilds glossary pages for published concepts only and updates the bot index. Chat uses hand-written BM25 over the vault and published content, streams answers with a source list, and works with local Ollama or OpenRouter. Quiz pages stay out of the bot index.
- **A generator for new libraries.** `main/generate.py --spec` stamps a standalone boilerplate into `libraries/<name>-library/`, writes the workspace config, adds a refresh script and workflow, and runs ingest. A sync check catches drift between the shared boilerplate files and the libraries.
- **Tests for the whole flow.** 11 tests per library and 4 for the generator cover the two-gate flow, rejection paths, site build, glossary rebuild, chat config, and generating a new library from a sample spec.

#### Decisions

**Copy lives in config, not in code.** One shared template and one site script; `workspace.json` supplies the library labels — guides, posts, or entries; *How-to guide*, *Explainer*, or *Briefing*; *Key services and agencies* or *Key concepts* — so three different libraries run the same code without a fork.

**Paths come from the source's own steps.** A learning path is generated per topic from the source's sections: numbered steps, a pause-and-check prompt after each step, preparation from the source, and an application task. No LMS import, and no reused course.

**Ground the answer, then cite it.** Retrieval is hand-written BM25 over committed JSONL snapshots. The chat model only sees retrieved passages, and the reply lists its sources. Quiz pages are excluded so practice questions cannot leak into answers.

**New entries arrive through the same gates.** Each library has its own refresh script and a daily workflow that pulls its source and commits the snapshot. Refresh never publishes; a new entry still needs a topic choice, Gate 1, and Gate 2 before it reaches `content/`.

**Two gates are cheaper than one retraction.** Gate 1 checks the topic and writing plan; Gate 2 checks the finished drafts against instructional criteria. Nothing reaches `content/` or `site/` until a person approves, and every run leaves its reports behind.

#### Scope and limits

Three proof-of-concept libraries, not a production service. Drafts are deterministic and extractive; a person chooses and approves each topic at both gates. The generator consumes a normalized `source.json`, while raw-source parsing stays in each library's ingest adapter. Snapshots are point-in-time, so live details still belong to the official source. There is no auth, database, admin UI, or multi-tenant hosting, and impact was not measured; the evidence is the published sites, the run reports, and the tests.

[See the full limits list ↓](#limits)

#### At a glance

- **Stack**: Python standard library, static HTML/CSS/JS
- **Libraries**: BetterGov (10 guides) · daily.dev (10 posts) · Linux and FOSS (12 entries)
- **Published**: 32 topics · 179 site pages
- **Products**: Lesson, learning path, 5-question quiz, glossary
- **Tests**: 11 per library, 4 generator

![A generated learning path for a Philippine passport, showing audience, persona, estimated time, grounded services and agencies, and the learning objectives above the first numbered step.](https://gelogabz.github.io/gelobaring-intro/assets/projects/km-pipeline-path-1200.jpg)

***A path for a Philippine passport.** Audience, estimated time, the services and agencies the source names, and objectives before the first step.*

![The library chat panel open over the passport learning path, showing an answer about passport requirements with six numbered sources listed below it.](https://gelogabz.github.io/gelobaring-intro/assets/projects/km-pipeline-chat-1200.jpg)

***Ask the library.** The answer is built from retrieved passages; six numbered sources sit under it, linked to their source pages.*

## 04 · Current work.

What I am on right now, outside the day job: two browser projects I designed and shipped, and the coursework I keep running alongside them.

### Side projects

Two browser projects, both plain HTML and ES modules with no build step: a toolkit of small utilities and a 3D map of my hometown. Links open the live pages.

![Gelo’s Toolkit home page: a sidebar listing five role groups beside a grid of tool cards, starting with Knowledge Management.](https://gelogabz.github.io/gelobaring-intro/assets/projects/gelo-toolkit-1200.jpg)

**2026 · Side project**

#### Gelo’s Toolkit

Twenty-four small browser tools grouped by role: knowledge management, enablement and training, web development, technical writing, and an everyday bucket. Color checks, Markdown tables, diffs, JSON and CSV, image resizing, currency and salary conversion, all in one static page. No framework, no accounts, no build step; 67 tests cover the pure logic.

**Tags:** Vanilla JS · ES modules · 24 tools

[Open the toolkit ↗](https://gelogabz.github.io/gelo-toolkit/)

![The Gubat Interactive Map at golden hour: the town and its bay seen from the air, with the minimap, mode bar, and speed readout drawn over the scene.](https://gelogabz.github.io/gelobaring-intro/assets/projects/gubat-map-1200.jpg)

**2026 · Side project**

#### Gubat Interactive Map

An interactive 3D map of Gubat, Sorsogon, built after mrdoob’s Slop New York. Walk, drive, cycle, or fly through the town, then open the street atlas with the M key. Streets, coastline, blocks, and water come from OpenStreetMap; the 4,508 buildings are satellite-derived footprints; the town’s own landmarks sit where the town knows them, and traffic drives the real street graph. three.js on WebGPU, no build step, 244 tests.

**Tags:** three.js · WebGPU · OpenStreetMap

[Open the map ↗](https://gelogabz.github.io/gubat-interactive-map-proj/)

### Coursework and study

A self-directed AWS course, a Python static site generator that catalogs every Boot.dev project I have finished, and two guided builds from that course.

![The static-site-gen home page: a short introduction above a list of Boot.dev project write-ups, one line each.](https://gelogabz.github.io/gelobaring-intro/assets/projects/static-site-gen-1200.jpg)

**2026 · Boot.dev**

#### Static site generator

A Markdown-to-HTML generator in plain Python. It reads a folder of Markdown, renders each file through one template, and writes the site to `docs/`. The built site is a running write-up of every Boot.dev project I have finished.

**Tags:** Python · Markdown

[Visit the project site ↗](https://gelogabz.github.io/static-site-gen/)

![The AWS CLF-C02 study hub: a single-page course with a domain index and lesson links.](https://gelogabz.github.io/gelobaring-intro/assets/projects/aws-study-hub-1200.jpg)

**2026 · Self-directed course**

#### AWS exam prep course

23 lessons across four exam domains, weighted to the official blueprint, in a single-file study hub, with a 40-entry dated corrections register and an explicit in-scope/out-of-scope service audit. Built in ten days.

**Tags:** Instructional design · AWS

![A ten-second loop of Deep Field being played: the ship firing, asteroids splitting, and the score climbing.](https://gelogabz.github.io/gelobaring-intro/assets/video/asteroids-poster.webp)

***Play, captured.** Waves that speed up, rocks that split into smaller and faster pieces. Ten-second loop, no sound.*

**2026 · Boot.dev**

#### Asteroids

A Pygame arcade game: momentum and drag, waves that speed up, rocks that split into smaller and faster pieces, lives with a respawn shield, particle debris, and a persistent best score. Runs on the desktop and in the browser from one codebase.

**Tags:** Python · Pygame

![A terminal reading report for Pride and Prejudice: word count, letter frequency drawn as horizontal bars, and the most common words ranked.](https://gelogabz.github.io/gelobaring-intro/assets/projects/bookbot-report-1200.jpg)

**2025 · Boot.dev**

#### BookBot

A command-line text analyzer. It reads a book file, counts the words, then ranks letter frequency and the most common words, drawn as bars scaled to the largest value. Standard library only; plain text so it pipes.

**Tags:** Python · CLI

## 05 · Client sites, 2023.

Six production sites in five months for Japanese clients, each built or rebuilt to a client brief. Mostly HTML, CSS, JavaScript, and jQuery, with PHP and Bootstrap where the project needed them. Links open the live sites.

![Screenshot of the HYEG home page.](https://gelogabz.github.io/gelobaring-intro/assets/sites/hyeg-400.jpg)

Mar 2023

#### HYEG

Mobile view for the HYEG website. Main front-end developer.

HTML · CSS · JS · jQuery · PHP

[Visit HYEG ↗](https://www.hyeg.jp/)

![Screenshot of the Life Support Center Tomonokai home page.](https://gelogabz.github.io/gelobaring-intro/assets/sites/lifesuppo-400.jpg)

Apr – May 2023

#### Life Support Center Tomonokai

Rebuilt the welfare association’s site to modern design standards. Front-end developer.

HTML · CSS · JS · jQuery · Bootstrap

[Visit Lifesuppo ↗](https://www.lifesuppo.jp/)

![Screenshot of the Maeda Chiropractic home page.](https://gelogabz.github.io/gelobaring-intro/assets/sites/maedachiro-400.jpg)

May 2023

#### Maeda Chiropractic

Rebuilt the clinic’s site from the existing one. Main front-end developer.

HTML · CSS · JS · jQuery

[Visit Maedachiro ↗](https://www.maedachiro.com/)

![Screenshot of the Mori No Shion home page.](https://gelogabz.github.io/gelobaring-intro/assets/sites/morinosion-400.jpg)

May 2023

#### Mori No Shion

Built a new site for a pet memorial service. Main front-end developer.

HTML · CSS · JS · jQuery

[Visit Morinosion ↗](https://www.morinosion.com/)

![Screenshot of the Aladdin home page.](https://gelogabz.github.io/gelobaring-intro/assets/sites/aladdin-400.jpg)

Jun 2023

#### Aladdin

Built a new site for a salon. Main front-end developer.

HTML · CSS · JS · jQuery

[Visit Aladdin ↗](https://www.esthe-aladdin.jp/)

![Screenshot of the Hanamizuki Chiropractic home page.](https://gelogabz.github.io/gelobaring-intro/assets/sites/hanamizuki-400.jpg)

Jul 2023

#### Hanamizuki Chiropractic

Rebuilt the clinic’s site from the existing one. Main front-end developer.

HTML · CSS · JS · jQuery

[Visit Hanamizuki ↗](https://hanamizuki-seitai.jp/)

## 06 · How I learned the work.

No computer science degree. A bootcamp, a stack of self-directed courses, and a habit of building the thing I just read about.

2023 · KodeGo

### Full-stack Web Development

Sixteen-week bootcamp. Leadership Award, Best Capstone Project, and Top Student for Batch WD20P.

2026 · AWS / TESDA

### Cloud Practitioner prep

CLF-C02 preparatory coursework across cloud concepts, core services, security, architecture, pricing, and support. Currently studying AI Practitioner (AIF-C01).

2023 · Google / Coursera

### Foundations of UX Design

Research, wireframes, and the parts of design that make documentation easier to use.

2025–2026 · Boot.dev

### Programming practice

Python, JavaScript, TypeScript, SQL, Git, Linux, and object-oriented and functional patterns, one course at a time.

2022–2023 · Sololearn

### Web fundamentals

HTML, CSS, responsive design, JavaScript, and Python fundamentals.

2010–2012 · Adamson University

### BS Chemical Engineering

Two years of engineering coursework.

## 07 · How the work is built.

The reference, briefing, and toolkit are static: no framework, no bundler, no server. The Laravel applications, the library pipeline, and the Python assistant take the other path: a runtime, a schema, and tests. Same instinct either way: pick the smallest tool that does the job, and derive state from one source.

### Derive, don’t duplicate

Terms, paths, and case content live in plain data modules; the applications keep state in the database with typed enums. Rendering and behavior are computed from that source (comparison groups, tag colors, chip styles, and document totals), so one change flows to every surface that reads it.

### Solve it in the smallest surface

Exact substring search runs first; a subsequence scorer backs it up, so *“cppp”* still finds *CPPO* with no search index and no dependency. The assistant ranks its corpus with hand-written BM25 and no embeddings service. The toolkit's calculator and Markdown reader are written from scratch for the same reason. None of them needs a search index, an embeddings service, or a parser library.

### Accessibility is a constraint

Keyboard-operable cards, focus trapping in modals, `aria-live` regions for filtered results, 44px touch targets, skip links, a code viewer that works from the keyboard, and a documented contrast floor. Some of it is imperfect (see [Limits](#limits)), but it was designed in from the start.

### Make failure modes explicit

The ingestion job aborts when a source parses to zero entries, leaving the archive untouched. The guard went in after a near-miss that would have deleted 1,607 records. The adoption cascade runs in one transaction, so two fosters cannot promise the same dog twice. An illegal state change fails as a type error before it can become a bad row. The library pipeline publishes only after an explicit Gate 2 approval, and the toolkit registry rejects malformed tools before the page renders.

### Stack

- **Static sites**: Browser ES modules, hand-written CSS, no build
- **Applications**: Laravel 13, Blade, SQLite, Vite
- **Python**: Standard library: library pipeline, BM25 chat
- **Data**: JS modules + CSV mirrors; SQLite, JSONL vaults
- **Automation**: Node scripts, GitHub Actions cron
- **Tests**: PHPUnit, pytest, node:test, Playwright
- **Hosting**: GitHub Pages

*app/search.js — subsequence scoring vanilla JS, no dependencies*

```
// Subsequence fuzzy match — returns a score > 0 if all query chars appear
// in order within text, rewarding consecutive runs. Returns 0 on no match.
function fuzzyScore(text, query) {
  if (!text) return 0;
  const t = text.toLowerCase();
  const q = query.toLowerCase();
  let ti = 0, qi = 0, score = 0, consecutive = 0;
  while (ti < t.length && qi < q.length) {
    if (t[ti] === q[qi]) {
      score += 1 + consecutive;   // reward adjacent hits
      consecutive++;
      qi++;
    } else {
      consecutive = 0;
    }
    ti++;
  }
  return qi === q.length ? score : 0;
}
```

*app/compare-data.js — alias-graph derivation union-find, no second mapping table*

```
// Union-find: each term starts in its own set; union() merges sets.
function find(x) {
  if (!(x in parent)) return x;
  if (parent[x] === x) return x;
  parent[x] = find(parent[x]);
  return parent[x];
}

// Pass 1: terms that share a base concept name.
platformTerms.forEach((t) => {
  const base = t.name.replace(SUFFIX_RE, "").trim();
  (byBase[base] ??= []).push(t.name);
});

// Pass 2: explicit "Equivalent: ..." aliases.
allComparableTerms.forEach((t) => {
  if (!t.alias) return;
  for (const m of t.alias.matchAll(EQUIV_RE)) {
    const refName = m[1].trim();
    if (refName in parent) union(t.name, refName);
  }
});

// Rows are the connected components spanning 2+ platforms.
export const rows = Object.values(groups)
  .filter((g) => Object.keys(g).length >= 2)
  .sort((a, b) => conceptLabel(a).localeCompare(conceptLabel(b)));
```

*app/Enums/DogStatus.php — a dog's lifecycle Laravel · PHP 8.6 enums for typed state*

```
// An illegal transition fails before it can become a row with a wrong status.
enum DogStatus: string
{
    case Available = 'available';
    case UnderReview = 'under_review';
    case Adopted = 'adopted';
    case Rehomed = 'rehomed';
    case Closed = 'closed';

    /** Chip style used on the kennel card. */
    public function chip(): string
    {
        return match ($this) {
            self::Available => 'chip-available',
            self::UnderReview => 'chip-review',
            self::Adopted, self::Rehomed, self::Closed => 'chip-done',
        };
    }
}
```

*app/Actions/ApproveApplication.php — one approval, one dog a transaction closes every rival application*

```
// Approve one application: the dog is claimed, and every other pending
// application for the same dog is closed — in a single transaction.
public function handle(Application $application): void
{
    DB::transaction(function () use ($application) {
        $application->update(['status' => ApplicationStatus::Approved]);

        $application->dog->applications()
            ->whereKeyNot($application->getKey())
            ->where('status', ApplicationStatus::Pending)
            ->update(['status' => ApplicationStatus::Closed]);

        $application->dog->update(['status' => DogStatus::Adopted]);
    });
}
```

*app/Services/BillingCalculator.php — tax, server-side yen as integers; the form mirrors the same maths*

```
// One place computes tax, so the live preview can never disagree with the
// saved invoice. Integer yen throughout — no floats in the ledger.
public static function totals(array $lines, TaxMode $taxMode, int $taxRate): array
{
    $subtotal = array_reduce(
        $lines,
        fn (int $carry, array $line): int =>
            $carry + self::lineAmount($line['quantity'], (int) $line['unit_price']),
        0,
    );

    if ($taxMode === TaxMode::Inclusive) {
        $tax = (int) floor($subtotal * $taxRate / (100 + $taxRate));

        return ['subtotal' => $subtotal, 'tax' => $tax, 'total' => $subtotal];
    }

    $tax = (int) floor($subtotal * $taxRate / 100);

    return ['subtotal' => $subtotal, 'tax' => $tax, 'total' => $subtotal + $tax];
}
```

*retrieval.py — ranking without a dependency Python · hand-written BM25, no embeddings service*

```
# BM25 scores each document against the query using term frequency,
# inverse document frequency and document length. No embeddings needed.
class BM25Index:
    def _score(self, query_terms, index):
        counts = self._counts[index]
        length = self._lengths[index] or 1
        score = 0.0
        for term in query_terms:
            frequency = counts.get(term, 0)
            if not frequency:
                continue
            idf = self._idf.get(term, 0.0)
            denominator = frequency + self.k1 * (
                1 - self.b + self.b * length / self._avg_length
            )
            score += idf * (frequency * (self.k1 + 1)) / denominator
        return score
```

*prompts.py — answer only from context Python · citations, or an honest “I don't know”*

```
SYSTEM_PROMPT = """\
You are Bayan, a careful assistant for a public government services portal.

Rules:
- Answer only from the CONTEXT passages provided. Do not use outside
  knowledge to invent procedures, fees, or office details.
- Cite the sources you used with bracketed numbers, for example [1] or [2][3].
- If the context does not contain the answer, say so plainly. Never guess.
"""

def build_user_prompt(question, passages):
    """Assemble the grounded message from numbered context passages."""
    blocks = [
        f"[{number}] {passage.title}\n{passage.url}\n{passage.text}"
        for number, passage in enumerate(passages, start=1)
    ]
    context = "\n\n---\n\n".join(blocks)
    return (
        f"CONTEXT:\n\n{context}\n\n---\n\nQUESTION: {question}"
    )
```

*pipeline/flow.py — Gate 2 and a staged site swap Python · rejected drafts leave the library unchanged*

```
# Gate 2 refuses any run that is not awaiting review.
if run["status"] != "awaiting_products_review":
    raise SystemExit(f"run {run['run_id']} is {run['status']}, not awaiting_products_review")

if args.decision == "reject":
    _append_history(run, "gate_2_products", "rejected", args.note or "Final products rejected by reviewer.")
    run["status"] = "products_rejected"
    write_json(run_dir / "run.json", run)
    print("site/bot   unchanged — nothing published")
    return

pages, vault_units, published_runs = publish_run(run_dir, run)
run["status"] = "published"

# Inside publish_run: build into .site-next, then swap it in whole.
next_site = POC_ROOT / ".site-next"
if next_site.exists():
    shutil.rmtree(next_site)
try:
    pages = sitegen_build.build_site(
        content_dir=CONTENT_DIR,
        output_dir=next_site,
        base_path="/",
        site_title=workspace.get("site_title", "KM AI Pipeline — Library"),
    )
    if SITE_DIR.exists():
        shutil.rmtree(SITE_DIR)
    next_site.rename(SITE_DIR)
except Exception:
    shutil.rmtree(next_site, ignore_errors=True)
    raise
```

*js/lib/misc.js — recursive descent, no eval vanilla JS · implicit multiplication at * and / precedence*

```
const parseTerm = () => {
  let value = parseFactor();

  for (;;) {
    const token = peek();
    if (!token) break;

    if (token.value === "*" || token.value === "/") {
      next();
      const right = parseFactor();
      if (token.value === "/") {
        if (right === 0) throw new Error("Division by zero.");
        value /= right;
      } else {
        value *= right;
      }
      continue;
    }

    /* Juxtaposition means multiplication: 2(3+4) and (2)(3) and (2)3.
       Two bare numbers ("2 3") stay an error; that reads as a typo. */
    const previous = tokens[position - 1];
    const implicit =
      token.value === "(" ||
      (token.type === "num" && previous && previous.value === ")");
    if (!implicit) break;

    value *= parseFactor();
  }

  return value;
};
```

*js/registry.js — validate the catalogue at load vanilla JS · one contract, no framework*

```
export const TOOLS = rawTools.map((tool) => {
  if (!Array.isArray(tool.roles) || tool.roles.length === 0) {
    throw new Error(`Tool “${tool.id}” has no roles.`);
  }

  const categories = tool.roles.map((id) => {
    const category = CATEGORIES.find((item) => item.id === id);
    if (!category)
      throw new Error(`Unknown category “${id}” on tool “${tool.id}”.`);
    return category;
  });

  return {
    ...tool,
    primaryCategory: categories[0],
    roleLabels: categories.map((category) => category.navLabel),
    searchText: categories
      .map((category) => `${category.navLabel} ${category.label}`)
      .join(" "),
  };
});

const seen = new Set();
for (const tool of TOOLS) {
  if (seen.has(tool.id))
    throw new Error(`Duplicate tool id “${tool.id}”.`);
  seen.add(tool.id);
}
```

The comparison table is generated from the alias graph at runtime; the adoption cascade runs in one transaction; the assistant answers only from what it retrieved. The library pipeline stops at each review gate until a person approves; the toolkit's calculator parses input without `eval`, and its registry rejects unknown roles and duplicate ids at load.

[Back to the case studies ↑](#work)

## 08 · What the repositories show.

Every figure on this page traces to a repository or a document. They are grouped here by what produced it, with the source for each. A tilde (~) marks an approximation.

**Measured output, by project**

| What was built | Measured output | Where to check |
| --- | --- | --- |
| Reference platform | 507 terms · 1,477 cross-links · 21 learning paths (269 steps) · 37 walkthroughs (194 steps) · 36 comparison rows | the glossary repo’s `data/` modules |
| Monthly briefing | 5 editions · 43 topics drafted, 15 published · 1,761 feed entries from 13 sources | the briefing repo’s `data/` |
| Onboarding curriculum | 13 modules · 13 quizzes · 146 questions · a 246-row source map | `lms-courses/` |
| AI content model | 7 agent specs (554 lines) · 3 skill documents (~1,240 lines) | the universal-guide repo |
| Laravel applications | 65 tests across two apps | the two application repos |
| Grounded assistant | ~1,100 documents in a hand-written BM25 index · 8 tests | the assistant repo |
| Across all of it | ~11,000 lines of application code · ~15,000 lines of process docs · 454 commits | the repositories and their decision logs |

These are output counts. None of them is an impact metric, and I did not instrument usage, completion, or repeat-question volume. See [Limits](#limits) for what that means and what I would measure next.

### 2026 timeline

- March 2026 Reference site starts as a single styled HTML file. Split into modules the same day.
- May 2026 Briefing platform prototyped in nine days. Content-operations model drafted with two collaborators.
- June 2026 First full pipeline run with scored candidates and verification flags. Learning paths and walkthroughs shipped.
- August – September 2026 Seven-week onboarding curriculum drafted: 13 modules, 13 quizzes (146 questions), and a 246-row source map covering weeks 1–6.
- August – September 2026 Rebrand migration executed in seven independently reviewable steps; scope measured before execution.
- October 2026 Term base reaches 507. Accessibility and accuracy passes; handover documentation completed.
- November – December 2026 Portfolio rebuilt: the two Laravel applications and the grounded assistant written up as cases E–G, alongside the help-center migration and a tabbed code viewer.

## 09 · Scope and limits.

These are the gaps I would fix first and the things a reviewer should not assume.

### Limitations

- **Prototypes.** The reference, briefing, and curriculum projects are static and solo-built. There is no server, no auth, no analytics pipeline, and no load testing.
- **The curriculum has never been delivered.** Weeks 5–6 and the capstone are mapped but not written. There is no completion, retention, or assessment-outcome data yet.
- **No automated tests on the static prototypes.** Quality there was enforced through schema rules, runtime guards, and human review. (The Laravel applications and the Python assistant do carry test suites: 65 PHPUnit tests and 8 pytest tests between them.)
- **The applications and the assistant are rebuilds.** The two Laravel applications run locally against seeded demo data, and the assistant answers from a point-in-time snapshot. None of the three is deployed, load-tested, or in front of real users.
- **The reference loads all of its data up front.** `terms.js` is ~795 KB and `whats-new.js` is ~842 KB. Both load before first paint on their pages, with no code-splitting or prerender. It is optimized for authoring speed, at the cost of first-load performance.
- **I did not measure impact.** There is no usage analytics, completion data, or before/after count of repeat questions. The evidence is qualitative: the reference was embedded in the enablement flow, requests came through the glossary, and defects were reported and fixed. If I rebuilt it, I would instrument zero-result searches, term-detail views, path completion, and repeat-question volume from day one.
- **The AI pipeline was a pilot.** Agents ran as prompted sessions. There was no orchestration code or evaluation harness, and no output reached publication without a human gate.
- **The briefing prototype still has rough edges.** The persona control reorders cards where filtering would have been clearer (All and Tracker produce the same order), 28 drafted topic objects were left orphaned, and dark-mode print did not reset the colors.
- **Documentation drifted.** A few counts and claims in the docs fell behind the code. That is a real maintenance cost of writing ~15,000 lines of process documentation.
- **Some accessibility work is incomplete.** No reduced-motion support in one product, incomplete focus management in two modals, and contrast claims that were partly aspirational.
- **The evergreen guide was structured but never populated.** 23 sections defined with verification semantics; zero sections verified before the project ended.

---

## Contact

- **Email**: gabrielgelo93@gmail.com
- **LinkedIn**: /in/gelobaring <https://www.linkedin.com/in/gelobaring/>
- **GitHub**: /gelogabz <https://github.com/gelogabz>
