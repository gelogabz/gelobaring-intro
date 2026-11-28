/* ==========================================================================
   case-studies.js — content for the case studies page
   Rendered into <main id="main"> by js/render.js. Each part is one top-level
   block from the page; edit copy here, not in the HTML shell.
   ========================================================================== */

window.PAGES = window.PAGES || {};

window.PAGES["case-studies"] = {
  parts: [
    `<section class="lead lead--report" aria-labelledby="lead-headline">
                    <header class="lead__main">
                        <h1 id="lead-headline">The work in detail.</h1>
                        <p class="hero-deck">
                            Four knowledge-system projects from 2026, plus
                            earlier help center, client site, and internal tool
                            work. Each case covers the problem, what I built,
                            the decisions behind it, and the limits of the
                            evidence.
                        </p>
                        <p class="lead__byline">
                            <picture class="byline-avatar">
                                <source type="image/webp" srcset="
                                        assets/gelo-avatar-80.webp  1x,
                                        assets/gelo-avatar-160.webp 2x
                                    ">
                                <img src="assets/gelo-avatar-80.jpg" srcset="
                                        assets/gelo-avatar-80.jpg  1x,
                                        assets/gelo-avatar-160.jpg 2x
                                    " width="32" height="32" alt="" decoding="async">
                            </picture>
                            <span>By Gelo Baring</span>
                            <span>Philippines · UTC+8</span>
                            <span>2015–2026</span>
                        </p>
                        <div class="hero-cta">
                            <a class="btn btn--primary" href="index.html">Back to portfolio</a>
                            <a class="btn" href="mailto:gabrielgelo93@gmail.com">Email me</a>
                        </div>
                    </header>

                    <aside class="lead__aside" aria-label="Inside this edition">
                        <div class="index-box">
                            <p class="box-label">Inside this edition</p>
                            <ol class="edition-index">
                                <li>
                                    <a href="#problem"><span>01</span> Context</a>
                                </li>
                                <li>
                                    <a href="#system"><span>02</span> How it fits</a>
                                </li>
                                <li>
                                    <a href="#work"><span>03</span> Case studies</a>
                                </li>
                                <li>
                                    <a href="#earlier"><span>04</span> Earlier work</a>
                                </li>
                                <li>
                                    <a href="#training"><span>05</span> Training</a>
                                </li>
                                <li>
                                    <a href="#engineering"><span>06</span> Engineering</a>
                                </li>
                                <li>
                                    <a href="#evidence"><span>07</span> Evidence</a>
                                </li>
                                <li>
                                    <a href="#limits"><span>08</span> Limits</a>
                                </li>
                            </ol>
                        </div>

                        <div class="notice-box">
                            <p class="box-label">Scope</p>
                            <p>
                                Four 2026 cases, earlier work, training, and the
                                evidence behind them.
                            </p>
                            <div class="notice-box__links">
                                <a href="index.html">Back to the portfolio →</a>
                                <a href="km-standards-alignment.html">How this maps to KM standards →</a>
                            </div>
                        </div>
                    </aside>
                </section>`,

    `<section class="section" id="problem">
                    <span class="section-num">01</span>
                    <h2>The same concept, five different names.</h2>

                    <div class="measure">
                        <p class="lede">
                            Cloud marketplaces are where software companies
                            list, price, and sell through AWS, Microsoft,
                            Google, Snowflake, and Oracle. The rules are
                            contractual, regional, and different on every
                            platform.
                        </p>

                        <p>
                            A sales team has to answer questions like
                            <em>“can this customer pay from their
                                committed cloud spend?”</em>
                            and
                            <em>“who authorizes a channel resale in
                                EMEA?”</em>
                            The answer is usually spread across six
                            documentation sites, three internal docs, and one
                            person who happens to know. The same concept is
                            called a <strong>CPPO</strong> on AWS, an
                            <strong>MPO</strong> on Azure, and an
                            <strong>MCPO</strong> on Google. Searching any of
                            those acronyms returns marketing pages, not
                            definitions.
                        </p>
                    </div>

                    <div class="table-wrap w-table" tabindex="0" role="region" aria-labelledby="comparison-caption">
                        <table>
                            <caption id="comparison-caption">
                                One concept, five vocabularies
                            </caption>
                            <thead>
                                <tr>
                                    <th scope="col">Concept</th>
                                    <th scope="col">AWS</th>
                                    <th scope="col">Microsoft</th>
                                    <th scope="col">Google Cloud</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <th scope="row">
                                        <strong>Channel resale offer</strong>
                                    </th>
                                    <td>
                                        Channel Partner Private Offer (CPPO)
                                    </td>
                                    <td>Multiparty Private Offer (MPO)</td>
                                    <td>
                                        Marketplace Channel Private Offer (MCPO)
                                    </td>
                                </tr>
                                <tr>
                                    <th scope="row">
                                        <strong>Contract of record</strong>
                                    </th>
                                    <td>Agreement</td>
                                    <td>Entitlement</td>
                                    <td>Subscription</td>
                                </tr>
                                <tr>
                                    <th scope="row">
                                        <strong>Committed spend</strong>
                                    </th>
                                    <td>Enterprise Discount Program (EDP)</td>
                                    <td>MACC</td>
                                    <td>Committed Use Discount</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <p class="muted small mt-3 measure-narrow">
                        The gap was not a lack of documentation. It was the
                        absence of <em>one place</em> where the vocabulary, the
                        mechanics, and the next action lived together and stayed
                        current.
                    </p>
                </section>`,

    `<section class="section" id="system">
                    <div class="panel-dark">
                        <span class="section-num">02</span>
                        <h2>How the 2026 system fits together.</h2>
                        <p class="lede">
                            I did not write a one-off handbook. I built a loop:
                            capture what changed, decide what matters, publish
                            it, and fold the durable parts back into a permanent
                            reference.
                        </p>

                        <ol class="flow" aria-label="Content pipeline: capture, score, review, publish">
                            <li class="flow-step">
                                <h3>Capture</h3>
                                <p>
                                    13 sources across five platforms feed the
                                    reference and the What’s New archive.
                                    A separate 16-source watchlist drives three
                                    domain agents weekly, plus an
                                    event-triggered pass within 48 hours of a
                                    major announcement.
                                </p>
                            </li>
                            <li class="flow-step">
                                <h3>Diff &amp; score</h3>
                                <p>
                                    Content hashes are compared against stored
                                    snapshots. Each candidate gets a 1–5 score
                                    and is routed to the briefing, a reference
                                    update, or the discard pile.
                                </p>
                            </li>
                            <li class="flow-step">
                                <h3>Human gate</h3>
                                <p>
                                    I review the reasoning before opening a
                                    draft. A rejected topic costs one read, not
                                    a rewrite. Nothing publishes on its own.
                                </p>
                            </li>
                            <li class="flow-step">
                                <h3>Publish</h3>
                                <p>
                                    Approved items become a briefing edition or
                                    a stamped reference section, with source
                                    links and a last-verified date.
                                </p>
                            </li>
                        </ol>

                        <p class="flow-note">
                            The process documents were shared work. I owned
                            discovery and orchestration, and integrated a UX
                            outline and writing guide produced by a designer and
                            a content lead. The reference site, publishing site,
                            and ingestion script were mine.
                        </p>

                        <ol class="layers">
                            <li class="layer">
                                <span class="mono">Layer 1 · Permanent</span>
                                <h3>Reference</h3>
                                <p>
                                    507 terms, 1,477 curated cross-links, 21
                                    learning paths, 37 guided walkthroughs, and
                                    a cross-platform comparison map.
                                </p>
                            </li>
                            <li class="layer">
                                <span class="mono">Layer 2 · Recurring</span>
                                <h3>Briefing</h3>
                                <p>
                                    Five editions. Each starts with a theme,
                                    compares the hyperscalers, and ends with a
                                    practical implication.
                                </p>
                            </li>
                            <li class="layer">
                                <span class="mono">Layer 3 · Process</span>
                                <h3>Operations</h3>
                                <p>
                                    Seven agent specs, three skill documents,
                                    explicit review gates, and documented
                                    failure modes. A model for keeping the other
                                    layers current.
                                </p>
                            </li>
                        </ol>

                        <p class="flow-note">
                            The curriculum sits beside the loop. It sequences
                            the reference into a seven-week path and pairs every
                            module with a quiz.
                        </p>

                        <div class="principles">
                            <h3>Working principles</h3>
                            <ol>
                                <li>
                                    <strong>Start with the decision.</strong>
                                    Write down what the reader needs to do
                                    differently before choosing a format or a
                                    tool.
                                </li>
                                <li>
                                    <strong>Ship something reviewable.</strong>
                                    Deliver in phases a collaborator can
                                    inspect, not one big reveal at the end.
                                </li>
                                <li>
                                    <strong>Record the trade-off.</strong> Every
                                    meaningful choice gets its rationale and the
                                    alternative I rejected.
                                </li>
                                <li>
                                    <strong>Check the source.</strong> If a
                                    claim cannot be traced, it does not ship. It
                                    gets flagged and checked.
                                </li>
                            </ol>
                        </div>
                    </div>
                </section>`,

    `<section class="section" id="work">
                    <span class="section-num">03</span>
                    <h2>Four projects from the 2026 system.</h2>
                    <p class="lede mb-4">
                        Each project solved a different problem for a different
                        reader. Together they cover the path from “what
                        does this word mean” to “what changed this
                        month, what should I do about it, and how do I teach it
                        to a new hire.”
                    </p>

                    <ul class="outcomes" aria-label="Outputs">
                        <li class="outcome">
                            <b>One definition per term</b>
                            <span>507 terms resolve to a canonical definition, an
                                alias set, and a source URL. Not six
                                documentation sites and a person who happens to
                                know.</span>
                        </li>
                        <li class="outcome">
                            <b>A seven-week path where none existed</b>
                            <span>13 modules and 146 quiz questions sequence the
                                domain from concepts to co-sell judgment.</span>
                        </li>
                        <li class="outcome">
                            <b>Four errors caught before publication</b>
                            <span>The verification pass stopped a bad CAGR
                                figure, a press release from the wrong year, and
                                two wrong product versions.</span>
                        </li>
                        <li class="outcome">
                            <b>1,607 records protected</b>
                            <span>A zero-parse guard now aborts the ingestion job
                                instead of overwriting the archive.</span>
                        </li>
                    </ul>

                    <nav class="paths" aria-label="Jump to a case">
                        <p class="eyebrow">Jump to a case</p>
                        <ul>
                            <li>
                                <a href="#case-a">Reference platform</a>
                                <span>Case A · glossary, paths, comparison</span>
                            </li>
                            <li>
                                <a href="#case-b">Monthly briefing</a>
                                <span>Case B · publishing and editorial</span>
                            </li>
                            <li>
                                <a href="#case-c">Onboarding curriculum</a>
                                <span>Case C · instructional design</span>
                            </li>
                            <li>
                                <a href="#case-d">AI content model</a>
                                <span>Case D · review gates and agent specs</span>
                            </li>
                        </ul>
                    </nav>

                    <!-- CASE A -->
                    <article class="case" id="case-a" aria-labelledby="case-reference">
                        <header class="case-head">
                            <span class="case-kicker">Case A · Reference platform</span>
                            <h3 id="case-reference">
                                A 507-term reference built like a product.
                            </h3>
                            <p class="case-summary">
                                A searchable glossary with learning paths,
                                guided walkthroughs, and a cross-platform
                                comparison map. All of it renders from one data
                                layer, with no framework and no build step.
                            </p>
                            <ul class="pills">
                                <li class="pill pill--accent">Vanilla JS</li>
                                <li class="pill">Static site</li>
                                <li class="pill">Accessibility</li>
                                <li class="pill">Content ops</li>
                            </ul>
                        </header>

                        <figure class="case-video" data-case-video>
                            <div class="case-video__frame">
                                <video class="case-video__media" poster="assets/video/case-a-poster.webp" width="1600" height="900" muted loop playsinline preload="none" aria-label="A ten-second loop of the glossary being searched and opened.">
                                    <source src="assets/video/case-a.webm" type="video/webm">
                                    <source src="assets/video/case-a.mp4" type="video/mp4">
                                </video>
                                <img class="case-video__still" src="assets/video/case-a-poster.webp" width="1600" height="900" alt="" loading="eager" decoding="async">
                            </div>
                            <figcaption>
                                <span class="case-video__text">
                                    <b>Search, in motion.</b> A typo with no hyphen —
                                    <code>privte offer</code> — finds no exact match, so the
                                    subsequence fallback runs and lands on <b>Private
                                    Offer — AWS</b> anyway (<a href="#code-snippets">code ↓</a>).
                                    Ten-second loop, no sound.
                                </span>
                                <button class="case-video__toggle" type="button" data-video-toggle aria-label="Pause the clip">
                                    <span class="case-video__icon" data-video-icon aria-hidden="true"></span>
                                    <span data-video-label>Pause</span>
                                </button>
                            </figcaption>
                        </figure>

                        <div class="case-grid">
                            <div class="blocks">
                                <section class="block">
                                    <h4>Problem</h4>
                                    <p>
                                        New hires, sales engineers, and partner
                                        managers kept asking the same twenty
                                        questions. Existing docs described
                                        features; nobody described the
                                        <em>mechanics</em>: how money,
                                        contracts, and authorization move
                                        through a marketplace deal.
                                    </p>
                                </section>

                                <section class="block">
                                    <h4>What I built</h4>
                                    <ul>
                                        <li>
                                            <strong>507 terms</strong> with
                                            aliases, difficulty, category,
                                            audience, use cases, and 1,477
                                            curated cross-links.
                                        </li>
                                        <li>
                                            <strong>21 learning paths</strong>
                                            (269 steps) sequenced by role and
                                            prerequisite, with per-step progress
                                            saved locally.
                                        </li>
                                        <li>
                                            <strong>37 guided walkthroughs</strong>
                                            (194 steps) with 486 “before
                                            you move on” checks. The
                                            operational layer the glossary alone
                                            could not provide.
                                        </li>
                                        <li>
                                            36 comparison rows across up to
                                            seven platforms, derived from the
                                            alias graph instead of a second
                                            hand-maintained table.
                                        </li>
                                        <li>
                                            A
                                            <strong>What’s New</strong>
                                            feed: 1,761 entries from 13
                                            monitored sources, ingested by a
                                            scheduled Node script.
                                        </li>
                                    </ul>
                                </section>

                                <section class="block">
                                    <h4>Key decisions</h4>
                                    <p class="decision">
                                        <strong>No framework, no build.</strong>
                                        Vanilla ES modules and one CSS file. A
                                        content site with no state to manage did
                                        not need a bundler, and the constraint
                                        kept deployment to a push to
                                        <code>main</code>.
                                    </p>
                                    <p class="decision">
                                        <strong>One data layer, eight
                                            pages.</strong>
                                        Terms, tags, paths, and walkthroughs
                                        live in plain JS modules. The comparison
                                        view is <em>derived</em> from alias
                                        syntax with a union-find pass, so adding
                                        a term can improve three pages at once.
                                    </p>
                                    <p class="decision">
                                        <strong>Do not guess.</strong> Every
                                        term carries a source URL. If a claim
                                        had no authoritative source, it stayed
                                        out, even when a stakeholder asked for
                                        it twice.
                                    </p>
                                </section>

                                <section class="block">
                                    <h4>Scope and limits</h4>
                                    <p>
                                        A static, solo-built prototype. There is
                                        no server, auth, analytics pipeline, or
                                        load testing. <code>terms.js</code> is
                                        ~795 KB and loads before first paint
                                        with no code-splitting. Impact was not
                                        measured; the evidence is qualitative.
                                        Some accessibility work is incomplete.
                                    </p>
                                    <p class="small muted mb-0">
                                        <a href="#limits">See the full limits list ↓</a>
                                    </p>
                                </section>
                            </div>

                            <aside class="sidebar" aria-label="Project facts: Reference platform">
                                <h4>At a glance</h4>
                                <dl>
                                    <dt>Role</dt>
                                    <dd>Sole designer, engineer, editor</dd>
                                    <dt>Span</dt>
                                    <dd>Mar – Oct 2026</dd>
                                    <dt>Commits</dt>
                                    <dd>319</dd>
                                    <dt>Code</dt>
                                    <dd>~11k lines JS/CSS/HTML</dd>
                                    <dt>Data</dt>
                                    <dd>~40k lines of content</dd>
                                    <dt>Pages</dt>
                                    <dd>8</dd>
                                    <dt>Stack</dt>
                                    <dd>ES modules, CSS, GitHub Actions</dd>
                                </dl>
                            </aside>
                        </div>

                        <div class="stack">
                            <div class="grid-2">
                                <figure>
                                    <div class="shot">
                                        <a class="shot__link" data-lightbox data-lightbox-group="case-a" href="assets/02-compare.png">
                                            <picture>
                                                <source srcset="
                                                        assets/02-compare-720.webp  720w,
                                                        assets/02-compare.webp     1440w
                                                    " sizes="(min-width: 900px) 45vw, 100vw" type="image/webp">
                                                <img src="assets/02-compare.png" srcset="
                                                        assets/02-compare-720.png  720w,
                                                        assets/02-compare.png     1440w
                                                    " sizes="(min-width: 900px) 45vw, 100vw" width="1440" height="1500" loading="lazy" decoding="async" alt="Cross-platform comparison table with a concept column and one column per platform, showing equivalent product names or a dash where no equivalent exists.">
                                            </picture>
                                        </a>
                                    </div>
                                    <figcaption>
                                        <b>Comparison.</b> The same concept
                                        across seven platforms, with explicit
                                        gaps rather than invented equivalence.
                                    </figcaption>
                                </figure>
                                <figure>
                                    <div class="shot">
                                        <a class="shot__link" data-lightbox data-lightbox-group="case-a" href="assets/03-paths.png">
                                            <picture>
                                                <source srcset="
                                                        assets/03-paths-720.webp  720w,
                                                        assets/03-paths.webp     1440w
                                                    " sizes="(min-width: 900px) 45vw, 100vw" type="image/webp">
                                                <img src="assets/03-paths.png" srcset="
                                                        assets/03-paths-720.png  720w,
                                                        assets/03-paths.png     1440w
                                                    " sizes="(min-width: 900px) 45vw, 100vw" width="1440" height="1500" loading="lazy" decoding="async" alt="Learning paths hub with a role selector at the top and path cards showing difficulty, term count, estimated time, and prerequisite chips.">
                                            </picture>
                                        </a>
                                    </div>
                                    <figcaption>
                                        <b>Learning paths.</b> Role-based entry
                                        points, difficulty labels, and
                                        prerequisite hints. A curriculum, not a
                                        link list.
                                    </figcaption>
                                </figure>
                            </div>

                            <figure>
                                <div class="shot shot--tall">
                                    <a class="shot__link" data-lightbox data-lightbox-group="case-a" href="assets/04-whats-new.png">
                                        <picture>
                                            <source srcset="
                                                    assets/04-whats-new-720.webp  720w,
                                                    assets/04-whats-new.webp     1440w
                                                " sizes="(min-width: 1180px) 1100px, 100vw" type="image/webp">
                                            <img src="assets/04-whats-new.png" srcset="
                                                    assets/04-whats-new-720.png  720w,
                                                    assets/04-whats-new.png     1440w
                                                " sizes="(min-width: 1180px) 1100px, 100vw" width="1440" height="1400" loading="lazy" decoding="async" alt="What's New feed with platform and type filters, entries grouped by month, and a second column listing monitored documentation sources.">
                                        </picture>
                                    </a>
                                </div>
                                <figcaption>
                                    <b>What’s New.</b> A scheduled
                                    ingestion job normalizes 13 sources into one
                                    filterable feed, with a hard guard against
                                    overwriting the archive on a failed parse.
                                </figcaption>
                            </figure>
                        </div>
                    </article>

                    <!-- CASE B -->
                    <article class="case" id="case-b" aria-labelledby="case-briefing">
                        <header class="case-head">
                            <span class="case-kicker">Case B · Publishing</span>
                            <h3 id="case-briefing">
                                A briefing that explains what changed and why it
                                matters.
                            </h3>
                            <p class="case-summary">
                                Five editions of a monthly briefing. Each picks
                                two or three themes, compares how AWS,
                                Microsoft, Google, and Snowflake approach them,
                                and ends with what it means for a specific
                                reader.
                            </p>
                            <ul class="pills">
                                <li class="pill pill--accent">Editorial design</li>
                                <li class="pill">Data-driven rendering</li>
                                <li class="pill">Export &amp; print</li>
                                <li class="pill">Persona model</li>
                            </ul>
                        </header>

                        <figure class="case-video" data-case-video>
                            <div class="case-video__frame">
                                <video class="case-video__media" poster="assets/video/case-b-poster.webp" width="1600" height="900" muted loop playsinline preload="none" aria-label="A ten-second loop of the briefing feed reordering when the reader changes.">
                                    <source src="assets/video/case-b.webm" type="video/webm">
                                    <source src="assets/video/case-b.mp4" type="video/mp4">
                                </video>
                                <img class="case-video__still" src="assets/video/case-b-poster.webp" width="1600" height="900" alt="" loading="eager" decoding="async">
                            </div>
                            <figcaption>
                                <span class="case-video__text">
                                    <b>The same feed, two readers.</b> Switching the reader
                                    from <b>All</b> to <b>Explorer</b> moves the deep-dive
                                    section above what's new. Same edition, same cards,
                                    different order. Ten-second loop, no sound.
                                </span>
                                <button class="case-video__toggle" type="button" data-video-toggle aria-label="Pause the clip">
                                    <span class="case-video__icon" data-video-icon aria-hidden="true"></span>
                                    <span data-video-label>Pause</span>
                                </button>
                            </figcaption>
                        </figure>

                        <div class="grid-2 mb-4">
                            <figure>
                                <div class="shot">
                                    <a class="shot__link" data-lightbox data-lightbox-group="case-b" href="assets/05-feed.png">
                                        <picture>
                                            <source srcset="
                                                    assets/05-feed-720.webp  720w,
                                                    assets/05-feed.webp     1440w
                                                " sizes="(min-width: 900px) 45vw, 100vw" type="image/webp">
                                            <img src="assets/05-feed.png" srcset="
                                                    assets/05-feed-720.png  720w,
                                                    assets/05-feed.png     1440w
                                                " sizes="(min-width: 900px) 45vw, 100vw" width="1440" height="1500" loading="lazy" decoding="async" alt="Newsletter feed page with an edition title, persona filter pills, a What's New section of cards, a Deep Dive section, and quick links.">
                                        </picture>
                                    </a>
                                </div>
                                <figcaption>
                                    <b>Feed.</b> Discovery layer: edition
                                    summary, persona toggle, and cards grouped
                                    by “what changed” and
                                    “deep dive.”
                                </figcaption>
                            </figure>
                            <figure>
                                <div class="shot">
                                    <a class="shot__link" data-lightbox data-lightbox-group="case-b" href="assets/06-edition.png">
                                        <picture>
                                            <source srcset="
                                                    assets/06-edition-720.webp  720w,
                                                    assets/06-edition.webp     1440w
                                                " sizes="(min-width: 900px) 45vw, 100vw" type="image/webp">
                                            <img src="assets/06-edition.png" srcset="
                                                    assets/06-edition-720.png  720w,
                                                    assets/06-edition.png     1440w
                                                " sizes="(min-width: 900px) 45vw, 100vw" width="1440" height="1500" loading="lazy" decoding="async" alt="Edition page showing a full topic with a numbered heading, platform tags, an intro, and per-platform analysis sections with source links.">
                                        </picture>
                                    </a>
                                </div>
                                <figcaption>
                                    <b>Edition.</b> Reading layer: topic-first,
                                    with the same theme analyzed per hyperscaler
                                    and a source link under each claim.
                                </figcaption>
                            </figure>
                        </div>

                        <div class="case-grid">
                            <div class="blocks">
                                <section class="block">
                                    <h4>Problem</h4>
                                    <p>
                                        Marketplace rules change constantly: fee
                                        structures, co-sell eligibility,
                                        committed-spend rules. A weekly
                                        changelog was accurate and useless. It
                                        told people
                                        <em>what happened</em> without telling
                                        them <em>whether to care</em>.
                                    </p>
                                </section>

                                <section class="block">
                                    <h4>What I built</h4>
                                    <ul>
                                        <li>
                                            A two-layer architecture: a
                                            scannable <strong>feed</strong> for
                                            triage and a long-form
                                            <strong>edition</strong> page for
                                            depth, sharing one data layer.
                                        </li>
                                        <li>
                                            <strong>43 topic objects</strong>
                                            across <strong>5 editions</strong>
                                            (15 published), ~6,300 words of
                                            published analysis, every
                                            hyperscaler section carrying a
                                            source.
                                        </li>
                                        <li>
                                            A
                                            <strong>persona model</strong>
                                            (Explorer / Tracker) that reorders
                                            the page by intent: learning or
                                            monitoring.
                                        </li>
                                        <li>
                                            <strong>Export to self-contained HTML
                                                and print/PDF</strong>, because the real distribution
                                            channel was email and a forwarded
                                            file, not a website.
                                        </li>
                                        <li>
                                            A glossary drawer embedded as a
                                            480px iframe, so a reader can
                                            resolve a term without losing their
                                            place.
                                        </li>
                                    </ul>
                                </section>

                                <section class="block">
                                    <h4>Key decisions</h4>
                                    <p class="decision">
                                        <strong>Topic-first, not
                                            platform-first.</strong>
                                        A section per hyperscaler would have
                                        been easier to write and worse to read.
                                        Organizing by theme forces the
                                        comparison and surfaces where the
                                        platforms diverge.
                                    </p>
                                    <p class="decision">
                                        <strong>Every claim gets a source,
                                            inline.</strong>
                                        Not a bibliography at the bottom. The
                                        link sits under the claim it supports,
                                        because the reader’s next move is
                                        usually “show me.”
                                    </p>
                                    <p class="decision">
                                        <strong>Reuse the glossary instead of
                                            rewriting it.</strong>
                                        Definitions live in one place. The
                                        briefing links into the reference
                                        instead of maintaining a second,
                                        drifting copy.
                                    </p>
                                </section>

                                <section class="block">
                                    <h4>Scope and limits</h4>
                                    <p>
                                        A nine-day prototype built with sample
                                        data. The editions show the architecture
                                        and editorial model. They were not
                                        distributed to customers, and there are
                                        no open or click metrics. The real
                                        channel was email and a forwarded file,
                                        which is why export and print exist.
                                    </p>
                                    <p class="small muted mb-0">
                                        <a href="#limits">See the full limits list ↓</a>
                                    </p>
                                </section>
                            </div>

                            <aside class="sidebar" aria-label="Project facts: Monthly briefing">
                                <h4>At a glance</h4>
                                <dl>
                                    <dt>Role</dt>
                                    <dd>
                                        Publishing, topic discovery, frontend
                                    </dd>
                                    <dt>Span</dt>
                                    <dd>9 days to working prototype</dd>
                                    <dt>Commits</dt>
                                    <dd>27</dd>
                                    <dt>Code</dt>
                                    <dd>~5k lines</dd>
                                    <dt>Editions</dt>
                                    <dd>5</dd>
                                    <dt>Topics</dt>
                                    <dd>43 drafted, 15 published</dd>
                                    <dt>Stack</dt>
                                    <dd>ES modules, CSS, no build</dd>
                                </dl>
                            </aside>
                        </div>
                    </article>

                    <!-- CASE C -->
                    <article class="case" id="case-c" aria-labelledby="case-curriculum">
                        <header class="case-head">
                            <span class="case-kicker">Case C · Curriculum</span>
                            <h3 id="case-curriculum">
                                A seven-week onboarding curriculum, sourced
                                before it was written.
                            </h3>
                            <p class="case-summary">
                                A path from marketplace concepts to co-sell
                                judgment. Thirteen modules and thirteen quizzes
                                are drafted. All six content weeks are
                                source-mapped, with gaps marked.
                            </p>
                            <ul class="pills">
                                <li class="pill pill--accent">Instructional design</li>
                                <li class="pill">Curriculum architecture</li>
                                <li class="pill">Assessment</li>
                                <li class="pill">Source mapping</li>
                            </ul>
                        </header>

                        <figure class="case-video" data-case-video>
                            <div class="case-video__frame">
                                <video class="case-video__media" poster="assets/video/case-c-poster.webp" width="1600" height="900" muted loop playsinline preload="none" aria-label="A ten-second loop of the curriculum map and drafting process being drawn.">
                                    <source src="assets/video/case-c.webm" type="video/webm">
                                    <source src="assets/video/case-c.mp4" type="video/mp4">
                                </video>
                                <img class="case-video__still" src="assets/video/case-c-poster.webp" width="1600" height="900" alt="" loading="eager" decoding="async">
                            </div>
                            <figcaption>
                                <span class="case-video__text">
                                    <b>The map, drawn in order.</b> Seven weeks, then the
                                    eight steps each module is drafted through. Thirteen
                                    modules and thirteen quizzes, 146 questions between
                                    them. Ten-second loop, no sound.
                                </span>
                                <button class="case-video__toggle" type="button" data-video-toggle aria-label="Pause the clip">
                                    <span class="case-video__icon" data-video-icon aria-hidden="true"></span>
                                    <span data-video-label>Pause</span>
                                </button>
                            </figcaption>
                        </figure>

                        <figure class="mb-4">
                            <div class="shot diagram" tabindex="0" role="region" aria-label="Curriculum map">
                                <a class="shot__link" data-lightbox data-lightbox-group="case-c" href="assets/curriculum-map.svg">
                                    <img src="assets/curriculum-map.svg" width="1200" height="560" loading="lazy" decoding="async" alt="Curriculum map: six content weeks moving from marketplace concepts through integrations, CRM, co-sell, customer success, and BizOps case studies, followed by a graduation week and a skills-verification capstone. Weeks 1 to 4 are drafted; weeks 5 and 6 are mapped.">
                                </a>
                            </div>
                            <figcaption>
                                <b>Curriculum map.</b> Six content weeks, a
                                graduation week, and a capstone. Drafted modules
                                are filled; mapped-only weeks are outlined.
                            </figcaption>
                        </figure>

                        <div class="case-grid">
                            <div class="blocks">
                                <section class="block">
                                    <h4>Problem</h4>
                                    <p>
                                        New hires were expected to learn a
                                        contractual, regional, multi-platform
                                        product by shadowing. There was no
                                        reading order, no shared vocabulary, and
                                        no way to check whether someone
                                        understood a process before putting them
                                        in front of a customer. The source
                                        material existed in a knowledge base,
                                        product docs, call recordings, and three
                                        people’s notes, but it had never
                                        been sequenced.
                                    </p>
                                </section>

                                <section class="block">
                                    <h4>What I built</h4>
                                    <ul>
                                        <li>
                                            <strong>13 modules and 13
                                                quizzes</strong>
                                            (146 questions), paired one-to-one
                                            by folder. The first four content
                                            weeks are drafted; weeks 5–6 are
                                            mapped but not yet written.
                                        </li>
                                        <li>
                                            A
                                            <strong>246-row source map</strong>
                                            covering weeks 1–6, with two columns
                                            per topic (a company source and an
                                            official platform source), and gaps
                                            marked explicitly.
                                        </li>
                                        <li>
                                            <strong>~17,000 words</strong> of
                                            module prose using one skeleton: why
                                            it matters, mental model, mechanics,
                                            worked example, and a check for
                                            understanding.
                                        </li>
                                        <li>
                                            An
                                            <strong>answer key kept out of the quiz
                                                files</strong>: Week 1–2 keys are stored as
                                            SHA-256 hashes in a separate file,
                                            with the limitation stated in the
                                            file. That is obfuscation, not
                                            security.
                                        </li>
                                        <li>
                                            <strong>108 commits over four
                                                weeks</strong>, with a changelog and per-change
                                            diff backups for every module and
                                            quiz.
                                        </li>
                                    </ul>
                                </section>

                                <section class="block">
                                    <h4>Key decisions</h4>
                                    <p class="decision">
                                        <strong>Source map before prose.</strong>
                                        The first artifact was a two-column
                                        source map, not a lesson. If a topic had
                                        no authoritative source, it was marked
                                        as a gap instead of filled with
                                        plausible prose.
                                    </p>
                                    <p class="decision">
                                        <strong>Make the pairing rule
                                            structural.</strong>
                                        Every module folder has a matching quiz
                                        folder, and a module without a quiz
                                        fails review. No orphan modules or
                                        quizzes.
                                    </p>
                                    <p class="decision">
                                        <strong>Keep answers out of the quiz
                                            files.</strong>
                                        Week 1–2 keys live as SHA-256 hashes in
                                        a separate file. The file says plainly
                                        that this is obfuscation, not security.
                                        The point is to keep casual viewers from
                                        reading answers in the quiz source.
                                    </p>
                                    <p class="decision">
                                        <strong>Keep drafting and publishing
                                            separate.</strong>
                                        The repository is the drafting layer.
                                        Publishing to the internal LMS is an
                                        explicit, approved step. Nothing is live
                                        by default.
                                    </p>
                                </section>

                                <section class="block">
                                    <h4>Scope and limits</h4>
                                    <p>
                                        Drafted and reviewed, not delivered to a
                                        live cohort. Weeks 5–6 and the capstone
                                        are mapped but not written. There is no
                                        completion, retention, or
                                        assessment-outcome data yet. This case
                                        covers the design, sourcing, and
                                        assessment structure.
                                    </p>
                                    <p class="small muted mb-0">
                                        <a href="#limits">See the full limits list ↓</a>
                                    </p>
                                </section>
                            </div>

                            <aside class="sidebar" aria-label="Project facts: Onboarding curriculum">
                                <h4>At a glance</h4>
                                <dl>
                                    <dt>Role</dt>
                                    <dd>
                                        Curriculum design, drafting, assessment,
                                        source mapping
                                    </dd>
                                    <dt>Span</dt>
                                    <dd>Aug – Sep 2026</dd>
                                    <dt>Modules</dt>
                                    <dd>13 drafted (weeks 1–4)</dd>
                                    <dt>Quizzes</dt>
                                    <dd>13 · 146 questions</dd>
                                    <dt>Source map</dt>
                                    <dd>246 rows, weeks 1–6</dd>
                                    <dt>Commits</dt>
                                    <dd>108</dd>
                                    <dt>Stack</dt>
                                    <dd>Markdown, structured quiz schema</dd>
                                </dl>
                            </aside>
                        </div>
                    </article>

                    <!-- CASE D -->
                    <article class="case" id="case-d" aria-labelledby="case-ops">
                        <header class="case-head">
                            <span class="case-kicker">Case D · Operations model</span>
                            <h3 id="case-ops">
                                An AI content pipeline built around the review
                                gate.
                            </h3>
                            <p class="case-summary">
                                Seven agent specifications, three skill
                                documents, and a two-gate review process. A
                                repeatable way to produce research-heavy content
                                without publishing hallucinations.
                            </p>
                            <ul class="pills">
                                <li class="pill pill--accent">AI operations</li>
                                <li class="pill">Process design</li>
                                <li class="pill">Prompt engineering</li>
                                <li class="pill">Editorial standards</li>
                            </ul>
                        </header>

                        <figure class="case-video" data-case-video>
                            <div class="case-video__frame">
                                <video class="case-video__media" poster="assets/video/case-d-poster.webp" width="1600" height="900" muted loop playsinline preload="none" aria-label="A ten-second loop of a pipeline run report, an agent's reasoning, and the writing guide.">
                                    <source src="assets/video/case-d.webm" type="video/webm">
                                    <source src="assets/video/case-d.mp4" type="video/mp4">
                                </video>
                                <img class="case-video__still" src="assets/video/case-d-poster.webp" width="1600" height="900" alt="" loading="eager" decoding="async">
                            </div>
                            <figcaption>
                                <span class="case-video__text">
                                    <b>A run leaves a paper trail.</b> Six sources scanned,
                                    72 entries fetched, five candidates kept — then every
                                    agent's reasoning is written down, because that is what
                                    the first gate reads. Ten-second loop, no sound.
                                </span>
                                <button class="case-video__toggle" type="button" data-video-toggle aria-label="Pause the clip">
                                    <span class="case-video__icon" data-video-icon aria-hidden="true"></span>
                                    <span data-video-label>Pause</span>
                                </button>
                            </figcaption>
                        </figure>

                        <figure class="mb-4">
                            <div class="shot diagram" tabindex="0" role="region" aria-label="Two-gate review pipeline">
                                <a class="shot__link" data-lightbox data-lightbox-group="case-d" href="assets/agent-gate.svg">
                                    <img src="assets/agent-gate.svg" width="1200" height="420" loading="lazy" decoding="async" alt="Pipeline diagram: sources feed a discovery agent, which writes a reasoning report. Gate 1 is a human review of the reasoning before a draft is opened. The draft then goes through Gate 2, which verifies claims and sources before publishing.">
                                </a>
                            </div>
                            <figcaption>
                                <b>Review gates.</b> The reasoning report is
                                reviewed before the draft is opened; a rejected
                                topic costs one read, not a rewrite.
                            </figcaption>
                        </figure>

                        <div class="case-grid">
                            <div class="blocks">
                                <section class="block">
                                    <h4>Problem</h4>
                                    <p>
                                        Research-heavy content has two failure
                                        modes: it is slow, or it is confidently
                                        wrong. LLM drafting solved the first and
                                        made the second worse. A plausible
                                        sentence about a fee schedule looks the
                                        same as a verified one until someone
                                        checks.
                                    </p>
                                </section>

                                <section class="block">
                                    <h4>What I built</h4>
                                    <ul>
                                        <li>
                                            <strong>Seven agent specs</strong>
                                            (554 lines), each with a typed
                                            output schema, confidence field, and
                                            explicit failure behavior.
                                        </li>
                                        <li>
                                            <strong>Three skill documents</strong>: topic discovery (198 lines), UX
                                            outline (263), and a writing guide
                                            (777) with six content types, worked
                                            examples, and persona reframings.
                                        </li>
                                        <li>
                                            A
                                            <strong>two-gate review model</strong>: the reasoning report is reviewed
                                            <em>before</em> the draft is opened,
                                            so a bad topic is rejected in one
                                            read.
                                        </li>
                                        <li>
                                            An
                                            <strong>anti-approximation rule</strong>
                                            in the writing guide: if you cannot
                                            cite an exact number, you do not
                                            publish. You flag it
                                            <code>[VERIFY]</code>.
                                        </li>
                                        <li>
                                            <strong>Two documented pipeline
                                                runs</strong>
                                            producing 3 drafts and 10 topics,
                                            including a verification pass that
                                            caught a bad CAGR figure, a press
                                            release from the wrong year, and two
                                            wrong product versions.
                                        </li>
                                    </ul>
                                </section>

                                <section class="block">
                                    <h4>Key decisions</h4>
                                    <p class="decision">
                                        <strong>Review the reasoning first.</strong>
                                        Reviewing the reasoning report first
                                        makes rejection cheap and turns the
                                        alternatives list into a swap mechanism.
                                        This was the most useful idea in the
                                        system.
                                    </p>
                                    <p class="decision">
                                        <strong>Define every handoff.</strong>
                                        Every handoff has a JSON schema, a
                                        confidence level, and a defined failure
                                        mode. “Never output
                                        <code>unchanged</code> if the hash
                                        comparison was skipped” is the
                                        kind of rule that prevents silent
                                        corruption.
                                    </p>
                                    <p class="decision">
                                        <strong>Write for the newcomer.</strong>
                                        When in doubt, the writing guide
                                        defaults to the 101 reader.
                                        Practitioners can skim an explanation;
                                        newcomers cannot fill a gap they do not
                                        know exists.
                                    </p>
                                </section>

                                <section class="block">
                                    <h4>Scope and limits</h4>
                                    <p>
                                        This was a designed and piloted
                                        operating model, not an automated
                                        system. Agents ran as prompted sessions
                                        with a human in the loop. There was no
                                        orchestration code, scheduler, or
                                        evaluation harness. The value is in the
                                        contracts and the review design, and in
                                        knowing what was missing.
                                    </p>
                                    <p class="small muted mb-0">
                                        <a href="#limits">See the full limits list ↓</a>
                                    </p>
                                </section>
                            </div>

                            <aside class="sidebar" aria-label="Project facts: AI content model">
                                <h4>At a glance</h4>
                                <dl>
                                    <dt>Role</dt>
                                    <dd>
                                        Discovery + orchestration; integrated 2
                                        collaborators’ skill docs
                                    </dd>
                                    <dt>Span</dt>
                                    <dd>May – Jun 2026</dd>
                                    <dt>Agents</dt>
                                    <dd>7 specs</dd>
                                    <dt>Skills</dt>
                                    <dd>3 documents, ~1,240 lines</dd>
                                    <dt>Runs</dt>
                                    <dd>2 documented</dd>
                                    <dt>Output</dt>
                                    <dd>3 drafts, 10 topics</dd>
                                    <dt>Status</dt>
                                    <dd>Piloted, human-in-the-loop</dd>
                                </dl>
                            </aside>
                        </div>
                    </article>
                </section>`,

    `<section class="section" id="earlier">
                    <span class="section-num">04</span>
                    <h2>
                        Help center, internal tool, client sites, and side
                        projects.
                    </h2>
                    <p class="lede mb-4">
                        Since 2015, I have worked in support, knowledge
                        management, and web development. The work below covers a
                        help center migration, an internal invoicing system, six
                        client sites, a capstone, and three coursework builds.
                    </p>

                    <div class="divider-top">
                        <h3 class="subhead">
                            A help center, an internal tool, and six client
                            sites.
                        </h3>

                        <div class="projects">
                            <article class="project">
                                <span class="case-kicker">Sep 2023 – Dec 2025 · Help center</span>
                                <h4>HR SaaS Help Center</h4>
                                <p>
                                    A help center for an all-in-one HR SaaS
                                    focused on restaurant teams, built on
                                    Intercom’s Help Center product.
                                    Content was migrated from Salesforce
                                    Knowledge and structured in Markdown, with
                                    custom CSS and HTML.
                                </p>
                                <ul class="pills">
                                    <li class="pill">Intercom</li>
                                    <li class="pill">Salesforce Knowledge</li>
                                    <li class="pill">Markdown</li>
                                    <li class="pill">CSS</li>
                                    <li class="pill">HTML</li>
                                </ul>
                            </article>

                            <article class="project">
                                <span class="case-kicker">Apr – May 2023 · Internal tool</span>
                                <h4>Internal Invoice System</h4>
                                <p>
                                    An internal invoicing system built with
                                    Laravel 10 and PostgreSQL. I was senior
                                    developer and main front-end developer,
                                    covering the interface, the PHP application,
                                    and the database. Internal use only.
                                </p>
                                <ul class="pills">
                                    <li class="pill">Laravel 10</li>
                                    <li class="pill">PHP</li>
                                    <li class="pill">PostgreSQL</li>
                                    <li class="pill">jQuery</li>
                                    <li class="pill">HTML/CSS</li>
                                </ul>
                            </article>
                        </div>

                        <h3 class="subhead mt-5">Client sites, 2023</h3>
                        <p class="small muted">
                            Six production sites in five months, each built or
                            rebuilt to a client brief. The work was mostly HTML,
                            CSS, JavaScript, and jQuery, with PHP and Bootstrap
                            where the project needed them. Links open the live
                            sites.
                        </p>

                        <div class="site-grid">
                            <article class="site">
                                <figure class="site__shot">
                                    <a class="shot__link" data-lightbox data-lightbox-group="sites" href="assets/sites/hyeg-400.jpg">
                                        <picture>
                                            <source type="image/webp" srcset="
                                                    assets/sites/hyeg-400.webp 400w,
                                                    assets/sites/hyeg-800.webp 800w
                                                " sizes="(min-width: 1000px) 360px, (min-width: 700px) 45vw, 92vw">
                                            <img src="assets/sites/hyeg-400.jpg" srcset="
                                                    assets/sites/hyeg-400.jpg 400w,
                                                    assets/sites/hyeg-800.jpg 800w
                                                " sizes="(min-width: 1000px) 360px, (min-width: 700px) 45vw, 92vw" width="800" height="500" alt="Screenshot of the HYEG home page." loading="lazy" decoding="async">
                                        </picture>
                                    </a>
                                </figure>
                                <span class="site-when">Mar 2023</span>
                                <h4>HYEG</h4>
                                <p>
                                    Mobile view for the HYEG website. Main
                                    front-end developer.
                                </p>
                                <p class="site-stack">
                                    HTML · CSS · JS · jQuery · PHP
                                </p>
                                <a href="https://www.hyeg.jp/" target="_blank" rel="noopener">Visit HYEG<span class="visually-hidden"> (opens in a new tab)</span>
                                    <span aria-hidden="true">↗</span></a>
                            </article>

                            <article class="site">
                                <figure class="site__shot">
                                    <a class="shot__link" data-lightbox data-lightbox-group="sites" href="assets/sites/lifesuppo-400.jpg">
                                        <picture>
                                            <source type="image/webp" srcset="
                                                    assets/sites/lifesuppo-400.webp 400w,
                                                    assets/sites/lifesuppo-800.webp 800w
                                                " sizes="(min-width: 1000px) 360px, (min-width: 700px) 45vw, 92vw">
                                            <img src="assets/sites/lifesuppo-400.jpg" srcset="
                                                    assets/sites/lifesuppo-400.jpg 400w,
                                                    assets/sites/lifesuppo-800.jpg 800w
                                                " sizes="(min-width: 1000px) 360px, (min-width: 700px) 45vw, 92vw" width="800" height="500" alt="Screenshot of the Life Support Center Tomonokai home page." loading="lazy" decoding="async">
                                        </picture>
                                    </a>
                                </figure>
                                <span class="site-when">Apr – May 2023</span>
                                <h4>Life Support Center Tomonokai</h4>
                                <p>
                                    Rebuilt the welfare association’s site
                                    to modern design standards. Front-end
                                    developer.
                                </p>
                                <p class="site-stack">
                                    HTML · CSS · JS · jQuery · Bootstrap
                                </p>
                                <a href="https://www.lifesuppo.jp/" target="_blank" rel="noopener">Visit Lifesuppo<span class="visually-hidden"> (opens in a new tab)</span>
                                    <span aria-hidden="true">↗</span></a>
                            </article>

                            <article class="site">
                                <figure class="site__shot">
                                    <a class="shot__link" data-lightbox data-lightbox-group="sites" href="assets/sites/maedachiro-400.jpg">
                                        <picture>
                                            <source type="image/webp" srcset="
                                                    assets/sites/maedachiro-400.webp 400w,
                                                    assets/sites/maedachiro-800.webp 800w
                                                " sizes="(min-width: 1000px) 360px, (min-width: 700px) 45vw, 92vw">
                                            <img src="assets/sites/maedachiro-400.jpg" srcset="
                                                    assets/sites/maedachiro-400.jpg 400w,
                                                    assets/sites/maedachiro-800.jpg 800w
                                                " sizes="(min-width: 1000px) 360px, (min-width: 700px) 45vw, 92vw" width="800" height="500" alt="Screenshot of the Maeda Chiropractic home page." loading="lazy" decoding="async">
                                        </picture>
                                    </a>
                                </figure>
                                <span class="site-when">May 2023</span>
                                <h4>Maeda Chiropractic</h4>
                                <p>
                                    Rebuilt the clinic’s site from the
                                    existing one. Main front-end developer.
                                </p>
                                <p class="site-stack">
                                    HTML · CSS · JS · jQuery
                                </p>
                                <a href="https://www.maedachiro.com/" target="_blank" rel="noopener">Visit Maedachiro<span class="visually-hidden"> (opens in a new tab)</span>
                                    <span aria-hidden="true">↗</span></a>
                            </article>

                            <article class="site">
                                <figure class="site__shot">
                                    <a class="shot__link" data-lightbox data-lightbox-group="sites" href="assets/sites/morinosion-400.jpg">
                                        <picture>
                                            <source type="image/webp" srcset="
                                                    assets/sites/morinosion-400.webp 400w,
                                                    assets/sites/morinosion-800.webp 800w
                                                " sizes="(min-width: 1000px) 360px, (min-width: 700px) 45vw, 92vw">
                                            <img src="assets/sites/morinosion-400.jpg" srcset="
                                                    assets/sites/morinosion-400.jpg 400w,
                                                    assets/sites/morinosion-800.jpg 800w
                                                " sizes="(min-width: 1000px) 360px, (min-width: 700px) 45vw, 92vw" width="800" height="500" alt="Screenshot of the Mori No Shion home page." loading="lazy" decoding="async">
                                        </picture>
                                    </a>
                                </figure>
                                <span class="site-when">May 2023</span>
                                <h4>Mori No Shion</h4>
                                <p>
                                    Built a new site for a pet memorial service.
                                    Main front-end developer.
                                </p>
                                <p class="site-stack">
                                    HTML · CSS · JS · jQuery
                                </p>
                                <a href="https://www.morinosion.com/" target="_blank" rel="noopener">Visit Morinosion<span class="visually-hidden"> (opens in a new tab)</span>
                                    <span aria-hidden="true">↗</span></a>
                            </article>

                            <article class="site">
                                <figure class="site__shot">
                                    <a class="shot__link" data-lightbox data-lightbox-group="sites" href="assets/sites/aladdin-400.jpg">
                                        <picture>
                                            <source type="image/webp" srcset="
                                                    assets/sites/aladdin-400.webp 400w,
                                                    assets/sites/aladdin-800.webp 800w
                                                " sizes="(min-width: 1000px) 360px, (min-width: 700px) 45vw, 92vw">
                                            <img src="assets/sites/aladdin-400.jpg" srcset="
                                                    assets/sites/aladdin-400.jpg 400w,
                                                    assets/sites/aladdin-800.jpg 800w
                                                " sizes="(min-width: 1000px) 360px, (min-width: 700px) 45vw, 92vw" width="800" height="500" alt="Screenshot of the Aladdin home page." loading="lazy" decoding="async">
                                        </picture>
                                    </a>
                                </figure>
                                <span class="site-when">Jun 2023</span>
                                <h4>Aladdin</h4>
                                <p>
                                    Built a new site for a salon. Main front-end
                                    developer.
                                </p>
                                <p class="site-stack">
                                    HTML · CSS · JS · jQuery
                                </p>
                                <a href="https://www.esthe-aladdin.jp/" target="_blank" rel="noopener">Visit Aladdin<span class="visually-hidden"> (opens in a new tab)</span>
                                    <span aria-hidden="true">↗</span></a>
                            </article>

                            <article class="site">
                                <figure class="site__shot">
                                    <a class="shot__link" data-lightbox data-lightbox-group="sites" href="assets/sites/hanamizuki-400.jpg">
                                        <picture>
                                            <source type="image/webp" srcset="
                                                    assets/sites/hanamizuki-400.webp 400w,
                                                    assets/sites/hanamizuki-800.webp 800w
                                                " sizes="(min-width: 1000px) 360px, (min-width: 700px) 45vw, 92vw">
                                            <img src="assets/sites/hanamizuki-400.jpg" srcset="
                                                    assets/sites/hanamizuki-400.jpg 400w,
                                                    assets/sites/hanamizuki-800.jpg 800w
                                                " sizes="(min-width: 1000px) 360px, (min-width: 700px) 45vw, 92vw" width="800" height="500" alt="Screenshot of the Hanamizuki Chiropractic home page." loading="lazy" decoding="async">
                                        </picture>
                                    </a>
                                </figure>
                                <span class="site-when">Jul 2023</span>
                                <h4>Hanamizuki Chiropractic</h4>
                                <p>
                                    Rebuilt the clinic’s site from the
                                    existing one. Main front-end developer.
                                </p>
                                <p class="site-stack">
                                    HTML · CSS · JS · jQuery
                                </p>
                                <a href="https://hanamizuki-seitai.jp/" target="_blank" rel="noopener">Visit Hanamizuki<span class="visually-hidden"> (opens in a new tab)</span>
                                    <span aria-hidden="true">↗</span></a>
                            </article>
                        </div>
                    </div>

                    <div class="divider-top">
                        <h3 class="subhead">
                            A capstone and an independent course.
                        </h3>
                        <div class="projects">
                            <article class="project">
                                <span class="case-kicker">2023 · KodeGo WD20P capstone</span>
                                <h4>Furlinks adoption platform</h4>
                                <p>
                                    A Laravel 9 dog-adoption platform:
                                    searchable dog profiles, adoption
                                    applications with status tracking, adoption
                                    records, user profiles, authentication, and
                                    private pages for posted and rehomed dogs.
                                    Six-person team; Best Capstone Project.
                                </p>
                                <ul class="pills">
                                    <li class="pill">Laravel</li>
                                    <li class="pill">PHP</li>
                                    <li class="pill">MySQL</li>
                                </ul>
                            </article>

                            <article class="project">
                                <span class="case-kicker">2026 · Self-directed course</span>
                                <h4>AWS exam prep course</h4>
                                <p>
                                    23 lessons across four exam domains,
                                    weighted to the official blueprint. Built
                                    with a single-file study hub, a 40-entry
                                    dated corrections register, three flagged
                                    content gaps, and an explicit
                                    in-scope/out-of-scope service audit. Built
                                    in ten days.
                                </p>
                                <ul class="pills">
                                    <li class="pill">Instructional design</li>
                                    <li class="pill">AWS</li>
                                </ul>
                            </article>
                        </div>
                    </div>

                    <div class="divider-top">
                        <h3 class="subhead">Three coursework builds.</h3>
                        <p class="small muted">
                            Guided Python projects from Boot.dev. Each one is a
                            small, complete program rather than a snippet: a
                            tool-calling chatbot, an arcade game, and a
                            command-line text analyzer.
                        </p>
                        <div class="projects projects--3">
                            <article class="project">
                                <span class="case-kicker">2026 · Boot.dev</span>
                                <h4>AI Bot</h4>
                                <p>
                                    A command-line chatbot using Gemini 2.5
                                    Flash. Function calling lets it list, read,
                                    write, and run Python files inside a
                                    sandboxed working directory. Multi-turn
                                    history, token accounting, and a verbose
                                    trace.
                                </p>
                                <ul class="pills">
                                    <li class="pill">Python</li>
                                    <li class="pill">Gemini API</li>
                                </ul>
                            </article>

                            <article class="project">
                                <span class="case-kicker">2026 · Boot.dev</span>
                                <h4>Asteroids</h4>
                                <p>
                                    A Pygame arcade game: player movement and
                                    rotation, a spawning asteroid field,
                                    shooting with a cooldown, collision
                                    detection, and asteroids that split into
                                    smaller pieces when hit.
                                </p>
                                <ul class="pills">
                                    <li class="pill">Python</li>
                                    <li class="pill">Pygame</li>
                                </ul>
                            </article>

                            <article class="project">
                                <span class="case-kicker">2025 · Boot.dev</span>
                                <h4>BookBot</h4>
                                <p>
                                    A command-line text analyzer. It reads a
                                    book file, counts the words, then ranks
                                    character frequency and prints an
                                    alphabetical report.
                                </p>
                                <ul class="pills">
                                    <li class="pill">Python</li>
                                    <li class="pill">CLI</li>
                                </ul>
                            </article>
                        </div>
                    </div>
                </section>`,

    `<section class="section" id="training">
                    <span class="section-num">05</span>
                    <h2>How I learned the work.</h2>
                    <p class="lede mb-4">
                        No computer science degree. A bootcamp, a stack of
                        self-directed courses, and a habit of building the thing
                        I just read about.
                    </p>

                    <div class="training">
                        <article class="training__item">
                            <p class="training__meta">2023 · KodeGo</p>
                            <h3>Full-stack Web Development</h3>
                            <p>
                                Sixteen-week bootcamp. Leadership Award, Best
                                Capstone Project, and Top Student for Batch
                                WD20P.
                            </p>
                        </article>
                        <article class="training__item">
                            <p class="training__meta">2026 · AWS / TESDA</p>
                            <h3>Cloud Practitioner prep</h3>
                            <p>
                                CLF-C02 preparatory coursework across cloud
                                concepts, core services, security, architecture,
                                pricing, and support. Currently studying AI
                                Practitioner (AIF-C01).
                            </p>
                        </article>
                        <article class="training__item">
                            <p class="training__meta">
                                2023 · Google / Coursera
                            </p>
                            <h3>Foundations of UX Design</h3>
                            <p>
                                Research, wireframes, and the parts of design
                                that make documentation easier to use.
                            </p>
                        </article>
                        <article class="training__item">
                            <p class="training__meta">2025–2026 · Boot.dev</p>
                            <h3>Programming practice</h3>
                            <p>
                                Python, JavaScript, TypeScript, SQL, Git, Linux,
                                and object-oriented and functional patterns, one
                                course at a time.
                            </p>
                        </article>
                        <article class="training__item">
                            <p class="training__meta">2022–2023 · Sololearn</p>
                            <h3>Web fundamentals</h3>
                            <p>
                                HTML, CSS, responsive design, JavaScript, and
                                Python fundamentals.
                            </p>
                        </article>
                        <article class="training__item">
                            <p class="training__meta">
                                2010–2012 · Adamson University
                            </p>
                            <h3>BS Chemical Engineering</h3>
                            <p>Two years of engineering coursework.</p>
                        </article>
                    </div>
                </section>`,

    `<section class="section" id="engineering">
                    <span class="section-num">06</span>
                    <h2>How the sites are built.</h2>
                    <p class="lede">
                        The reference and briefing sites are static: no
                        framework, no bundler, and no server. That was a
                        deliberate trade. Less abstraction to maintain, at the
                        cost of hand-rolling the parts a framework would give
                        you.
                    </p>

                    <div class="case-grid mt-5">
                        <div class="blocks">
                            <section class="block">
                                <h3>Data is the source of truth</h3>
                                <p>
                                    Terms, paths, and walkthroughs are plain JS
                                    modules with a documented schema. Rendering
                                    derives from data: comparison groups, tag
                                    colors, and section ordering are computed,
                                    not duplicated. Term difficulty is assigned
                                    per term against a rubric.
                                </p>
                            </section>
                            <section class="block">
                                <h3>Search degrades gracefully</h3>
                                <p>
                                    Exact substring matching runs first. When it
                                    returns nothing, a subsequence scorer takes
                                    over, weighting term names three times
                                    higher than body text. So
                                    <em>“cppp”</em> still finds
                                    <em>CPPO</em> without a search index or a
                                    dependency.
                                </p>
                            </section>
                            <section class="block">
                                <h3>Accessibility is a constraint</h3>
                                <p>
                                    Keyboard-operable cards, focus trapping in
                                    modals, <code>aria-live</code> regions for
                                    filtered results, 44px touch targets, skip
                                    links, and a documented contrast floor. Some
                                    of it is imperfect (see
                                    <a href="#limits">Limits</a>), but it was
                                    designed in, not bolted on.
                                </p>
                            </section>
                            <section class="block">
                                <h3>Failure modes are explicit</h3>
                                <p>
                                    The ingestion script aborts instead of
                                    overwriting the archive when a source parses
                                    to zero entries. That guard was added after
                                    a near-miss that would have deleted 1,607
                                    records. Per-source merge semantics exist
                                    because “replace” was silently
                                    dropping posts.
                                </p>
                            </section>
                        </div>

                        <aside class="sidebar" aria-label="Stack summary">
                            <h3>Stack</h3>
                            <dl>
                                <dt>Runtime</dt>
                                <dd>Browser, ES modules</dd>
                                <dt>Styling</dt>
                                <dd>Hand-written CSS, custom properties</dd>
                                <dt>Data</dt>
                                <dd>JS modules + CSV mirrors</dd>
                                <dt>Automation</dt>
                                <dd>Node script, GitHub Actions cron</dd>
                                <dt>Hosting</dt>
                                <dd>GitHub Pages</dd>
                                <dt>Build</dt>
                                <dd>None</dd>
                            </dl>
                        </aside>
                    </div>

                    <figure class="code-wrap" id="code-snippets">
                        <figcaption class="code-head">
                            <span>app/search.js — subsequence scoring</span>
                            <span>vanilla JS, no dependencies</span>
                        </figcaption>
                        <pre tabindex="0" aria-label="Code sample: subsequence scoring"><code><span class="c-com">// Subsequence fuzzy match — returns a score &gt; 0 if all query chars appear
// in order within text, rewarding consecutive runs. Returns 0 on no match.</span>
<span class="c-key">function</span> <span class="c-fn">fuzzyScore</span>(text, query) {
  <span class="c-key">if</span> (!text) <span class="c-key">return</span> 0;
  <span class="c-key">const</span> t = text.toLowerCase();
  <span class="c-key">const</span> q = query.toLowerCase();
  <span class="c-key">let</span> ti = 0, qi = 0, score = 0, consecutive = 0;
  <span class="c-key">while</span> (ti &lt; t.length &amp;&amp; qi &lt; q.length) {
    <span class="c-key">if</span> (t[ti] === q[qi]) {
      score += 1 + consecutive;   <span class="c-com">// reward adjacent hits</span>
      consecutive++;
      qi++;
    } <span class="c-key">else</span> {
      consecutive = 0;
    }
    ti++;
  }
  <span class="c-key">return</span> qi === q.length ? score : 0;
}</code></pre>
                    </figure>

                    <figure class="code-wrap">
                        <figcaption class="code-head">
                            <span>app/compare-data.js — alias-graph derivation
                                (excerpt)</span>
                            <span>union-find, no second mapping table</span>
                        </figcaption>
                        <pre tabindex="0" aria-label="Code sample: alias-graph derivation"><code><span class="c-com">// Union-find: each term starts in its own set; union() merges sets.</span>
<span class="c-key">function</span> <span class="c-fn">find</span>(x) {
  <span class="c-key">if</span> (!(x <span class="c-key">in</span> parent)) <span class="c-key">return</span> x;
  <span class="c-key">if</span> (parent[x] === x) <span class="c-key">return</span> x;
  parent[x] = <span class="c-fn">find</span>(parent[x]);
  <span class="c-key">return</span> parent[x];
}

<span class="c-com">// Pass 1: terms that share a base concept name.</span>
platformTerms.forEach((t) =&gt; {
  <span class="c-key">const</span> base = t.name.replace(SUFFIX_RE, <span class="c-str">""</span>).trim();
  (byBase[base] ??= []).push(t.name);
});

<span class="c-com">// Pass 2: explicit "Equivalent: ..." aliases.</span>
allComparableTerms.forEach((t) =&gt; {
  <span class="c-key">if</span> (!t.alias) <span class="c-key">return</span>;
  <span class="c-key">for</span> (<span class="c-key">const</span> m <span class="c-key">of</span> t.alias.matchAll(EQUIV_RE)) {
    <span class="c-key">const</span> refName = m[<span class="c-str">1</span>].trim();
    <span class="c-key">if</span> (refName <span class="c-key">in</span> parent) <span class="c-fn">union</span>(t.name, refName);
  }
});

<span class="c-com">// Passes 3–4 (not shown): platform-prefixed mappings and explicit \`group\` values.</span>
<span class="c-com">// Rows are the connected components spanning 2+ platforms.</span>
<span class="c-key">export const</span> rows = Object.values(groups)
  .filter((g) =&gt; Object.keys(g).length &gt;= <span class="c-str">2</span>)
  .sort((a, b) =&gt; <span class="c-fn">conceptLabel</span>(a).localeCompare(<span class="c-fn">conceptLabel</span>(b)));</code></pre>
                    </figure>

                    <p class="small muted mt-2 measure-wide">
                        Both samples follow the same pattern: solve the problem
                        in the smallest surface that works, and derive state
                        instead of duplicating it. The comparison table is
                        generated from the alias graph at runtime, so adding a
                        term can improve several pages without a second table to
                        maintain.
                    </p>
                    <p class="small muted mt-2 mb-0">
                        <a href="#case-a">Back to Case A ↑</a>
                    </p>
                </section>`,

    `<section class="section" id="evidence">
                    <span class="section-num">07</span>
                    <h2>What the repositories show.</h2>
                    <p class="lede mt-2">
                        These numbers come from the repositories. A tilde (~)
                        marks an approximation. Where a figure is a range or a
                        subset, the table says so.
                    </p>

                    <div class="table-wrap" tabindex="0" role="region" aria-labelledby="evidence-caption">
                        <table>
                            <caption id="evidence-caption">
                                Measured output, March – October 2026
                            </caption>
                            <thead>
                                <tr>
                                    <th scope="col">Metric</th>
                                    <th scope="col">Value</th>
                                    <th scope="col">Source</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <th scope="row">
                                        Reference terms published
                                    </th>
                                    <td class="num">507</td>
                                    <td>data layer</td>
                                </tr>
                                <tr>
                                    <th scope="row">Curated cross-links</th>
                                    <td class="num">1,477</td>
                                    <td>hand-authored related fields</td>
                                </tr>
                                <tr>
                                    <th scope="row">Learning paths / steps</th>
                                    <td class="num">21 / 269</td>
                                    <td>data layer</td>
                                </tr>
                                <tr>
                                    <th scope="row">
                                        Guided walkthroughs / steps
                                    </th>
                                    <td class="num">37 / 194</td>
                                    <td>data layer</td>
                                </tr>
                                <tr>
                                    <th scope="row">Comparison rows</th>
                                    <td class="num">36</td>
                                    <td>derived from alias graph</td>
                                </tr>
                                <tr>
                                    <th scope="row">Feed entries ingested</th>
                                    <td class="num">1,761</td>
                                    <td>13 monitored sources, scheduled job</td>
                                </tr>
                                <tr>
                                    <th scope="row">Briefing editions</th>
                                    <td class="num">5</td>
                                    <td>43 topics drafted, 15 published</td>
                                </tr>
                                <tr>
                                    <th scope="row">Curriculum modules</th>
                                    <td class="num">13</td>
                                    <td>weeks 1–4 drafted</td>
                                </tr>
                                <tr>
                                    <th scope="row">Quiz questions</th>
                                    <td class="num">146</td>
                                    <td>13 quizzes, 1:1 paired</td>
                                </tr>
                                <tr>
                                    <th scope="row">
                                        Source-mapped curriculum rows
                                    </th>
                                    <td class="num">246</td>
                                    <td>weeks 1–6</td>
                                </tr>
                                <tr>
                                    <th scope="row">Agent specifications</th>
                                    <td class="num">7</td>
                                    <td>554 lines</td>
                                </tr>
                                <tr>
                                    <th scope="row">
                                        Skill / process documents
                                    </th>
                                    <td class="num">3</td>
                                    <td>~1,240 lines</td>
                                </tr>
                                <tr>
                                    <th scope="row">
                                        Hand-written application code
                                    </th>
                                    <td class="num">~11,000</td>
                                    <td>
                                        lines, excluding data modules and
                                        tooling
                                    </td>
                                </tr>
                                <tr>
                                    <th scope="row">Process documentation</th>
                                    <td class="num">~15,000</td>
                                    <td>
                                        lines, including ~170-entry decision log
                                    </td>
                                </tr>
                                <tr>
                                    <th scope="row">Commits</th>
                                    <td class="num">319 + 27 + 108</td>
                                    <td>reference + briefing + curriculum</td>
                                </tr>
                            </tbody>
                        </table>
                    </figure>

                    <p class="small muted mt-2 measure-wide">
                        These are output counts, not impact metrics. I did not
                        instrument usage, completion, or repeat-question volume.
                        See <a href="#limits">Limits</a> for what that means and
                        what I would measure next.
                    </p>

                    <h3 class="mt-5 subhead">2026 timeline</h3>
                    <ul class="timeline">
                        <li>
                            <span class="when">March 2026</span>
                            <span class="what">
                                Reference site starts as a single styled HTML
                                file. Split into modules the same day.
                            </span>
                        </li>
                        <li>
                            <span class="when">May 2026</span>
                            <span class="what">
                                Briefing platform prototyped in nine days.
                                Content-operations model drafted with two
                                collaborators.
                            </span>
                        </li>
                        <li>
                            <span class="when">June 2026</span>
                            <span class="what">
                                First full pipeline run with scored candidates
                                and verification flags. Learning paths and
                                walkthroughs shipped.
                            </span>
                        </li>
                        <li>
                            <span class="when">August – September 2026</span>
                            <span class="what">
                                Seven-week onboarding curriculum drafted: 13
                                modules, 13 quizzes (146 questions), and a
                                246-row source map covering weeks 1–6.
                            </span>
                        </li>
                        <li>
                            <span class="when">August – September 2026</span>
                            <span class="what">
                                Rebrand migration executed in seven
                                independently reviewable steps; scope measured
                                before execution, not estimated.
                            </span>
                        </li>
                        <li>
                            <span class="when">October 2026</span>
                            <span class="what">
                                Term base reaches 507. Accessibility and
                                accuracy passes; handover documentation
                                completed.
                            </span>
                        </li>
                    </ul>
                </section>`,

    `<section class="section" id="limits">
                    <span class="section-num">08</span>
                    <h2>Scope and limits.</h2>
                    <p class="lede mb-4">
                        These are the gaps I would fix first and the things a
                        reviewer should not assume.
                    </p>

                    <div class="notes">
                        <h3>Limitations</h3>
                        <ul>
                            <li>
                                <strong>Prototypes, not production systems.</strong>
                                The reference, briefing, and curriculum projects
                                are static and solo-built. There is no server,
                                no auth, no analytics pipeline, and no load
                                testing.
                            </li>
                            <li>
                                <strong>The curriculum is drafted, not
                                    delivered.</strong>
                                Weeks 5–6 and the capstone are mapped but not
                                written. There is no completion, retention, or
                                assessment-outcome data yet.
                            </li>
                            <li>
                                <strong>No automated tests.</strong> Quality was
                                enforced through schema rules, runtime guards,
                                and human review.
                            </li>
                            <li>
                                <strong>The reference loads all of its data up
                                    front.</strong>
                                <code>terms.js</code> is ~795 KB and
                                <code>whats-new.js</code> is ~842 KB. Both load
                                before first paint on their pages, with no
                                code-splitting or prerender. It is optimized for
                                authoring speed, not first-load performance.
                            </li>
                            <li>
                                <strong>I did not measure impact.</strong>
                                There is no usage analytics, completion data, or
                                before/after count of repeat questions. The
                                evidence is qualitative: the reference was
                                embedded in the enablement flow, requests came
                                through the glossary, and defects were reported
                                and fixed. If I rebuilt it, I would instrument
                                zero-result searches, term-detail views, path
                                completion, and repeat-question volume from day
                                one.
                            </li>
                            <li>
                                <strong>The AI pipeline was piloted, not
                                    automated.</strong>
                                Agents ran as prompted sessions. There was no
                                orchestration code or evaluation harness, and no
                                output reached publication without a human gate.
                            </li>
                            <li>
                                <strong>The briefing prototype still has rough
                                    edges.</strong>
                                The persona control reorders instead of
                                filtering (All and Tracker produce the same
                                order), 28 drafted topic objects were left
                                orphaned, and dark-mode print did not reset the
                                colors. Those are prototype costs, not hidden
                                defects.
                            </li>
                            <li>
                                <strong>Documentation drifted.</strong> A few
                                counts and claims in the docs fell behind the
                                code. That is a real maintenance cost of writing
                                ~15,000 lines of process documentation.
                            </li>
                            <li>
                                <strong>Some accessibility work is
                                    incomplete.</strong>
                                No reduced-motion support in one product,
                                incomplete focus management in two modals, and
                                contrast claims that were partly aspirational.
                            </li>
                            <li>
                                <strong>The evergreen guide was structured but
                                    never populated.</strong>
                                23 sections defined with verification semantics;
                                zero sections verified before the project ended.
                            </li>
                        </ul>
                    </div>
                </section>`,
  ],
};
