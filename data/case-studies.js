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
                            Eight projects, from a knowledge-system reference
                            to two full-stack applications, a grounded
                            assistant, and a source-grounded learning-library
                            pipeline. Each case covers the problem, what I
                            built, the decisions behind it, and the limits of
                            the evidence.
                        </p>
                        <div class="hero-note">
                            <p>
                                Every number on this page is one I can point at.
                                Where a figure comes from a prototype and not
                                from production use, the case says so. Anything
                                I could not verify stayed off the page, and the
                                Limits section collects what the work does not
                                prove.
                            </p>
                            <p>
                                Read one case or read them in order. Case A is
                                the deepest single example. Case F is the one
                                that ran against a live help center, where the
                                customer-facing coverage could not go dark.
                            </p>
                        </div>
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
                                    <a href="#current"><span>04</span> Current work</a>
                                </li>
                                <li>
                                    <a href="#earlier"><span>05</span> Earlier work</a>
                                </li>
                                <li>
                                    <a href="#training"><span>06</span> Training</a>
                                </li>
                                <li>
                                    <a href="#engineering"><span>07</span> Engineering</a>
                                </li>
                                <li>
                                    <a href="#evidence"><span>08</span> Evidence</a>
                                </li>
                                <li>
                                    <a href="#limits"><span>09</span> Limits</a>
                                </li>
                            </ol>
                        </div>

                        <div class="notice-box">
                            <p class="box-label">Scope</p>
                            <p>
                                Eight cases, current and earlier work, training,
                                and the evidence behind them.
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
                    <h2>Complex work, badly documented.</h2>

                    <div class="measure">
                        <p class="lede">
                            The knowledge that runs a business is usually
                            load-bearing and scattered across six
                            documentation sites, three internal docs, and one
                            person who happens to know. I have spent eleven
                            years making that knowledge legible, teachable,
                            and current.
                        </p>

                        <p>
                            The clearest example is cloud marketplaces. They
                            are where software companies list, price, and
                            sell through AWS, Microsoft, Google, Snowflake,
                            and Oracle, and the rules are contractual,
                            regional, and different on every platform. A
                            sales team has to answer
                            <em>“can this customer pay from their committed
                                cloud spend?”</em>
                            or
                            <em>“who authorizes a channel resale in
                                EMEA?”</em>
                            and the same concept is called a
                            <strong>CPPO</strong> on AWS, an
                            <strong>MPO</strong> on Azure, and an
                            <strong>MCPO</strong> on Google. Searching any
                            of those acronyms returns marketing pages, not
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
                        That is one instance of a pattern I keep meeting: a help center organized around the ticketing queue, a
                        curriculum that does not exist, an internal tool
                        nobody maintains. The fix is never more
                        documentation. It is <em>one place</em> where the
                        vocabulary, the mechanics, and the next action live
                        together and stay current.
                    </p>
                </section>`,

    `<section class="section" id="system">
                    <span class="section-num">02</span>
                    <h2>How the work fits together.</h2>
                    <p class="lede mb-4">
                        A glossary, a help center, a curriculum, two Laravel
                        applications, a 3D map of my hometown. Different
                        mediums, one method: find where the truth
                        lives, decide what a reader needs, make it usable, and
                        keep it current. What changes between projects is the
                        format, not the discipline.
                    </p>

                    <ol class="flow" aria-label="The method: find the truth, decide what matters, make it usable, keep it current">
                        <li class="flow-step">
                            <h3>Find the truth</h3>
                            <p>
                                Every project starts from the source that decides things: the platform contracts
                                behind a marketplace term, the tickets behind a
                                help center, the official blueprint behind a
                                course, the real street network behind a map.
                            </p>
                        </li>
                        <li class="flow-step">
                            <h3>Decide what matters</h3>
                            <p>
                                Knowing a thing and publishing it are different
                                calls. Candidates get scored, most of them are
                                cut, and the reason is written down.
                            </p>
                        </li>
                        <li class="flow-step">
                            <h3>Make it usable</h3>
                            <p>
                                The reader ends up with one place where the
                                vocabulary, the mechanics, and the next action
                                live together: a search, a path, a walkthrough,
                                a working form, or a map.
                            </p>
                        </li>
                        <li class="flow-step">
                            <h3>Keep it current</h3>
                            <p>
                                Sources are watched, claims carry citations,
                                and a review gate stands between a draft and a
                                reader, so nothing ships on its own.
                            </p>
                        </li>
                    </ol>

                    <h3 class="mt-5 subhead">Where it shows up</h3>
                    <p class="small muted">
                        Four capabilities, and the work that proves each one.
                    </p>

                    <ul class="capabilities">
                        <li class="capability">
                            <span class="mono">Knowledge management</span>
                            <h4>Make the truth findable</h4>
                            <p>
                                Taxonomy, reference architecture, migration, and
                                content governance, all pointed at the same
                                goal: a help center built for readers.
                            </p>
                            <p class="capability__proof">
                                <a href="#case-a">Reference platform</a> ·
                                <a href="#case-f">Help-center migration</a> ·
                                <a href="km-standards-alignment.html">KM standards mapping</a>
                            </p>
                        </li>
                        <li class="capability">
                            <span class="mono">Enablement &amp; learning</span>
                            <h4>Make it teachable</h4>
                            <p>
                                Curriculum design, assessment, and enablement
                                material: a seven-week onboarding path, an AWS
                                study course, and the practice builds I keep
                                running.
                            </p>
                            <p class="capability__proof">
                                <a href="#case-c">Onboarding curriculum</a> ·
                                <a href="#current">AWS course and Boot.dev builds</a>
                            </p>
                        </li>
                        <li class="capability">
                            <span class="mono">Web &amp; front-end</span>
                            <h4>Build the thing</h4>
                            <p>
                                Static, data-driven sites and full-stack
                                applications: no framework where none is
                                needed, Laravel where the domain asks for it,
                                and WebGPU when the work is a 3D town.
                            </p>
                            <p class="capability__proof">
                                <a href="#case-e">Full-stack applications</a> ·
                                <a href="#current">Gelo’s Toolkit, Gubat map</a>
                            </p>
                        </li>
                        <li class="capability">
                            <span class="mono">AI &amp; automation</span>
                            <h4>Keep it honest at volume</h4>
                            <p>
                                Agent specs, review gates, and source-grounded
                                retrieval: drafting that stays traceable, and an
                                assistant that answers only from what it retrieved.
                            </p>
                            <p class="capability__proof">
                                <a href="#case-d">AI content model</a> ·
                                <a href="#case-g">Grounded assistant</a>
                            </p>
                        </li>
                    </ul>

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
                                inspect, so progress never waits on one big reveal.
                            </li>
                            <li>
                                <strong>Record the trade-off.</strong> Every
                                choice gets its rationale and the
                                alternative I rejected.
                            </li>
                            <li>
                                <strong>Check the source.</strong> If a
                                claim cannot be traced, it does not ship until
                                someone can trace it.
                            </li>
                        </ol>
                    </div>
                </section>`,

    `<section class="section" id="work">
                    <span class="section-num">03</span>
                    <h2>Eight projects, from a reference to a full-stack app.</h2>
                    <p class="lede mb-4">
                        Four are the 2026 knowledge system: a reference, a
                        briefing, a curriculum, and an AI content model. Three
                        more show the rest of the range: a help center moved
                        between platforms, two Laravel applications built end to
                        end, and a grounded assistant that answers only from its
                        sources. The last turns the same machinery on learning: a
                        generator and two source-grounded libraries that turn a
                        snapshot into lessons, paths, quizzes, a glossary, and
                        cited chat.
                    </p>


                    <div class="table-wrap" tabindex="0" role="region" aria-labelledby="glance-caption">
                        <table class="glance">
                            <caption id="glance-caption">
                                The eight cases at a glance
                            </caption>
                            <thead>
                                <tr>
                                    <th scope="col">Case</th>
                                    <th scope="col">What it is</th>
                                    <th scope="col">Skills</th>
                                    <th scope="col">Span</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <th scope="row"><a href="#case-a">A · Reference platform</a></th>
                                    <td>
                                        A 507-term marketplace glossary with
                                        learning paths, guided walkthroughs, and
                                        a cross-platform comparison map.
                                    </td>
                                    <td>Knowledge architecture · Vanilla JS</td>
                                    <td>Mar – Oct 2026</td>
                                </tr>
                                <tr>
                                    <th scope="row"><a href="#case-b">B · Monthly briefing</a></th>
                                    <td>
                                        Five editions comparing AWS, Microsoft,
                                        Google, and Snowflake on the same
                                        themes, with a source under every claim.
                                    </td>
                                    <td>Editorial · Data rendering</td>
                                    <td>May 2026</td>
                                </tr>
                                <tr>
                                    <th scope="row"><a href="#case-c">C · Onboarding curriculum</a></th>
                                    <td>
                                        A seven-week path from marketplace
                                        concepts to co-sell judgment, assessed
                                        at every module.
                                    </td>
                                    <td>Instructional design · Assessment</td>
                                    <td>Aug – Sep 2026</td>
                                </tr>
                                <tr>
                                    <th scope="row"><a href="#case-d">D · AI content model</a></th>
                                    <td>
                                        Seven agent specs and a two-gate review
                                        model for research-heavy content,
                                        piloted with a human in the loop.
                                    </td>
                                    <td>AI operations · Review gates</td>
                                    <td>May – Jun 2026</td>
                                </tr>
                                <tr>
                                    <th scope="row"><a href="#case-e">E · Full-stack applications</a></th>
                                    <td>
                                        Two Laravel applications built end to
                                        end: a Japanese billing workspace and a
                                        dog-adoption platform.
                                    </td>
                                    <td>Laravel · PHP · Testing</td>
                                    <td>2026</td>
                                </tr>
                                <tr>
                                    <th scope="row"><a href="#case-f">F · Help-center migration</a></th>
                                    <td>
                                        A live support knowledge base moved from
                                        Salesforce Knowledge to Intercom, every
                                        article rewritten.
                                    </td>
                                    <td>Migration · Content governance</td>
                                    <td>2023 – 2025</td>
                                </tr>
                                <tr>
                                    <th scope="row"><a href="#case-g">G · Grounded assistant</a></th>
                                    <td>
                                        An assistant that answers questions
                                        about a public services portal from
                                        retrieved pages only, citing every
                                        claim.
                                    </td>
                                    <td>Retrieval · Python · Citations</td>
                                    <td>2026</td>
                                </tr>
                                <tr>
                                    <th scope="row"><a href="#case-h">H · Learning libraries</a></th>
                                    <td>
                                        A generator and three standalone
                                        libraries that turn a source snapshot
                                        into a lesson, a learning path, a
                                        quiz, a glossary, and cited chat.
                                    </td>
                                    <td>Instructional design · Pipelines · Python</td>
                                    <td>2026</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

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
                            <p class="case-meta">
                                <span>Sole designer, engineer, editor</span>
                                <span>Mar – Oct 2026</span>
                            </p>
                            <ul class="pills">
                                <li class="pill pill--accent">Vanilla JS</li>
                                <li class="pill">Static site</li>
                                <li class="pill">Accessibility</li>
                                <li class="pill">Content ops</li>
                            </ul>
                            <p class="case-shows">
                                <b>What it shows</b> Knowledge architecture at scale: 507 terms, a comparison layer derived from the alias graph, and a search that forgives typos.
                            </p>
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
                                    <b>Search, in motion.</b> A typo with no hyphen
                                    (<code>privte offer</code>) finds no exact match, so the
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
                                            cross-links.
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
                                            alias graph, so there is no second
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
                                    <h4>Decisions</h4>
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
                                        gaps where platforms have no equivalent.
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
                                        prerequisite hints. A curriculum with an
                                        order to it.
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
                            <p class="case-meta">
                                <span>Publishing, topic discovery, frontend</span>
                                <span>9 days to working prototype</span>
                            </p>
                            <ul class="pills">
                                <li class="pill pill--accent">Editorial design</li>
                                <li class="pill">Data-driven rendering</li>
                                <li class="pill">Export &amp; print</li>
                                <li class="pill">Persona model</li>
                            </ul>
                            <p class="case-shows">
                                <b>What it shows</b> Editorial systems: a repeatable edition format, a persona model, and a source under every claim.
                            </p>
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
                                            file.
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
                                    <h4>Decisions</h4>
                                    <p class="decision">
                                        <strong>Comparison over
                                            convenience.</strong>
                                        A section per hyperscaler would have
                                        been easier to write and worse to read.
                                        Organizing by theme forces the
                                        comparison and surfaces where the
                                        platforms diverge.
                                    </p>
                                    <p class="decision">
                                        <strong>Every claim gets a source,
                                            inline.</strong>
                                        The link sits under the claim it supports,
                                        so the reader never has to chase a
                                        bibliography at the bottom; their next
                                        move is usually “show me.”
                                    </p>
                                    <p class="decision">
                                        <strong>Reuse the glossary.</strong>
                                        Definitions live in one place. The
                                        briefing links into the reference, so
                                        there is no second, drifting copy.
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
                            <p class="case-meta">
                                <span>Curriculum design, drafting, assessment, source mapping</span>
                                <span>Aug – Sep 2026</span>
                            </p>
                            <ul class="pills">
                                <li class="pill pill--accent">Instructional design</li>
                                <li class="pill">Curriculum architecture</li>
                                <li class="pill">Assessment</li>
                                <li class="pill">Source mapping</li>
                            </ul>
                            <p class="case-shows">
                                <b>What it shows</b> Instructional design: a seven-week sequence, assessed at every module, with the gaps marked.
                            </p>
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
                                    <h4>Decisions</h4>
                                    <p class="decision">
                                        <strong>Source map before prose.</strong>
                                        The first artifact was a two-column
                                        source map. If a topic had no authoritative
                                        source, it was marked as a gap and left
                                        blank.
                                    </p>
                                    <p class="decision">
                                        <strong>Make the pairing rule
                                            structural.</strong>
                                        Every module folder has a matching quiz
                                        folder, and a module without a quiz
                                        fails review.
                                    </p>
                                    <p class="decision">
                                        <strong>Keep answers out of the quiz
                                            files.</strong>
                                        Week 1–2 keys live as SHA-256 hashes in
                                        a separate file, which states plainly that
                                        the hash only stops casual reading. It keeps
                                        plain-text answers out of the quiz source.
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
                                        The curriculum was drafted and reviewed
                                        but never delivered to a live cohort. Weeks 5–6 and the capstone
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
                            <p class="case-meta">
                                <span>Discovery and orchestration; integrated two collaborators’ skill docs</span>
                                <span>May – Jun 2026</span>
                            </p>
                            <ul class="pills">
                                <li class="pill pill--accent">AI operations</li>
                                <li class="pill">Process design</li>
                                <li class="pill">Prompt engineering</li>
                                <li class="pill">Editorial standards</li>
                            </ul>
                            <p class="case-shows">
                                <b>What it shows</b> AI operations: agent specs and review gates that keep a human between the model and the reader.
                            </p>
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
                                    72 entries fetched, five candidates kept, then every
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
                                topic costs one read; a bad draft would
                                have cost a rewrite.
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
                                    <h4>Decisions</h4>
                                    <p class="decision">
                                        <strong>Review the reasoning first.</strong>
                                        Rejecting a topic costs one read of its
                                        reasoning report instead of a draft
                                        rewrite, and the alternatives list
                                        becomes a swap mechanism. This was the
                                        most useful idea in the system.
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
                                        operating model. Nothing ran automatically:
                                        agents worked as prompted sessions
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

                    <!-- CASE E -->
                    <article class="case" id="case-e" aria-labelledby="case-fullstack">
                        <header class="case-head">
                            <span class="case-kicker">Case E · Full-stack web development</span>
                            <h3 id="case-fullstack">
                                Two Laravel applications, built end to end.
                            </h3>
                            <p class="case-summary">
                                A Japanese billing workspace and a dog-adoption platform.
                                Server-rendered Laravel with Blade, a relational schema, PHP enums
                                for every state, money handled as integers, and a test suite on
                                each.
                            </p>
                            <p class="case-meta">
                                <span>Sole developer (2026 rebuilds)</span>
                                <span>2026</span>
                            </p>
                            <ul class="pills">
                                <li class="pill pill--accent">Laravel 13</li>
                                <li class="pill">PHP 8.6</li>
                                <li class="pill">Blade</li>
                                <li class="pill">Tailwind 4</li>
                                <li class="pill">SQLite</li>
                            </ul>
                            <p class="case-shows">
                                <b>What it shows</b> Full-stack delivery: schema design, money held in integers, and a test suite on both applications.
                            </p>
                        </header>

                        <figure class="case-video" data-case-video>
                            <div class="case-video__frame">
                                <video class="case-video__media" poster="assets/video/case-e-poster.webp" width="1600" height="900" muted loop playsinline preload="none" aria-label="A ten-second loop of the billing dashboard, an invoice's live tax total, and a foster's approval page.">
                                    <source src="assets/video/case-e.webm" type="video/webm">
                                    <source src="assets/video/case-e.mp4" type="video/mp4">
                                </video>
                                <img class="case-video__still" src="assets/video/case-e-poster.webp" width="1600" height="900" alt="" loading="eager" decoding="async">
                            </div>
                            <figcaption>
                                <span class="case-video__text">
                                    <b>Money that rounds the same way twice.</b> Raising a
                                    line item from 4 to 9 recomputes the invoice's tax
                                    (¥143,000 → ¥280,500) before the record is saved. Then
                                    a foster's approval page. Ten-second loop, no sound.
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
                                        The rest of this site shows front ends. The harder half of
                                        the work lives behind a server: a schema, an auth
                                        model, a state machine, and money that has to round
                                        the same way twice. These two applications carry that half: one rebuilt
                                        from a real internal tool, one rebuilt from a team capstone.
                                    </p>
                                </section>

                                <section class="block">
                                    <h4>What I built</h4>
                                    <ul>
                                        <li>
                                            <strong>A billing workspace</strong> for a small web
                                            studio: invoices and estimates with line items, clients
                                            with lifetime totals, a dashboard for the month
                                            (billed, collected, outstanding, overdue), and an A4
                                            PDF for each document with an embedded Japanese serif
                                            face.
                                        </li>
                                        <li>
                                            <strong>A dog-adoption platform:</strong> searchable
                                            listings, one application per adopter per dog, a foster
                                            workspace that approves or declines, and a public
                                            rehoming record for every dog placed.
                                        </li>
                                        <li>
                                            <strong>State as types.</strong> Dog status
                                            (<code>available → under review → adopted →
                                            rehomed</code>) and application status are PHP enums, so an illegal transition is caught
                                            before it runs.
                                        </li>
                                        <li>
                                            <strong>65 tests</strong> across the two apps
                                            (PHPUnit), with Laravel Pint on both.
                                        </li>
                                    </ul>
                                </section>

                                <section class="block">
                                    <h4>Decisions</h4>
                                    <p class="decision">
                                        <strong>Server-rendered pages.</strong>
                                        Blade and Tailwind, with Alpine only where a form needed
                                        live arithmetic. Two apps with no shared client state did
                                        not need a JavaScript framework, and the simpler stack is
                                        easier to test and to hand over.
                                    </p>
                                    <p class="decision">
                                        <strong>Money is an integer.</strong> All amounts are yen, with
                                        tax computed server-side in one service class and mirrored
                                        in the form, so the live preview never disagrees with the
                                        saved record.
                                    </p>
                                    <p class="decision">
                                        <strong>Approving one applicant closes the rest.</strong>
                                        The cascade runs in a transaction: one approval marks the dog
                                        adopted and closes every other pending application for it, so
                                        two fosters can never promise the same dog twice.
                                    </p>
                                    <p class="decision">
                                        <strong>Soft deletes keep the ledger.</strong> Deleting a
                                        document never destroys it, and a deleted invoice keeps its
                                        number reserved so the next one cannot reuse it.
                                    </p>
                                </section>

                                <section class="block">
                                    <h4>Scope and limits</h4>
                                    <p>
                                        Both are portfolio rebuilds, and neither has been deployed.
                                        SQLite is the default database; nothing here is load-tested
                                        or behind a CDN. The billing workspace is anonymized: the
                                        original was an internal tool for a Japanese web studio, and
                                        the screenshots use invented companies.
                                    </p>
                                    <p class="small muted mb-0">
                                        <a href="#limits">See the full limits list ↓</a>
                                    </p>
                                </section>
                            </div>

                            <aside class="sidebar" aria-label="Project facts: Full-stack applications">
                                <h4>At a glance</h4>
                                <dl>
                                    <dt>Stack</dt>
                                    <dd>Laravel 13, PHP 8.6, Blade, Tailwind 4, Alpine, SQLite</dd>
                                    <dt>PDF</dt>
                                    <dd>dompdf with a registered Japanese face</dd>
                                    <dt>Tests</dt>
                                    <dd>65 (PHPUnit), Pint</dd>
                                    <dt>Deployed</dt>
                                    <dd>No — local, seeded demo data</dd>
                                </dl>
                            </aside>
                        </div>

                        <div class="stack">
                            <div class="grid-2">
                                <figure>
                        <div class="shot">
                            <a class="shot__link" data-lightbox data-lightbox-group="case-e" href="assets/projects/billing-dashboard-1200.jpg">
                                <picture>
                                    <source srcset="
                                            assets/projects/billing-dashboard-600.webp 600w,
                                            assets/projects/billing-dashboard-1200.webp 1200w
                                        " sizes="(min-width: 900px) 45vw, 100vw" type="image/webp">
                                    <img src="assets/projects/billing-dashboard-1200.jpg" srcset="
                                            assets/projects/billing-dashboard-600.jpg 600w,
                                            assets/projects/billing-dashboard-1200.jpg 1200w
                                        " sizes="(min-width: 900px) 45vw, 100vw" width="1200" height="1036" loading="lazy" decoding="async" alt="Billing dashboard with billed, collected, outstanding and overdue totals for the month, a twelve-month billing chart, an overdue queue, and an open estimate pipeline.">
                                </picture>
                            </a>
                        </div>
                        <figcaption>
                            <b>The billing workspace.</b> Billed, collected, outstanding, and overdue for the month, a twelve-month chart, and an overdue queue.
                        </figcaption>
                    </figure>
                                <figure>
                        <div class="shot">
                            <a class="shot__link" data-lightbox data-lightbox-group="case-e" href="assets/projects/billing-invoices-1200.jpg">
                                <picture>
                                    <source srcset="
                                            assets/projects/billing-invoices-600.webp 600w,
                                            assets/projects/billing-invoices-1200.webp 1200w
                                        " sizes="(min-width: 900px) 45vw, 100vw" type="image/webp">
                                    <img src="assets/projects/billing-invoices-1200.jpg" srcset="
                                            assets/projects/billing-invoices-600.jpg 600w,
                                            assets/projects/billing-invoices-1200.jpg 1200w
                                        " sizes="(min-width: 900px) 45vw, 100vw" width="1200" height="1066" loading="lazy" decoding="async" alt="Invoice ledger with status and issue-month filters and a row per invoice showing client, number, amount, and status.">
                                </picture>
                            </a>
                        </div>
                        <figcaption>
                            <b>Invoices.</b> Filter by status or issue month; mark paid; download the A4 PDF.
                        </figcaption>
                    </figure>
                            </div>
                            <div class="grid-2">
                                <figure>
                        <div class="shot">
                            <a class="shot__link" data-lightbox data-lightbox-group="case-e" href="assets/projects/adoption-search-1200.jpg">
                                <picture>
                                    <source srcset="
                                            assets/projects/adoption-search-600.webp 600w,
                                            assets/projects/adoption-search-1200.webp 1200w
                                        " sizes="(min-width: 900px) 45vw, 100vw" type="image/webp">
                                    <img src="assets/projects/adoption-search-1200.jpg" srcset="
                                            assets/projects/adoption-search-600.jpg 600w,
                                            assets/projects/adoption-search-1200.jpg 1200w
                                        " sizes="(min-width: 900px) 45vw, 100vw" width="1200" height="843" loading="lazy" decoding="async" alt="Adoption search page with filters for sex, size, and color and a grid of dog cards.">
                                </picture>
                            </a>
                        </div>
                        <figcaption>
                            <b>Adoption search.</b> Filter by sex, size, color, or a text term; adopted and closed dogs drop out automatically.
                        </figcaption>
                    </figure>
                                <figure>
                        <div class="shot">
                            <a class="shot__link" data-lightbox data-lightbox-group="case-e" href="assets/projects/adoption-detail-1200.jpg">
                                <picture>
                                    <source srcset="
                                            assets/projects/adoption-detail-600.webp 600w,
                                            assets/projects/adoption-detail-1200.webp 1200w
                                        " sizes="(min-width: 900px) 45vw, 100vw" type="image/webp">
                                    <img src="assets/projects/adoption-detail-1200.jpg" srcset="
                                            assets/projects/adoption-detail-600.jpg 600w,
                                            assets/projects/adoption-detail-1200.jpg 1200w
                                        " sizes="(min-width: 900px) 45vw, 100vw" width="1200" height="843" loading="lazy" decoding="async" alt="A public dog profile showing breed, size, color, age, location, fee, the foster's profile, and other dogs from the same foster.">
                                </picture>
                            </a>
                        </div>
                        <figcaption>
                            <b>A dog's profile.</b> The foster's details, the fee, and other dogs from the same foster.
                        </figcaption>
                    </figure>
                            </div>
                        </div>
                    </article>

                    <!-- CASE F -->
                    <article class="case" id="case-f" aria-labelledby="case-helpcenter">
                        <header class="case-head">
                            <span class="case-kicker">Case F · Knowledge management</span>
                            <h3 id="case-helpcenter">
                                Moving a help center without the customers noticing.
                            </h3>
                            <p class="case-summary">
                                A live support knowledge base moved from Salesforce Knowledge to
                                Intercom, every article rewritten in the move, and
                                moved in reviewable steps so coverage never dropped.
                            </p>
                            <p class="case-meta">
                                <span>Knowledge management specialist; Salesforce Knowledge admin</span>
                                <span>Sep 2023 – Dec 2025</span>
                            </p>
                            <ul class="pills">
                                <li class="pill pill--accent">Intercom</li>
                                <li class="pill">Salesforce Knowledge</li>
                                <li class="pill">Content migration</li>
                                <li class="pill">Governance</li>
                            </ul>
                            <p class="case-shows">
                                <b>What it shows</b> Migration and governance: a live knowledge base moved platform to platform with no gap in customer-facing coverage.
                            </p>
                        </header>

                        <div class="case-grid">
                            <div class="blocks">
                                <section class="block">
                                    <h4>Problem</h4>
                                    <p>
                                        The help center had grown inside Salesforce Knowledge, which
                                        was built around support cases. Articles were hard to
                                        scan, search was weak, and the authoring model did not fit a
                                        small team. The platform had to change, but the help
                                        center is the surface customers hit the moment something
                                        breaks, so a migration that went wrong would be the most
                                        visible failure the team could ship.
                                    </p>
                                </section>

                                <section class="block">
                                    <h4>What I did</h4>
                                    <ul>
                                        <li>
                                            <strong>Ran the platform before proposing to leave
                                            it.</strong> I administered the Salesforce Knowledge base
                                            first (permissions, article types, and the authoring
                                            workflow), so the case for moving came from someone
                                            who had run the current system.
                                        </li>
                                        <li>
                                            <strong>Rewrote every article.</strong> Each one was
                                            reworked to a consistent skeleton (why it matters,
                                            the mechanics, the steps, a check), so nothing was
                                            pasted across with the old structure intact.
                                        </li>
                                        <li>
                                            <strong>Moved in reviewable steps.</strong> The work went
                                            in ordered passes that could each be reviewed and rolled
                                            back on their own, so the migration never depended on one
                                            big cut-over.
                                        </li>
                                        <li>
                                            <strong>Held the line on coverage.</strong> The goal was
                                            that a customer never noticed the platform changed:
                                            same answers, better structure, no gap in between.
                                        </li>
                                    </ul>
                                </section>

                                <section class="block">
                                    <h4>Decisions</h4>
                                    <p class="decision">
                                        <strong>Measure before you move.</strong> The migration was
                                        scoped by reading the whole corpus first, so the plan
                                        matched what was there.
                                    </p>
                                    <p class="decision">
                                        <strong>The rewrite is the point.</strong> A like-for-like
                                        platform swap would have carried the old problems across.
                                        Treating the move as a rewrite is what made the help center
                                        easier to read afterward.
                                    </p>
                                    <p class="decision">
                                        <strong>Small, reversible steps.</strong> Content migrations
                                        fail in the middle. Splitting the work into independently
                                        reviewable passes is what kept a partial migration from
                                        becoming a visible one.
                                    </p>
                                </section>

                                <section class="block">
                                    <h4>Scope and limits</h4>
                                    <p>
                                        This was staff work inside a company, so the detail here is
                                        the public part: the platform move, the rewrite, and the
                                        no-gap requirement. The employer is anonymized on this site.
                                        The screenshot is the public help center as it stands.
                                    </p>
                                    <p class="small muted mb-0">
                                        <a href="#limits">See the full limits list ↓</a>
                                    </p>
                                </section>
                            </div>

                            <aside class="sidebar" aria-label="Project facts: Help-center migration">
                                <h4>At a glance</h4>
                                <dl>
                                    <dt>From</dt>
                                    <dd>Salesforce Knowledge</dd>
                                    <dt>To</dt>
                                    <dd>Intercom Help Center</dd>
                                    <dt>Content</dt>
                                    <dd>Markdown, custom CSS/HTML</dd>
                                    <dt>Constraint</dt>
                                    <dd>Zero loss of customer-facing coverage</dd>
                                </dl>
                            </aside>
                        </div>

                        <div class="stack">
                            <figure>
                        <div class="shot">
                            <a class="shot__link" data-lightbox data-lightbox-group="case-f" href="assets/projects/help-center-1200.jpg">
                                <picture>
                                    <source srcset="
                                            assets/projects/help-center-600.webp 600w,
                                            assets/projects/help-center-1200.webp 1200w
                                        " sizes="(min-width: 900px) 45vw, 100vw" type="image/webp">
                                    <img src="assets/projects/help-center-1200.jpg" srcset="
                                            assets/projects/help-center-600.jpg 600w,
                                            assets/projects/help-center-1200.jpg 1200w
                                        " sizes="(min-width: 900px) 45vw, 100vw" width="1200" height="833" loading="lazy" decoding="async" alt="The public help center home page: a search field over a headline asking how the team can help, a getting-started row, and category cards for products and guides.">
                                </picture>
                            </a>
                        </div>
                        <figcaption>
                            <b>The help center.</b> A search-first home page with getting-started paths and category cards, rebuilt on Intercom.
                        </figcaption>
                    </figure>
                        </div>
                    </article>

                    <!-- CASE G -->
                    <article class="case" id="case-g" aria-labelledby="case-bayan">
                        <header class="case-head">
                            <span class="case-kicker">Case G · AI operations</span>
                            <h3 id="case-bayan">
                                A grounded assistant that cites, or says it does not know.
                            </h3>
                            <p class="case-summary">
                                Bayan answers questions about a public government services portal
                                using only pages retrieved from a snapshot of the site, with a
                                citation on every claim. Retrieval is hand-written BM25; the model
                                never sees anything it was not given.
                            </p>
                            <p class="case-meta">
                                <span>Sole developer</span>
                                <span>2026</span>
                            </p>
                            <ul class="pills">
                                <li class="pill pill--accent">Python</li>
                                <li class="pill">BM25 retrieval</li>
                                <li class="pill">Grounded generation</li>
                                <li class="pill">Citations</li>
                            </ul>
                            <p class="case-shows">
                                <b>What it shows</b> Retrieval engineering: hand-written BM25 search over a committed snapshot, with a citation on every answer.
                            </p>
                        </header>

                        <figure class="case-video" data-case-video>
                            <div class="case-video__frame">
                                <video class="case-video__media" poster="assets/video/case-g-poster.webp" width="1600" height="900" muted loop playsinline preload="none" aria-label="A ten-second loop of Bayan taking a passport question and answering it with numbered citations.">
                                    <source src="assets/video/case-g.webm" type="video/webm">
                                    <source src="assets/video/case-g.mp4" type="video/mp4">
                                </video>
                                <img class="case-video__still" src="assets/video/case-g-poster.webp" width="1600" height="900" alt="" loading="eager" decoding="async">
                            </div>
                            <figcaption>
                                <span class="case-video__text">
                                    <b>Grounded, and cited.</b> A passport question is
                                    answered from a 1,134-document snapshot, every step
                                    carrying a numbered chip that links back to its source
                                    page. Ten-second loop, no sound.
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
                                        The site it answers from is a client-rendered app with no
                                        usable search. Pointing a model at public information is
                                        risky in a specific way: it fills the gaps with plausible
                                        fiction, which is the wrong failure for a government service,
                                        where a wrong permit or a wrong office sends someone to the
                                        wrong place.
                                    </p>
                                </section>

                                <section class="block">
                                    <h4>What I built</h4>
                                    <ul>
                                        <li>
                                            <strong>Answers built from retrieved pages.</strong>
                                            Every reply is written from retrieved passages and carries
                                            bracketed citations that link back to the source page.
                                        </li>
                                        <li>
                                            <strong>A hand-written BM25 retriever.</strong> About
                                            1,100 documents across two corpora (the site's
                                            directory index and its rendered how-to guides),
                                            ranked with BM25 and no retrieval dependency.
                                        </li>
                                        <li>
                                            <strong>Says when it does not know.</strong> If the
                                            snapshot holds no answer, it says so and points at the
                                            nearest related service.
                                        </li>
                                        <li>
                                            <strong>Three backends, one path.</strong> OpenRouter
                                            (free models, the default), a local Ollama model, or
                                            Gemini's free tier, all through the OpenAI-compatible API.
                                        </li>
                                        <li>
                                            <strong>Offline retrieval.</strong>
                                            <code>--offline</code> prints the ranked passages without
                                            calling a model, so the retriever can be inspected on its
                                            own.
                                        </li>
                                    </ul>
                                </section>

                                <section class="block">
                                    <h4>Decisions</h4>
                                    <p class="decision">
                                        <strong>Retrieval is deterministic and model-free.</strong>
                                        The corpus is a committed snapshot, so the assistant runs with
                                        no network access and gives the same answer twice. The model
                                        only ever sees the passages that were retrieved, which
                                        is what keeps the answers tied to the source.
                                    </p>
                                    <p class="decision">
                                        <strong>A committed snapshot.</strong>
                                        Rendering the guides with a headless browser once and
                                        committing the result makes the answers reproducible and the
                                        tests hermetic.
                                    </p>
                                    <p class="decision">
                                        <strong>Citations are part of the answer.</strong>
                                        Numbered chips that jump to the source list are what make a
                                        grounded answer checkable at a glance.
                                    </p>
                                </section>

                                <section class="block">
                                    <h4>Scope and limits</h4>
                                    <p>
                                        Built out from a Boot.dev function-calling exercise into a
                                        standalone tool: guided coursework at the start,
                                        self-directed from there. The corpus is a point-in-time
                                        snapshot, and the interface is a single-purpose demo.
                                        Neither runs in production.
                                    </p>
                                    <p class="small muted mb-0">
                                        <a href="#limits">See the full limits list ↓</a>
                                    </p>
                                </section>
                            </div>

                            <aside class="sidebar" aria-label="Project facts: Grounded assistant">
                                <h4>At a glance</h4>
                                <dl>
                                    <dt>Stack</dt>
                                    <dd>Python 3.11+, standard-library HTTP, openai SDK</dd>
                                    <dt>Retrieval</dt>
                                    <dd>Hand-written BM25, ~1,100 docs</dd>
                                    <dt>Backends</dt>
                                    <dd>OpenRouter, Ollama, Gemini</dd>
                                    <dt>Tests</dt>
                                    <dd>8 (pytest)</dd>
                                </dl>
                            </aside>
                        </div>

                        <div class="stack">
                            <div class="grid-2">
                                <figure>
                        <div class="shot">
                            <a class="shot__link" data-lightbox data-lightbox-group="case-g" href="assets/projects/bayan-ui-1200.jpg">
                                <picture>
                                    <source srcset="
                                            assets/projects/bayan-ui-600.webp 600w,
                                            assets/projects/bayan-ui-1200.webp 1200w
                                        " sizes="(min-width: 900px) 45vw, 100vw" type="image/webp">
                                    <img src="assets/projects/bayan-ui-1200.jpg" srcset="
                                            assets/projects/bayan-ui-600.jpg 600w,
                                            assets/projects/bayan-ui-1200.jpg 1200w
                                        " sizes="(min-width: 900px) 45vw, 100vw" width="1200" height="1348" loading="lazy" decoding="async" alt="The Bayan web interface answering a question, with the answer text and a numbered list of source pages below it.">
                                </picture>
                            </a>
                        </div>
                        <figcaption>
                            <b>The web interface.</b> A question answered from retrieved pages, with numbered citations that link to the source.
                        </figcaption>
                    </figure>
                                <figure>
                        <div class="shot">
                            <a class="shot__link" data-lightbox data-lightbox-group="case-g" href="assets/projects/bayan-cli-1200.jpg">
                                <picture>
                                    <source srcset="
                                            assets/projects/bayan-cli-600.webp 600w,
                                            assets/projects/bayan-cli-1200.webp 1200w
                                        " sizes="(min-width: 900px) 45vw, 100vw" type="image/webp">
                                    <img src="assets/projects/bayan-cli-1200.jpg" srcset="
                                            assets/projects/bayan-cli-600.jpg 600w,
                                            assets/projects/bayan-cli-1200.jpg 1200w
                                        " sizes="(min-width: 900px) 45vw, 100vw" width="1200" height="1984" loading="lazy" decoding="async" alt="The same assistant on the command line: the question, the ranked passages with their retrieval scores, then the answer.">
                                </picture>
                            </a>
                        </div>
                        <figcaption>
                            <b>The same engine on the command line.</b> The ranked passages and their scores, then the grounded answer.
                        </figcaption>
                    </figure>
                            </div>
                        </div>

                    <!-- CASE H -->
                    <article class="case" id="case-h" aria-labelledby="case-libraries">
                        <header class="case-head">
                            <span class="case-kicker">Case H · Learning libraries</span>
                            <h3 id="case-libraries">
                                A pipeline that turns a source snapshot into a
                                lesson, a path, and a quiz.
                            </h3>
                            <p class="case-summary">
                                A generator and three standalone libraries. Each
                                takes a source snapshot — public-service guides
                                for BetterGov, developer posts for daily.dev,
                                Linux and open source news from It's FOSS and
                                DistroWatch — and produces a Markdown lesson, a
                                custom learning path, a five-question quiz, a
                                local glossary, a static site, and a chat
                                assistant that answers from the library's own
                                pages. Nothing publishes until two review gates
                                pass.
                            </p>
                            <p class="case-meta">
                                <span>Sole developer</span>
                                <span>2026</span>
                            </p>
                            <ul class="pills">
                                <li class="pill pill--accent">Python</li>
                                <li class="pill">Instructional design</li>
                                <li class="pill">Retrieval</li>
                                <li class="pill">Static site</li>
                            </ul>
                            <p class="case-shows">
                                <b>What it shows</b> Pipeline and product design: knowledge management for the vault and citations, instructional design for objectives and practice, and review gates between a draft and a published library.
                            </p>
                            <p class="case-note">
                                <b>Fan project.</b> All three libraries are independent builds from public source material, not affiliated with, endorsed by, or operated by BetterGov.ph, daily.dev, It's FOSS, or DistroWatch. Details can change; the official source is always the guide.
                            </p>
                        </header>

                        <figure class="case-video" data-case-video>
                            <div class="case-video__frame">
                                <video class="case-video__media" poster="assets/video/case-h-poster.webp" width="1600" height="900" muted loop playsinline preload="none" aria-label="A twelve-second loop of the library shelf, the Linux and FOSS library page, a generated passport learning path, and a chat answer with numbered sources.">
                                    <source src="assets/video/case-h.webm" type="video/webm">
                                    <source src="assets/video/case-h.mp4" type="video/mp4">
                                </video>
                                <img class="case-video__still" src="assets/video/case-h-poster.webp" width="1600" height="900" alt="" loading="eager" decoding="async">
                            </div>
                            <figcaption>
                                <span class="case-video__text">
                                    <b>Three libraries, one pipeline.</b> The shelf
                                    lists all three libraries and their
                                    thirty-two published topics. The Linux and
                                    FOSS hub groups entries by distribution; the
                                    passport path is built from the source's own
                                    steps; the chat answers from retrieved
                                    passages and lists six numbered sources.
                                    Twelve-second loop, no sound.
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
                                        Source-grounded learning usually breaks in
                                        one of two places. Drafts drift into
                                        generic summaries that no longer match the
                                        source, or they quietly reuse a canned
                                        course with the source's own steps
                                        stripped out. Public-service guides,
                                        developer posts, and news feeds also
                                        change; a library built by hand goes
                                        stale. The other risk is publishing
                                        generated material unchecked. A wrong step
                                        in a passport guide or a permit checklist
                                        sends someone to the wrong office, and a
                                        lesson still needs objectives, practice,
                                        and feedback before it teaches anything.
                                    </p>
                                </section>

                                <section class="block">
                                    <h4>What I built</h4>
                                    <ul>
                                        <li>
                                            <strong>Three standalone libraries.</strong>
                                            BetterGov holds 10 published guides, 68
                                            site pages, and 36 glossary concepts,
                                            built from a public-service snapshot of
                                            guides and directory records. daily.dev
                                            holds 10 published posts across web
                                            development and AI agents, 63 site
                                            pages, and 31 glossary concepts. Linux
                                            and FOSS holds 12 published entries, 48
                                            site pages, and 10 glossary concepts,
                                            built from It's FOSS and DistroWatch
                                            feeds and tagged by focus distribution:
                                            Fedora, Ubuntu, Linux Mint, Pop OS, and
                                            Debian. Each library folder carries its
                                            own pipeline, snapshot, site builder,
                                            chat bot, and tests.
                                        </li>
                                        <li>
                                            <strong>Three products per topic.</strong>
                                            A Markdown lesson with objectives, key
                                            concepts, a practice task, and sources;
                                            a custom learning path built from the
                                            source's own steps; and a five-question
                                            quiz — four single-choice, one ordering
                                            — with explanatory feedback and an
                                            objective behind each item.
                                        </li>
                                        <li>
                                            <strong>Two human gates.</strong>
                                            Discovery writes a Gate 1 report.
                                            Approval generates drafts and a Gate 2
                                            report whose checklist covers source
                                            metadata, objectives, practice, path
                                            structure, local glossary links, quiz
                                            mix, feedback, and parsing. Rejection
                                            stops the run and leaves the library
                                            unchanged.
                                        </li>
                                        <li>
                                            <strong>A local glossary and sourced chat.</strong>
                                            Publishing rebuilds glossary pages for
                                            published concepts only and updates the
                                            bot index. Chat uses hand-written BM25
                                            over the vault and published content,
                                            streams answers with a source list, and
                                            works with local Ollama or OpenRouter.
                                            Quiz pages stay out of the bot index.
                                        </li>
                                        <li>
                                            <strong>A generator for new libraries.</strong>
                                            <code>main/generate.py --spec</code>
                                            stamps a standalone boilerplate into
                                            <code>libraries/&lt;name&gt;-library/</code>,
                                            writes the workspace config, adds a
                                            refresh script and workflow, and runs
                                            ingest. A sync check catches drift
                                            between the shared boilerplate files and
                                            the libraries.
                                        </li>
                                        <li>
                                            <strong>Tests for the whole flow.</strong>
                                            11 tests per library and 4 for the
                                            generator cover the two-gate flow,
                                            rejection paths, site build, glossary
                                            rebuild, chat config, and generating a
                                            new library from a sample spec.
                                        </li>
                                    </ul>
                                </section>

                                <section class="block">
                                    <h4>Decisions</h4>
                                    <p class="decision">
                                        <strong>Copy lives in config, not in code.</strong>
                                        One shared template and one site script;
                                        <code>workspace.json</code> supplies the
                                        library labels — guides, posts, or
                                        entries; <em>How-to guide</em>,
                                        <em>Explainer</em>, or <em>Briefing</em>;
                                        <em>Key services and agencies</em> or
                                        <em>Key concepts</em> — so three different
                                        libraries run the same code without a fork.
                                    </p>
                                    <p class="decision">
                                        <strong>Paths come from the source's own steps.</strong>
                                        A learning path is generated per topic from
                                        the source's sections: numbered steps, a
                                        pause-and-check prompt after each step,
                                        preparation from the source, and an
                                        application task. No LMS import, and no
                                        reused course.
                                    </p>
                                    <p class="decision">
                                        <strong>Ground the answer, then cite it.</strong>
                                        Retrieval is hand-written BM25 over committed
                                        JSONL snapshots. The chat model only sees
                                        retrieved passages, and the reply lists its
                                        sources. Quiz pages are excluded so practice
                                        questions cannot leak into answers.
                                    </p>
                                    <p class="decision">
                                        <strong>New entries arrive through the same gates.</strong>
                                        Each library has its own refresh script and
                                        a daily workflow that pulls its source and
                                        commits the snapshot. Refresh never
                                        publishes; a new entry still needs a topic
                                        choice, Gate 1, and Gate 2 before it
                                        reaches <code>content/</code>.
                                    </p>
                                    <p class="decision">
                                        <strong>Two gates are cheaper than one retraction.</strong>
                                        Gate 1 checks the topic and writing plan;
                                        Gate 2 checks the finished drafts against
                                        instructional criteria. Nothing reaches
                                        <code>content/</code> or <code>site/</code>
                                        until a person approves, and every run
                                        leaves its reports behind.
                                    </p>
                                </section>

                                <section class="block">
                                    <h4>Scope and limits</h4>
                                    <p>
                                        Three proof-of-concept libraries, not a
                                        production service. Drafts are deterministic
                                        and extractive; a person chooses and
                                        approves each topic at both gates. The
                                        generator consumes a normalized
                                        <code>source.json</code>, while raw-source
                                        parsing stays in each library's ingest
                                        adapter. Snapshots are point-in-time, so
                                        live details still belong to the official
                                        source. There is no auth, database, admin
                                        UI, or multi-tenant hosting, and
                                        impact was not measured; the evidence is
                                        the published sites, the run reports, and
                                        the tests.
                                    </p>
                                    <p class="small muted mb-0">
                                        <a href="#limits">See the full limits list ↓</a>
                                    </p>
                                </section>
                            </div>

                            <aside class="sidebar" aria-label="Project facts: Learning libraries">
                                <h4>At a glance</h4>
                                <dl>
                                    <dt>Stack</dt>
                                    <dd>Python standard library, static HTML/CSS/JS</dd>
                                    <dt>Libraries</dt>
                                    <dd>BetterGov (10 guides) · daily.dev (10 posts) · Linux and FOSS (12 entries)</dd>
                                    <dt>Published</dt>
                                    <dd>32 topics · 179 site pages</dd>
                                    <dt>Products</dt>
                                    <dd>Lesson, learning path, 5-question quiz, glossary</dd>
                                    <dt>Tests</dt>
                                    <dd>11 per library, 4 generator</dd>
                                </dl>
                            </aside>
                        </div>

                        <div class="stack">
                            <div class="grid-2">
                                <figure>
                        <div class="shot">
                            <a class="shot__link" data-lightbox data-lightbox-group="case-h" href="assets/projects/km-pipeline-path-1200.jpg">
                                <picture>
                                    <source srcset="
                                            assets/projects/km-pipeline-path-600.webp 600w,
                                            assets/projects/km-pipeline-path-1200.webp 1200w
                                        " sizes="(min-width: 900px) 45vw, 100vw" type="image/webp">
                                    <img src="assets/projects/km-pipeline-path-1200.jpg" srcset="
                                            assets/projects/km-pipeline-path-600.jpg 600w,
                                            assets/projects/km-pipeline-path-1200.jpg 1200w
                                        " sizes="(min-width: 900px) 45vw, 100vw" width="1200" height="675" loading="lazy" decoding="async" alt="A generated learning path for a Philippine passport, showing audience, persona, estimated time, grounded services and agencies, and the learning objectives above the first numbered step.">
                                </picture>
                            </a>
                        </div>
                        <figcaption>
                            <b>A path for a Philippine passport.</b> Audience, estimated time, the services and agencies the source names, and objectives before the first step.
                        </figcaption>
                    </figure>
                                <figure>
                        <div class="shot">
                            <a class="shot__link" data-lightbox data-lightbox-group="case-h" href="assets/projects/km-pipeline-chat-1200.jpg">
                                <picture>
                                    <source srcset="
                                            assets/projects/km-pipeline-chat-600.webp 600w,
                                            assets/projects/km-pipeline-chat-1200.webp 1200w
                                        " sizes="(min-width: 900px) 45vw, 100vw" type="image/webp">
                                    <img src="assets/projects/km-pipeline-chat-1200.jpg" srcset="
                                            assets/projects/km-pipeline-chat-600.jpg 600w,
                                            assets/projects/km-pipeline-chat-1200.jpg 1200w
                                        " sizes="(min-width: 900px) 45vw, 100vw" width="1200" height="675" loading="lazy" decoding="async" alt="The library chat panel open over the passport learning path, showing an answer about passport requirements with six numbered sources listed below it.">
                                </picture>
                            </a>
                        </div>
                        <figcaption>
                            <b>Ask the library.</b> The answer is built from retrieved passages; six numbered sources sit under it, linked to their source pages.
                        </figcaption>
                    </figure>
                            </div>
                        </div>
                    </article>
                </section>`,

    `<section class="section" id="current">
                    <span class="section-num">04</span>
                    <h2>Current work.</h2>
                    <p class="lede mb-4">
                        What I am on right now, outside the day job: two browser
                        projects I designed and shipped, and the coursework I
                        keep running alongside them.
                    </p>

                    <div class="divider-top">
                        <h3 class="subhead">Side projects</h3>
                        <p class="small muted">
                            Two browser projects, both plain HTML and ES modules
                            with no build step: a toolkit of small utilities and
                            a 3D map of my hometown. Links open the live pages.
                        </p>
                        <div class="projects">
                            <article class="project project--wide">
                                <figure class="project__shot">
                                    <a class="shot__link" data-lightbox data-lightbox-group="current" href="assets/projects/gelo-toolkit-1200.jpg">
                                        <picture>
                                            <source srcset="assets/projects/gelo-toolkit-600.webp 600w, assets/projects/gelo-toolkit-1200.webp 1200w" sizes="(min-width: 760px) 56vw, 92vw" type="image/webp">
                                            <img src="assets/projects/gelo-toolkit-1200.jpg" srcset="assets/projects/gelo-toolkit-600.jpg 600w, assets/projects/gelo-toolkit-1200.jpg 1200w" sizes="(min-width: 760px) 56vw, 92vw" width="1200" height="833" loading="lazy" decoding="async" alt="Gelo’s Toolkit home page: a sidebar listing five role groups beside a grid of tool cards, starting with Knowledge Management.">
                                        </picture>
                                    </a>
                                </figure>
                                <div class="project__body">
                                    <span class="case-kicker">2026 · Side project</span>
                                    <h4>Gelo’s Toolkit</h4>
                                    <p>
                                        Twenty-four small browser tools grouped
                                        by role: knowledge management,
                                        enablement and training, web
                                        development, technical writing, and an
                                        everyday bucket. Color checks, Markdown
                                        tables, diffs, JSON and CSV, image
                                        resizing, currency and salary
                                        conversion, all in one static page. No
                                        framework, no accounts, no build step;
                                        67 tests cover the pure logic.
                                    </p>
                                    <ul class="pills">
                                        <li class="pill">Vanilla JS</li>
                                        <li class="pill">ES modules</li>
                                        <li class="pill">24 tools</li>
                                    </ul>
                                    <a href="https://gelogabz.github.io/gelo-toolkit/" target="_blank" rel="noopener">Open the toolkit<span class="visually-hidden"> (opens in a new tab)</span>
                                        <span aria-hidden="true">↗</span></a>
                                </div>
                            </article>

                            <article class="project project--wide project--flip">
                                <figure class="project__shot">
                                    <a class="shot__link" data-lightbox data-lightbox-group="current" href="assets/projects/gubat-map-1200.jpg">
                                        <picture>
                                            <source srcset="assets/projects/gubat-map-600.webp 600w, assets/projects/gubat-map-1200.webp 1200w" sizes="(min-width: 760px) 56vw, 92vw" type="image/webp">
                                            <img src="assets/projects/gubat-map-1200.jpg" srcset="assets/projects/gubat-map-600.jpg 600w, assets/projects/gubat-map-1200.jpg 1200w" sizes="(min-width: 760px) 56vw, 92vw" width="1200" height="675" loading="lazy" decoding="async" alt="The Gubat Interactive Map at golden hour: the town and its bay seen from the air, with the minimap, mode bar, and speed readout drawn over the scene.">
                                        </picture>
                                    </a>
                                </figure>
                                <div class="project__body">
                                    <span class="case-kicker">2026 · Side project</span>
                                    <h4>Gubat Interactive Map</h4>
                                    <p>
                                        An interactive 3D map of Gubat,
                                        Sorsogon, built after mrdoob’s Slop New
                                        York. Walk, drive, cycle, or fly through
                                        the town, then open the street atlas
                                        with the M key. Streets, coastline,
                                        blocks, and water come from
                                        OpenStreetMap; the 4,508 buildings are
                                        satellite-derived footprints; the town’s
                                        own landmarks sit where the town knows
                                        them, and traffic drives the real street
                                        graph. three.js on WebGPU, no build
                                        step, 244 tests.
                                    </p>
                                    <ul class="pills">
                                        <li class="pill">three.js</li>
                                        <li class="pill">WebGPU</li>
                                        <li class="pill">OpenStreetMap</li>
                                    </ul>
                                    <a href="https://gelogabz.github.io/gubat-interactive-map-proj/" target="_blank" rel="noopener">Open the map<span class="visually-hidden"> (opens in a new tab)</span>
                                        <span aria-hidden="true">↗</span></a>
                                </div>
                            </article>
                        </div>
                    </div>

                    <div class="divider-top">
                        <h3 class="subhead">Coursework and study</h3>
                        <p class="small muted">
                            A self-directed AWS course, a Python static site
                            generator that catalogs every Boot.dev project I have
                            finished, and two guided builds from that course.
                        </p>
                        <div class="projects">
                            <article class="project">
                                <figure class="project__shot">
                                    <a class="shot__link" data-lightbox data-lightbox-group="current" href="assets/projects/static-site-gen-1200.jpg">
                                        <picture>
                                            <source srcset="assets/projects/static-site-gen-600.webp 600w, assets/projects/static-site-gen-1200.webp 1200w" sizes="(min-width: 760px) 45vw, 92vw" type="image/webp">
                                            <img src="assets/projects/static-site-gen-1200.jpg" srcset="assets/projects/static-site-gen-600.jpg 600w, assets/projects/static-site-gen-1200.jpg 1200w" sizes="(min-width: 760px) 45vw, 92vw" width="1200" height="833" loading="lazy" decoding="async" alt="The static-site-gen home page: a short introduction above a list of Boot.dev project write-ups, one line each.">
                                        </picture>
                                    </a>
                                </figure>
                                <span class="case-kicker">2026 · Boot.dev</span>
                                <h4>Static site generator</h4>
                                <p>
                                    A Markdown-to-HTML generator in plain Python.
                                    It reads a folder of Markdown, renders each
                                    file through one template, and writes the
                                    site to <code>docs/</code>. The built site is
                                    a running write-up of every Boot.dev project
                                    I have finished.
                                </p>
                                <ul class="pills">
                                    <li class="pill">Python</li>
                                    <li class="pill">Markdown</li>
                                </ul>
                                <a href="https://gelogabz.github.io/static-site-gen/" target="_blank" rel="noopener">Visit the project site<span class="visually-hidden"> (opens in a new tab)</span>
                                    <span aria-hidden="true">↗</span></a>
                            </article>

                            <article class="project">
                                <figure class="project__shot">
                                    <a class="shot__link" data-lightbox data-lightbox-group="current" href="assets/projects/aws-study-hub-1200.jpg">
                                        <picture>
                                            <source srcset="assets/projects/aws-study-hub-600.webp 600w, assets/projects/aws-study-hub-1200.webp 1200w" sizes="(min-width: 760px) 45vw, 92vw" type="image/webp">
                                            <img src="assets/projects/aws-study-hub-1200.jpg" srcset="assets/projects/aws-study-hub-600.jpg 600w, assets/projects/aws-study-hub-1200.jpg 1200w" sizes="(min-width: 760px) 45vw, 92vw" width="1200" height="833" loading="lazy" decoding="async" alt="The AWS CLF-C02 study hub: a single-page course with a domain index and lesson links.">
                                        </picture>
                                    </a>
                                </figure>
                                <span class="case-kicker">2026 · Self-directed course</span>
                                <h4>AWS exam prep course</h4>
                                <p>
                                    23 lessons across four exam domains,
                                    weighted to the official blueprint, in a
                                    single-file study hub, with a 40-entry
                                    dated corrections register and an explicit
                                    in-scope/out-of-scope service audit. Built
                                    in ten days.
                                </p>
                                <ul class="pills">
                                    <li class="pill">Instructional design</li>
                                    <li class="pill">AWS</li>
                                </ul>
                            </article>

                            <article class="project">
                                <figure class="case-video" data-case-video>
                                    <div class="case-video__frame">
                                        <video class="case-video__media" poster="assets/video/asteroids-poster.webp" width="1600" height="900" muted loop playsinline preload="none" aria-label="A ten-second loop of Deep Field being played: the ship firing, asteroids splitting, and the score climbing.">
                                            <source src="assets/video/asteroids.webm" type="video/webm">
                                            <source src="assets/video/asteroids.mp4" type="video/mp4">
                                        </video>
                                        <img class="case-video__still" src="assets/video/asteroids-poster.webp" width="1600" height="900" alt="" loading="eager" decoding="async">
                                    </div>
                                    <figcaption>
                                        <span class="case-video__text">
                                            <b>Play, captured.</b> Waves that speed up, rocks
                                            that split into smaller and faster pieces.
                                            Ten-second loop, no sound.
                                        </span>
                                        <button class="case-video__toggle" type="button" data-video-toggle aria-label="Pause the clip">
                                            <span class="case-video__icon" data-video-icon aria-hidden="true"></span>
                                            <span data-video-label>Pause</span>
                                        </button>
                                    </figcaption>
                                </figure>
                                <span class="case-kicker">2026 · Boot.dev</span>
                                <h4>Asteroids</h4>
                                <p>
                                    A Pygame arcade game: momentum and drag,
                                    waves that speed up, rocks that split into
                                    smaller and faster pieces, lives with a
                                    respawn shield, particle debris, and a
                                    persistent best score. Runs on the desktop
                                    and in the browser from one codebase.
                                </p>
                                <ul class="pills">
                                    <li class="pill">Python</li>
                                    <li class="pill">Pygame</li>
                                </ul>
                            </article>

                            <article class="project">
                                <figure class="project__shot">
                                    <a class="shot__link" data-lightbox data-lightbox-group="current" href="assets/projects/bookbot-report-1200.jpg">
                                        <picture>
                                            <source srcset="assets/projects/bookbot-report-600.webp 600w, assets/projects/bookbot-report-1200.webp 1200w" sizes="(min-width: 760px) 45vw, 92vw" type="image/webp">
                                            <img src="assets/projects/bookbot-report-1200.jpg" srcset="assets/projects/bookbot-report-600.jpg 600w, assets/projects/bookbot-report-1200.jpg 1200w" sizes="(min-width: 760px) 45vw, 92vw" width="1200" height="923" loading="lazy" decoding="async" alt="A terminal reading report for Pride and Prejudice: word count, letter frequency drawn as horizontal bars, and the most common words ranked.">
                                        </picture>
                                    </a>
                                </figure>
                                <span class="case-kicker">2025 · Boot.dev</span>
                                <h4>BookBot</h4>
                                <p>
                                    A command-line text analyzer. It reads a
                                    book file, counts the words, then ranks
                                    letter frequency and the most common words,
                                    drawn as bars scaled to the largest value.
                                    Standard library only; plain text so it
                                    pipes.
                                </p>
                                <ul class="pills">
                                    <li class="pill">Python</li>
                                    <li class="pill">CLI</li>
                                </ul>
                            </article>
                        </div>
                    </div>
                </section>`,

    `<section class="section" id="earlier">
                    <span class="section-num">05</span>
                    <h2>Client sites, 2023.</h2>
                    <p class="lede mb-4">
                        Six production sites in five months for Japanese
                        clients, each built or rebuilt to a client brief.
                        Mostly HTML, CSS, JavaScript, and jQuery, with PHP and
                        Bootstrap where the project needed them. Links open the
                        live sites.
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
                </section>`,

    `<section class="section" id="training">
                    <span class="section-num">06</span>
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
                    <span class="section-num">07</span>
                    <h2>How the work is built.</h2>
                    <p class="lede">
                        The reference, briefing, and toolkit are static: no
                        framework, no bundler, no server. The Laravel
                        applications, the library pipeline, and the Python
                        assistant take the other path: a runtime, a schema, and
                        tests. Same instinct either way: pick the smallest tool
                        that does the job, and derive state from one source.
                    </p>

                    <div class="case-grid mt-5">
                        <div class="blocks">
                            <section class="block">
                                <h3>Derive, don’t duplicate</h3>
                                <p>
                                    Terms, paths, and case content live in plain
                                    data modules; the applications keep state in
                                    the database with typed enums. Rendering and
                                    behavior are computed from that source (comparison
                                    groups, tag colors, chip styles, and document
                                    totals), so one change flows to
                                    every surface that reads it.
                                </p>
                            </section>
                            <section class="block">
                                <h3>Solve it in the smallest surface</h3>
                                <p>
                                    Exact substring search runs first; a
                                    subsequence scorer backs it up, so
                                    <em>“cppp”</em> still finds <em>CPPO</em>
                                    with no search index and no dependency. The
                                    assistant ranks its corpus with hand-written
                                    BM25 and no embeddings service. The toolkit's
                                    calculator and Markdown reader are written
                                    from scratch for the same reason. None of
                                    them needs a search index, an embeddings
                                    service, or a parser library.
                                </p>
                            </section>
                            <section class="block">
                                <h3>Accessibility is a constraint</h3>
                                <p>
                                    Keyboard-operable cards, focus trapping in
                                    modals, <code>aria-live</code> regions for
                                    filtered results, 44px touch targets, skip
                                    links, a code viewer that works from the
                                    keyboard, and a documented contrast floor.
                                    Some of it is imperfect (see
                                    <a href="#limits">Limits</a>), but it was
                                    designed in from the start.
                                </p>
                            </section>
                            <section class="block">
                                <h3>Make failure modes explicit</h3>
                                <p>
                                    The ingestion job aborts when a
                                    source parses to zero entries, leaving the
                                    archive untouched. The guard went in after a
                                    near-miss that would have deleted 1,607
                                    records. The adoption cascade runs in one
                                    transaction, so two fosters cannot promise
                                    the same dog twice. An illegal state change
                                    fails as a type error before it can become a
                                    bad row. The library pipeline publishes only
                                    after an explicit Gate 2 approval, and the
                                    toolkit registry rejects malformed tools
                                    before the page renders.
                                </p>
                            </section>
                        </div>

                        <aside class="sidebar" aria-label="Stack summary">
                            <h3>Stack</h3>
                            <dl>
                                <dt>Static sites</dt>
                                <dd>Browser ES modules, hand-written CSS, no build</dd>
                                <dt>Applications</dt>
                                <dd>Laravel 13, Blade, SQLite, Vite</dd>
                                <dt>Python</dt>
                                <dd>Standard library: library pipeline, BM25 chat</dd>
                                <dt>Data</dt>
                                <dd>JS modules + CSV mirrors; SQLite, JSONL vaults</dd>
                                <dt>Automation</dt>
                                <dd>Node scripts, GitHub Actions cron</dd>
                                <dt>Tests</dt>
                                <dd>PHPUnit, pytest, node:test, Playwright</dd>
                                <dt>Hosting</dt>
                                <dd>GitHub Pages</dd>
                            </dl>
                        </aside>
                    </div>

                    <div class="code-tabs" id="code-snippets" data-code-tabs>
                        <div class="code-tabs__list" role="tablist" aria-label="Code samples">
                                <button class="code-tabs__tab" type="button" role="tab" id="tab-code-fuzzy-search" aria-controls="panel-code-fuzzy-search" aria-selected="true" tabindex="0">Fuzzy search</button>
                                <button class="code-tabs__tab" type="button" role="tab" id="tab-code-alias-graph" aria-controls="panel-code-alias-graph" aria-selected="false" tabindex="-1">Alias graph</button>
                                <button class="code-tabs__tab" type="button" role="tab" id="tab-code-state-as-an-enum" aria-controls="panel-code-state-as-an-enum" aria-selected="false" tabindex="-1">State as an enum</button>
                                <button class="code-tabs__tab" type="button" role="tab" id="tab-code-approval-cascade" aria-controls="panel-code-approval-cascade" aria-selected="false" tabindex="-1">Approval cascade</button>
                                <button class="code-tabs__tab" type="button" role="tab" id="tab-code-money-in-integers" aria-controls="panel-code-money-in-integers" aria-selected="false" tabindex="-1">Money in integers</button>
                                <button class="code-tabs__tab" type="button" role="tab" id="tab-code-bm25-retriever" aria-controls="panel-code-bm25-retriever" aria-selected="false" tabindex="-1">BM25 retriever</button>
                                <button class="code-tabs__tab" type="button" role="tab" id="tab-code-grounded-prompt" aria-controls="panel-code-grounded-prompt" aria-selected="false" tabindex="-1">Grounded prompt</button>
                                <button class="code-tabs__tab" type="button" role="tab" id="tab-code-two-gate" aria-controls="panel-code-two-gate" aria-selected="false" tabindex="-1">Two-gate publish</button>
                                <button class="code-tabs__tab" type="button" role="tab" id="tab-code-calculator-parser" aria-controls="panel-code-calculator-parser" aria-selected="false" tabindex="-1">Calculator parser</button>
                                <button class="code-tabs__tab" type="button" role="tab" id="tab-code-tool-registry" aria-controls="panel-code-tool-registry" aria-selected="false" tabindex="-1">Tool registry</button>
                        </div>
                        <div class="code-tabs__panels">
                            <div class="code-tabs__panel" role="tabpanel" id="panel-code-fuzzy-search" aria-labelledby="tab-code-fuzzy-search">
                                <figure class="code-wrap">
                                    <figcaption class="code-head">
                                        <span>app/search.js — subsequence scoring</span>
                                        <span>vanilla JS, no dependencies</span>
                                    </figcaption>
                                    <pre tabindex="0" aria-label="Code sample: Fuzzy search"><code><span class="c-com">// Subsequence fuzzy match — returns a score &gt; 0 if all query chars appear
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
                            </div>
                            <div class="code-tabs__panel" role="tabpanel" id="panel-code-alias-graph" aria-labelledby="tab-code-alias-graph" hidden>
                                <figure class="code-wrap">
                                    <figcaption class="code-head">
                                        <span>app/compare-data.js — alias-graph derivation</span>
                                        <span>union-find, no second mapping table</span>
                                    </figcaption>
                                    <pre tabindex="0" aria-label="Code sample: Alias graph"><code><span class="c-com">// Union-find: each term starts in its own set; union() merges sets.</span>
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

<span class="c-com">// Rows are the connected components spanning 2+ platforms.</span>
<span class="c-key">export const</span> rows = Object.values(groups)
  .filter((g) =&gt; Object.keys(g).length &gt;= <span class="c-str">2</span>)
  .sort((a, b) =&gt; <span class="c-fn">conceptLabel</span>(a).localeCompare(<span class="c-fn">conceptLabel</span>(b)));</code></pre>
                                </figure>
                            </div>
                            <div class="code-tabs__panel" role="tabpanel" id="panel-code-state-as-an-enum" aria-labelledby="tab-code-state-as-an-enum" hidden>
                                <figure class="code-wrap">
                                    <figcaption class="code-head">
                                        <span>app/Enums/DogStatus.php — a dog's lifecycle</span>
                                        <span>Laravel · PHP 8.6 enums for typed state</span>
                                    </figcaption>
                                    <pre tabindex="0" aria-label="Code sample: State as an enum"><code><span class="c-com">// An illegal transition fails before it can become a row with a wrong status.</span>
<span class="c-key">enum</span> DogStatus: <span class="c-key">string</span>
{
    <span class="c-key">case</span> Available = <span class="c-str">'available'</span>;
    <span class="c-key">case</span> UnderReview = <span class="c-str">'under_review'</span>;
    <span class="c-key">case</span> Adopted = <span class="c-str">'adopted'</span>;
    <span class="c-key">case</span> Rehomed = <span class="c-str">'rehomed'</span>;
    <span class="c-key">case</span> Closed = <span class="c-str">'closed'</span>;

    <span class="c-com">/** Chip style used on the kennel card. */</span>
    <span class="c-key">public function</span> <span class="c-fn">chip</span>(): <span class="c-key">string</span>
    {
        <span class="c-key">return</span> <span class="c-key">match</span> ($this) {
            <span class="c-key">self</span>::Available =&gt; <span class="c-str">'chip-available'</span>,
            <span class="c-key">self</span>::UnderReview =&gt; <span class="c-str">'chip-review'</span>,
            <span class="c-key">self</span>::Adopted, <span class="c-key">self</span>::Rehomed, <span class="c-key">self</span>::Closed =&gt; <span class="c-str">'chip-done'</span>,
        };
    }
}</code></pre>
                                </figure>
                            </div>
                            <div class="code-tabs__panel" role="tabpanel" id="panel-code-approval-cascade" aria-labelledby="tab-code-approval-cascade" hidden>
                                <figure class="code-wrap">
                                    <figcaption class="code-head">
                                        <span>app/Actions/ApproveApplication.php — one approval, one dog</span>
                                        <span>a transaction closes every rival application</span>
                                    </figcaption>
                                    <pre tabindex="0" aria-label="Code sample: Approval cascade"><code><span class="c-com">// Approve one application: the dog is claimed, and every other pending
// application for the same dog is closed — in a single transaction.</span>
<span class="c-key">public function</span> <span class="c-fn">handle</span>(Application $application): <span class="c-key">void</span>
{
    DB::<span class="c-fn">transaction</span>(<span class="c-key">function</span> () <span class="c-key">use</span> ($application) {
        $application-&gt;<span class="c-fn">update</span>([<span class="c-str">'status'</span> =&gt; ApplicationStatus::Approved]);

        $application-&gt;dog-&gt;<span class="c-fn">applications</span>()
            -&gt;<span class="c-fn">whereKeyNot</span>($application-&gt;<span class="c-fn">getKey</span>())
            -&gt;<span class="c-fn">where</span>(<span class="c-str">'status'</span>, ApplicationStatus::Pending)
            -&gt;<span class="c-fn">update</span>([<span class="c-str">'status'</span> =&gt; ApplicationStatus::Closed]);

        $application-&gt;dog-&gt;<span class="c-fn">update</span>([<span class="c-str">'status'</span> =&gt; DogStatus::Adopted]);
    });
}</code></pre>
                                </figure>
                            </div>
                            <div class="code-tabs__panel" role="tabpanel" id="panel-code-money-in-integers" aria-labelledby="tab-code-money-in-integers" hidden>
                                <figure class="code-wrap">
                                    <figcaption class="code-head">
                                        <span>app/Services/BillingCalculator.php — tax, server-side</span>
                                        <span>yen as integers; the form mirrors the same maths</span>
                                    </figcaption>
                                    <pre tabindex="0" aria-label="Code sample: Money in integers"><code><span class="c-com">// One place computes tax, so the live preview can never disagree with the
// saved invoice. Integer yen throughout — no floats in the ledger.</span>
<span class="c-key">public static function</span> <span class="c-fn">totals</span>(<span class="c-key">array</span> $lines, TaxMode $taxMode, <span class="c-key">int</span> $taxRate): <span class="c-key">array</span>
{
    $subtotal = <span class="c-fn">array_reduce</span>(
        $lines,
        <span class="c-key">fn</span> (<span class="c-key">int</span> $carry, <span class="c-key">array</span> $line): <span class="c-key">int</span> =&gt;
            $carry + <span class="c-key">self</span>::<span class="c-fn">lineAmount</span>($line[<span class="c-str">'quantity'</span>], (<span class="c-key">int</span>) $line[<span class="c-str">'unit_price'</span>]),
        <span class="c-str">0</span>,
    );

    <span class="c-key">if</span> ($taxMode === TaxMode::Inclusive) {
        $tax = (<span class="c-key">int</span>) <span class="c-fn">floor</span>($subtotal * $taxRate / (<span class="c-str">100</span> + $taxRate));

        <span class="c-key">return</span> [<span class="c-str">'subtotal'</span> =&gt; $subtotal, <span class="c-str">'tax'</span> =&gt; $tax, <span class="c-str">'total'</span> =&gt; $subtotal];
    }

    $tax = (<span class="c-key">int</span>) <span class="c-fn">floor</span>($subtotal * $taxRate / <span class="c-str">100</span>);

    <span class="c-key">return</span> [<span class="c-str">'subtotal'</span> =&gt; $subtotal, <span class="c-str">'tax'</span> =&gt; $tax, <span class="c-str">'total'</span> =&gt; $subtotal + $tax];
}</code></pre>
                                </figure>
                            </div>
                            <div class="code-tabs__panel" role="tabpanel" id="panel-code-bm25-retriever" aria-labelledby="tab-code-bm25-retriever" hidden>
                                <figure class="code-wrap">
                                    <figcaption class="code-head">
                                        <span>retrieval.py — ranking without a dependency</span>
                                        <span>Python · hand-written BM25, no embeddings service</span>
                                    </figcaption>
                                    <pre tabindex="0" aria-label="Code sample: BM25 retriever"><code><span class="c-com"># BM25 scores each document against the query using term frequency,
# inverse document frequency and document length. No embeddings needed.</span>
<span class="c-key">class</span> <span class="c-fn">BM25Index</span>:
    <span class="c-key">def</span> <span class="c-fn">_score</span>(self, query_terms, index):
        counts = self._counts[index]
        length = self._lengths[index] <span class="c-key">or</span> <span class="c-str">1</span>
        score = <span class="c-str">0.0</span>
        <span class="c-key">for</span> term <span class="c-key">in</span> query_terms:
            frequency = counts.<span class="c-fn">get</span>(term, <span class="c-str">0</span>)
            <span class="c-key">if not</span> frequency:
                <span class="c-key">continue</span>
            idf = self._idf.<span class="c-fn">get</span>(term, <span class="c-str">0.0</span>)
            denominator = frequency + self.k1 * (
                <span class="c-str">1</span> - self.b + self.b * length / self._avg_length
            )
            score += idf * (frequency * (self.k1 + <span class="c-str">1</span>)) / denominator
        <span class="c-key">return</span> score</code></pre>
                                </figure>
                            </div>
                            <div class="code-tabs__panel" role="tabpanel" id="panel-code-grounded-prompt" aria-labelledby="tab-code-grounded-prompt" hidden>
                                <figure class="code-wrap">
                                    <figcaption class="code-head">
                                        <span>prompts.py — answer only from context</span>
                                        <span>Python · citations, or an honest “I don't know”</span>
                                    </figcaption>
                                    <pre tabindex="0" aria-label="Code sample: Grounded prompt"><code>SYSTEM_PROMPT = <span class="c-str">"""\\
You are Bayan, a careful assistant for a public government services portal.

Rules:
- Answer only from the CONTEXT passages provided. Do not use outside
  knowledge to invent procedures, fees, or office details.
- Cite the sources you used with bracketed numbers, for example [1] or [2][3].
- If the context does not contain the answer, say so plainly. Never guess.
"""</span>

<span class="c-key">def</span> <span class="c-fn">build_user_prompt</span>(question, passages):
    <span class="c-com">"""Assemble the grounded message from numbered context passages."""</span>
    blocks = [
        <span class="c-str">f"[{number}] {passage.title}\\n{passage.url}\\n{passage.text}"</span>
        <span class="c-key">for</span> number, passage <span class="c-key">in</span> <span class="c-fn">enumerate</span>(passages, start=<span class="c-str">1</span>)
    ]
    context = <span class="c-str">"\\n\\n---\\n\\n"</span>.<span class="c-fn">join</span>(blocks)
    <span class="c-key">return</span> (
        <span class="c-str">f"CONTEXT:\\n\\n{context}\\n\\n---\\n\\nQUESTION: {question}"</span>
    )</code></pre>
                                </figure>
                            </div>
                            <div class="code-tabs__panel" role="tabpanel" id="panel-code-two-gate" aria-labelledby="tab-code-two-gate" hidden>
                                <figure class="code-wrap">
                                    <figcaption class="code-head">
                                        <span>pipeline/flow.py — Gate 2 and a staged site swap</span>
                                        <span>Python · rejected drafts leave the library unchanged</span>
                                    </figcaption>
                                    <pre tabindex="0" aria-label="Code sample: Two-gate publish"><code><span class="c-com"># Gate 2 refuses any run that is not awaiting review.</span>
<span class="c-key">if</span> run[<span class="c-str">"status"</span>] != <span class="c-str">"awaiting_products_review"</span>:
    <span class="c-key">raise</span> SystemExit(<span class="c-str">f"run {run['run_id']} is {run['status']}, not awaiting_products_review"</span>)

<span class="c-key">if</span> args.decision == <span class="c-str">"reject"</span>:
    _append_history(run, <span class="c-str">"gate_2_products"</span>, <span class="c-str">"rejected"</span>, args.note <span class="c-key">or</span> <span class="c-str">"Final products rejected by reviewer."</span>)
    run[<span class="c-str">"status"</span>] = <span class="c-str">"products_rejected"</span>
    write_json(run_dir / <span class="c-str">"run.json"</span>, run)
    print(<span class="c-str">"site/bot   unchanged — nothing published"</span>)
    <span class="c-key">return</span>

pages, vault_units, published_runs = <span class="c-fn">publish_run</span>(run_dir, run)
run[<span class="c-str">"status"</span>] = <span class="c-str">"published"</span>

<span class="c-com"># Inside publish_run: build into .site-next, then swap it in whole.</span>
next_site = POC_ROOT / <span class="c-str">".site-next"</span>
<span class="c-key">if</span> next_site.exists():
    shutil.<span class="c-fn">rmtree</span>(next_site)
<span class="c-key">try</span>:
    pages = sitegen_build.<span class="c-fn">build_site</span>(
        content_dir=CONTENT_DIR,
        output_dir=next_site,
        base_path=<span class="c-str">"/"</span>,
        site_title=workspace.<span class="c-fn">get</span>(<span class="c-str">"site_title"</span>, <span class="c-str">"KM AI Pipeline — Library"</span>),
    )
    <span class="c-key">if</span> SITE_DIR.exists():
        shutil.<span class="c-fn">rmtree</span>(SITE_DIR)
    next_site.<span class="c-fn">rename</span>(SITE_DIR)
<span class="c-key">except</span> Exception:
    shutil.<span class="c-fn">rmtree</span>(next_site, ignore_errors=<span class="c-key">True</span>)
    <span class="c-key">raise</span></code></pre>
                                </figure>
                            </div>
                            <div class="code-tabs__panel" role="tabpanel" id="panel-code-calculator-parser" aria-labelledby="tab-code-calculator-parser" hidden>
                                <figure class="code-wrap">
                                    <figcaption class="code-head">
                                        <span>js/lib/misc.js — recursive descent, no eval</span>
                                        <span>vanilla JS · implicit multiplication at * and / precedence</span>
                                    </figcaption>
                                    <pre tabindex="0" aria-label="Code sample: Calculator parser"><code><span class="c-key">const</span> <span class="c-fn">parseTerm</span> = () =&gt; {
  <span class="c-key">let</span> value = <span class="c-fn">parseFactor</span>();

  <span class="c-key">for</span> (;;) {
    <span class="c-key">const</span> token = <span class="c-fn">peek</span>();
    <span class="c-key">if</span> (!token) <span class="c-key">break</span>;

    <span class="c-key">if</span> (token.value === <span class="c-str">"*"</span> || token.value === <span class="c-str">"/"</span>) {
      <span class="c-fn">next</span>();
      <span class="c-key">const</span> right = <span class="c-fn">parseFactor</span>();
      <span class="c-key">if</span> (token.value === <span class="c-str">"/"</span>) {
        <span class="c-key">if</span> (right === <span class="c-str">0</span>) <span class="c-key">throw new</span> Error(<span class="c-str">"Division by zero."</span>);
        value /= right;
      } <span class="c-key">else</span> {
        value *= right;
      }
      <span class="c-key">continue</span>;
    }

    <span class="c-com">/* Juxtaposition means multiplication: 2(3+4) and (2)(3) and (2)3.
       Two bare numbers ("2 3") stay an error; that reads as a typo. */</span>
    <span class="c-key">const</span> previous = tokens[position - <span class="c-str">1</span>];
    <span class="c-key">const</span> implicit =
      token.value === <span class="c-str">"("</span> ||
      (token.type === <span class="c-str">"num"</span> &amp;&amp; previous &amp;&amp; previous.value === <span class="c-str">")"</span>);
    <span class="c-key">if</span> (!implicit) <span class="c-key">break</span>;

    value *= <span class="c-fn">parseFactor</span>();
  }

  <span class="c-key">return</span> value;
};</code></pre>
                                </figure>
                            </div>
                            <div class="code-tabs__panel" role="tabpanel" id="panel-code-tool-registry" aria-labelledby="tab-code-tool-registry" hidden>
                                <figure class="code-wrap">
                                    <figcaption class="code-head">
                                        <span>js/registry.js — validate the catalogue at load</span>
                                        <span>vanilla JS · one contract, no framework</span>
                                    </figcaption>
                                    <pre tabindex="0" aria-label="Code sample: Tool registry"><code><span class="c-key">export const</span> TOOLS = rawTools.<span class="c-fn">map</span>((tool) =&gt; {
  <span class="c-key">if</span> (!Array.<span class="c-fn">isArray</span>(tool.roles) || tool.roles.length === <span class="c-str">0</span>) {
    <span class="c-key">throw new</span> Error(<span class="c-str">\`Tool “\${tool.id}” has no roles.\`</span>);
  }

  <span class="c-key">const</span> categories = tool.roles.<span class="c-fn">map</span>((id) =&gt; {
    <span class="c-key">const</span> category = CATEGORIES.<span class="c-fn">find</span>((item) =&gt; item.id === id);
    <span class="c-key">if</span> (!category)
      <span class="c-key">throw new</span> Error(<span class="c-str">\`Unknown category “\${id}” on tool “\${tool.id}”.\`</span>);
    <span class="c-key">return</span> category;
  });

  <span class="c-key">return</span> {
    ...tool,
    primaryCategory: categories[<span class="c-str">0</span>],
    roleLabels: categories.<span class="c-fn">map</span>((category) =&gt; category.navLabel),
    searchText: categories
      .<span class="c-fn">map</span>((category) =&gt; <span class="c-str">\`\${category.navLabel} \${category.label}\`</span>)
      .<span class="c-fn">join</span>(<span class="c-str">" "</span>),
  };
});

<span class="c-key">const</span> seen = <span class="c-key">new</span> Set();
<span class="c-key">for</span> (<span class="c-key">const</span> tool <span class="c-key">of</span> TOOLS) {
  <span class="c-key">if</span> (seen.<span class="c-fn">has</span>(tool.id))
    <span class="c-key">throw new</span> Error(<span class="c-str">\`Duplicate tool id “\${tool.id}”.\`</span>);
  seen.<span class="c-fn">add</span>(tool.id);
}</code></pre>
                                </figure>
                            </div>
                        </div>
                    </div>

                    <p class="small muted mt-2 measure-wide">
                        The comparison table is generated from the alias graph
                        at runtime; the adoption cascade runs in one
                        transaction; the assistant answers only from what it
                        retrieved. The library pipeline stops at each review
                        gate until a person approves; the toolkit's calculator
                        parses input without <code>eval</code>, and its registry
                        rejects unknown roles and duplicate ids at load.
                    </p>
                    <p class="small muted mt-2 mb-0">
                        <a href="#work">Back to the case studies ↑</a>
                    </p>
                </section>`,

    `<section class="section" id="evidence">
                    <span class="section-num">08</span>
                    <h2>What the repositories show.</h2>
                    <p class="lede mt-2">
                        Every figure on this page traces to a repository or a
                        document. They are grouped here by what produced it,
                        with the source for each. A tilde (~) marks an
                        approximation.
                    </p>

                    <div class="table-wrap" tabindex="0" role="region" aria-labelledby="evidence-caption">
                                                <table>
                            <caption id="evidence-caption">
                                Measured output, by project
                            </caption>
                            <thead>
                                <tr>
                                    <th scope="col">What was built</th>
                                    <th scope="col">Measured output</th>
                                    <th scope="col">Where to check</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <th scope="row">Reference platform</th>
                                    <td>
                                        507 terms · 1,477 cross-links · 21 learning paths (269 steps) · 37
                                    walkthroughs (194 steps) · 36 comparison rows
                                    </td>
                                    <td>the glossary repo’s <code>data/</code> modules</td>
                                </tr>
                                <tr>
                                    <th scope="row">Monthly briefing</th>
                                    <td>
                                        5 editions · 43 topics drafted, 15 published · 1,761 feed entries
                                    from 13 sources
                                    </td>
                                    <td>the briefing repo’s <code>data/</code></td>
                                </tr>
                                <tr>
                                    <th scope="row">Onboarding curriculum</th>
                                    <td>
                                        13 modules · 13 quizzes · 146 questions · a 246-row source map
                                    </td>
                                    <td><code>lms-courses/</code></td>
                                </tr>
                                <tr>
                                    <th scope="row">AI content model</th>
                                    <td>
                                        7 agent specs (554 lines) · 3 skill documents (~1,240 lines)
                                    </td>
                                    <td>the universal-guide repo</td>
                                </tr>
                                <tr>
                                    <th scope="row">Laravel applications</th>
                                    <td>
                                        65 tests across two apps
                                    </td>
                                    <td>the two application repos</td>
                                </tr>
                                <tr>
                                    <th scope="row">Grounded assistant</th>
                                    <td>
                                        ~1,100 documents in a hand-written BM25 index · 8 tests
                                    </td>
                                    <td>the assistant repo</td>
                                </tr>
                                <tr>
                                    <th scope="row">Across all of it</th>
                                    <td>
                                        ~11,000 lines of application code · ~15,000 lines of process docs
                                    · 454 commits
                                    </td>
                                    <td>the repositories and their decision logs</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <p class="small muted mt-2 measure-wide">
                        These are output counts. None of them is an impact
                        metric, and I did not instrument usage, completion, or repeat-question volume.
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
                                before execution.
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
                        <li>
                            <span class="when">November – December 2026</span>
                            <span class="what">
                                Portfolio rebuilt: the two Laravel applications
                                and the grounded assistant written up as cases
                                E–G, alongside the help-center migration and a
                                tabbed code viewer.
                            </span>
                        </li>
                    </ul>
                </section>`,

    `<section class="section" id="limits">
                    <span class="section-num">09</span>
                    <h2>Scope and limits.</h2>
                    <p class="lede mb-4">
                        These are the gaps I would fix first and the things a
                        reviewer should not assume.
                    </p>

                    <div class="notes">
                        <h3>Limitations</h3>
                        <ul>
                            <li>
                                <strong>Prototypes.</strong>
                                The reference, briefing, and curriculum projects
                                are static and solo-built. There is no server,
                                no auth, no analytics pipeline, and no load
                                testing.
                            </li>
                            <li>
                                <strong>The curriculum has never been
                                    delivered.</strong>
                                Weeks 5–6 and the capstone are mapped but not
                                written. There is no completion, retention, or
                                assessment-outcome data yet.
                            </li>
                            <li>
                                <strong>No automated tests on the static
                                    prototypes.</strong>
                                Quality there was enforced through schema rules,
                                runtime guards, and human review. (The Laravel
                                applications and the Python assistant do carry
                                test suites: 65 PHPUnit tests and 8 pytest
                                tests between them.)
                            </li>
                            <li>
                                <strong>The applications and the assistant are
                                    rebuilds.</strong>
                                The two Laravel applications run locally against
                                seeded demo data, and the assistant answers from
                                a point-in-time snapshot. None of the three is
                                deployed, load-tested, or in front of real
                                users.
                            </li>
                            <li>
                                <strong>The reference loads all of its data up
                                    front.</strong>
                                <code>terms.js</code> is ~795 KB and
                                <code>whats-new.js</code> is ~842 KB. Both load
                                before first paint on their pages, with no
                                code-splitting or prerender. It is optimized for
                                authoring speed, at the cost of first-load
                                performance.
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
                                <strong>The AI pipeline was a pilot.</strong>
                                Agents ran as prompted sessions. There was no
                                orchestration code or evaluation harness, and no
                                output reached publication without a human gate.
                            </li>
                            <li>
                                <strong>The briefing prototype still has rough
                                    edges.</strong>
                                The persona control reorders cards where filtering
                                would have been clearer (All and Tracker produce
                                the same order), 28 drafted topic objects were left
                                orphaned, and dark-mode print did not reset the
                                colors.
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
