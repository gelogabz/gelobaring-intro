/* ==========================================================================
   photography.js — content for the Off the Clock page
   Rendered into <main id="main"> by js/render.js. Each part is one top-level
   block from the page; edit copy here, not in the HTML shell.

   This page is a front door to the archive. It shows nine plates,
   one from each of nine subjects in the LeaveNothing journal taxonomy, then
   hands the reader off to the journal for the full set.
   ========================================================================== */

window.PAGES = window.PAGES || {};

(function () {
  "use strict";

  var JOURNAL = "https://gelogabz.github.io/leavenothing-blog/";

  /* The grid tile is 380px wide once the sheet hits its max width. Declaring
     30vw there makes the browser fetch the 1600w files on 2x screens. */
  var SIZES =
    "(min-width: 1280px) 380px, (min-width: 960px) 30vw, (min-width: 620px) 45vw, 80vw";

  var PLATES = [
    {
      base: "01-sea-of-clouds",
      num: "01",
      title: "Sea of clouds",
      topic: "Mountains",
      year: "2017",
      note: "The reason for the 4 a.m. start.",
      alt: "A ridge line rising out of a sea of clouds at dawn, with grass in the foreground.",
      width: 1600,
      height: 1200,
      variants: [
        ["-800", 800],
        ["", 1600],
      ],
      eager: true,
    },
    {
      base: "05-pines-in-fog",
      num: "02",
      title: "Pines in fog",
      topic: "Forest",
      year: "2018",
      note: "The mountain kept its own weather.",
      alt: "Pine trees emerging from fog above a grassy slope.",
      width: 1600,
      height: 1200,
      variants: [
        ["-800", 800],
        ["", 1600],
      ],
    },
    {
      base: "06-terraces",
      num: "03",
      title: "Terraces",
      topic: "People",
      year: "2018",
      note: "Morning light on the steps.",
      alt: "Terraced fields stepping down a mountainside under a beam of morning light.",
      width: 1600,
      height: 1200,
      variants: [
        ["-800", 800],
        ["", 1600],
      ],
    },
    {
      base: "08-crater-lake",
      num: "04",
      title: "Crater lake",
      topic: "Water",
      year: "2018",
      note: "A long way down, a longer way out.",
      alt: "A person sitting on a grassy slope above a green crater lake ringed by mountains.",
      width: 1200,
      height: 1600,
      variants: [
        ["-800", 600],
        ["-1200", 900],
        ["", 1200],
      ],
    },
    {
      base: "23-low-tide",
      num: "05",
      title: "Low tide, last light",
      topic: "Coast",
      year: "2025",
      note: "The clouds did most of the work.",
      alt: "The sun setting over a wide tidal flat, with dark clouds above and orange light reflected in the shallow water.",
      width: 1600,
      height: 1200,
      variants: [
        ["-800", 800],
        ["", 1600],
      ],
    },
    {
      base: "27-rain-lilies",
      num: "06",
      title: "Rain lilies",
      topic: "Plants",
      year: "2025",
      note: "A whole border of them, just off the path.",
      alt: "A row of white rain lilies with yellow centers growing along a stone path.",
      width: 1200,
      height: 1600,
      variants: [
        ["-800", 600],
        ["-1200", 900],
        ["", 1200],
      ],
    },
    {
      base: "28-sorsogon-capitol",
      num: "07",
      title: "Sorsogon Sports Arena",
      topic: "Built",
      year: "2025",
      note: "Suddenly nostalgic for Gladiator.",
      alt: "The curved facade of the Sorsogon Sports Arena, with arches and columns under heavy clouds.",
      width: 1600,
      height: 1200,
      variants: [
        ["-800", 800],
        ["", 1600],
      ],
    },
    {
      base: "34-branches-at-dusk",
      num: "08",
      title: "Branches at dusk",
      topic: "Sky",
      year: "2026",
      note: "The tree did the framing.",
      alt: "Dark branches silhouetted against a dusk sky, with pink and orange clouds behind them.",
      width: 1600,
      height: 1200,
      variants: [
        ["-800", 800],
        ["", 1600],
      ],
    },
    {
      base: "40-daraga-church-mayon",
      num: "09",
      title: "Daraga Church and Mayon",
      topic: "Churches",
      year: "2025",
      note: "Stone, and the mountain it was built under.",
      alt: "The dark volcanic-stone facade and bell tower of Daraga Church on the left, with Mayon volcano rising under heavy cloud on the right.",
      width: 1600,
      height: 1200,
      variants: [
        ["-800", 800],
        ["", 1600],
      ],
    },
  ];

  function plate(item) {
    var num = "P. " + item.num;
    var webp = item.variants
      .map(function (variant) {
        return (
          "assets/photography/" +
          item.base +
          variant[0] +
          ".webp " +
          variant[1] +
          "w"
        );
      })
      .join(", ");
    var jpeg = item.variants
      .map(function (variant) {
        return (
          "assets/photography/" +
          item.base +
          variant[0] +
          ".jpg " +
          variant[1] +
          "w"
        );
      })
      .join(", ");
    var loading = item.eager ? "eager" : "lazy";

    return `<figure class="plate">
                    <a class="plate__link" href="assets/photography/${item.base}.jpg" data-lightbox="" data-caption="${num} — ${item.title} · ${item.topic} · ${item.year}">
                        <picture>
                            <source type="image/webp" srcset="${webp}" sizes="${SIZES}">
                            <img src="assets/photography/${item.base}-800.jpg" srcset="${jpeg}" sizes="${SIZES}" width="${item.width}" height="${item.height}" alt="${item.alt}" loading="${loading}" decoding="async">
                        </picture>
                    </a>
                    <figcaption class="plate__caption">
                        <span class="plate__num">${num}</span>
                        <span class="plate__title">${item.title}</span>
                        <span class="plate__meta">${item.topic} · Philippines · ${item.year}</span>
                        <span class="plate__note">${item.note}</span>
                    </figcaption>
                </figure>`;
  }

  window.PAGES["photography"] = {
    parts: [
      `<section class="lead" aria-labelledby="lead-headline">
                    <header class="lead__main">
                        <h1 id="lead-headline">I go up for the light.</h1>
                        <p class="hero-deck">
                            Landscapes, coastlines, and the occasional person in
                            frame. These are the photos I take when nobody is
                            paying me to take them: mountains, beaches, and the
                            long way between them, usually before sunrise. Nine
                            are here. The rest live in the field journal.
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
                            <span>2017–2026</span>
                        </p>
                        <div class="hero-cta">
                            <a class="btn btn--primary" href="#gallery">Jump to the plates</a>
                            <a class="btn" href="${JOURNAL}" target="_blank" rel="noopener">Read the field journal<span class="visually-hidden"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></a>
                        </div>
                    </header>

                    <aside class="lead__aside" aria-label="At a glance">
                        <img class="signature" src="assets/signature.png" alt="Gelo Baring signature" width="400" height="68" decoding="async">

                        <div class="stat-box">
                            <p class="box-label">By the numbers</p>
                            <ul class="stats">
                                <li class="stat">
                                    <b>9</b><span>Plates on this page</span>
                                </li>
                                <li class="stat">
                                    <b>10</b><span>Years, 2017–2026</span>
                                </li>
                                <li class="stat">
                                    <b>0</b><span>Briefs or client notes</span>
                                </li>
                                <li class="stat">
                                    <b>1</b><span>Camera, always</span>
                                </li>
                            </ul>
                        </div>

                        <div class="notice-box">
                            <p class="box-label">A note from the desk</p>
                            <p>
                                This is the fun page. The work lives in the
                                portfolio, and the full photo archive lives in
                                the field journal.
                            </p>
                            <div class="notice-box__links">
                                <a href="index.html">Back to the portfolio →</a>
                                <a href="${JOURNAL}photography/" target="_blank" rel="noopener">Photo archive<span class="visually-hidden"> (opens in a new tab)</span> →</a>
                            </div>
                        </div>
                    </aside>
                </section>`,

      `<section class="section" id="gallery">
                    <span class="section-num">01</span>
                    <h2>Nine frames, nine subjects.</h2>
                    <p class="lede mb-5">
                        One photograph from each of nine of the journal's
                        subjects: mountains, forest, coast, water, plants,
                        people, built, churches, and sky. Tap any plate to open
                        it full size.
                    </p>

                    <div class="plates-grid">
                        ${PLATES.map(plate).join("\n\n                        ")}
                    </div>
                </section>`,

      `<section class="section" id="journal">
                    <span class="section-num">02</span>
                    <h2>The rest live in the field journal.</h2>
                    <p class="lede mb-4">
                        LeaveNothing is where the full collection lives: the
                        whole archive, filterable by subject, alongside essays
                        about Philippine forests, coasts, wildlife, and the
                        people looking after them.
                    </p>

                    <div class="grid-2">
                        <div>
                            <p>
                                The journal uses the same photographs as this
                                page, along with the rest of the archive and
                                writing the portfolio has no room for. It is
                                built with Astro and TypeScript: content
                                collections with a validated schema, responsive
                                WebP through Sharp, an RSS feed, a sitemap, and
                                a GitHub Actions deploy.
                            </p>
                            <p class="small muted">
                                The journal links back here from its footer. It
                                is the photo and essay home; the portfolio is the
                                work.
                            </p>
                        </div>
                        <div>
                            <p class="box-label">Open the journal</p>
                            <ul class="pills">
                                <li class="pill pill--accent">Photo archive</li>
                                <li class="pill">Essays</li>
                                <li class="pill">Topics</li>
                                <li class="pill">Resources</li>
                                <li class="pill">RSS</li>
                            </ul>
                            <a class="btn btn--primary mt-3" href="${JOURNAL}" target="_blank" rel="noopener">Read the field journal<span class="visually-hidden"> (opens in a new tab)</span> <span aria-hidden="true">↗</span></a>
                        </div>
                    </div>
                </section>`,

      `<section class="section" id="notes">
                    <span class="section-num">03</span>
                    <h2>The rest of the daylight.</h2>
                    <p class="lede mb-4">
                        The camera is only part of it. The rest is music, books,
                        games, and the long way to a coastline.
                    </p>

                    <div class="field-notes">
                        <p>
                            I spend my working life making things legible:
                            glossaries, help centers, release notes. Photography
                            is the opposite. I point the camera at something and
                            try not to explain it.
                        </p>
                        <p>
                            Most of these were taken on the way somewhere: a
                            summit, a coastline, a road between the two. The
                            weather did most of the work. I just had to be there
                            early enough.
                        </p>
                        <p>
                            There is no client, no brief, and no analytics. If a
                            photo is here, it is because I still like looking at
                            it.
                        </p>
                    </div>

                    <blockquote class="pullquote">
                        <p>
                            The weather did most of the work. I just had to be
                            there early enough.
                        </p>
                    </blockquote>

                    <div class="divider-top">
                        <p class="eyebrow">Away from the desk</p>
                        <div class="interests">
                            <article class="interest">
                                <h3>Music</h3>
                                <p>
                                    Math rock, post-hardcore, Midwest emo,
                                    lo-fi.
                                </p>
                            </article>
                            <article class="interest">
                                <h3>Books</h3>
                                <p>Tolkien and the classics.</p>
                            </article>
                            <article class="interest">
                                <h3>Games</h3>
                                <p>
                                    Single-player RPGs: Skyrim, God of War,
                                    Assassin’s Creed, Diablo. Minecraft is
                                    the current jam.
                                </p>
                            </article>
                            <article class="interest">
                                <h3>Travel</h3>
                                <p>Mountains, beaches, and the camera.</p>
                            </article>
                        </div>
                    </div>

                    <div class="divider-top">
                        <div class="grid-2">
                            <div>
                                <p class="box-label">The small print</p>
                                <p class="small muted mb-0">
                                    All photographs are mine. Taken in the
                                    Philippines between 2017 and 2026. The full
                                    archive lives in the
                                    <a href="${JOURNAL}photography/" target="_blank" rel="noopener">field journal<span class="visually-hidden"> (opens in a new tab)</span></a>.
                                </p>
                            </div>
                            <div>
                                <p class="box-label">Want a print?</p>
                                <p class="small muted">
                                    Email
                                    <a href="mailto:gabrielgelo93@gmail.com">gabrielgelo93@gmail.com</a>
                                    with the plate number.
                                </p>
                                <a class="btn mt-3" href="mailto:gabrielgelo93@gmail.com?subject=Print%20inquiry%20%E2%80%94%20Picture%20Desk">Ask about a print</a>
                            </div>
                        </div>
                    </div>
                </section>`,
    ],
  };
})();
