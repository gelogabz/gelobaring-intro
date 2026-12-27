/* ==========================================================================
   markdown.mjs — turn the rendered site into Markdown
   The site is JavaScript-rendered on purpose. This module opens each page in
   a real browser, walks the rendered DOM, and writes plain Markdown, so the
   text is available without a browser and without a second copy to maintain.

   tools/build-markdown.mjs writes the files; tests/markdown.test.mjs checks
   that the committed files still match the site.
   ========================================================================== */

export const SITE_ORIGIN = "https://gelogabz.github.io/gelobaring-intro/";

export const PAGES = [
  {
    html: "index.html",
    out: "portfolio.md",
    edition: "Portfolio Edition",
    description: "Highlights, career, skills, toolkit, training, and contact.",
  },
  {
    html: "case-studies.html",
    out: "case-studies.md",
    edition: "Case Studies Edition",
    description:
      "Eight case studies, current and earlier work, training, engineering, evidence, and limits.",
  },
  {
    html: "km-standards-alignment.html",
    out: "km-standards-alignment.md",
    edition: "KM Standards Edition",
    description:
      "ISO 30401, CKM/MCKM, ITIL 4, KCS, and APQC mapped against the work, with limits.",
  },
  {
    html: "photography.html",
    out: "photography.md",
    edition: "Off the Clock",
    description:
      "Nine photographs, a handoff to the field journal, and an after-hours essay.",
  },
];

/* Runs inside the page. Kept self-contained: Playwright serializes this
   function, so it cannot reach anything outside its own body. */
export function extractMarkdown(siteOrigin) {
  var SKIP =
    "svg, button, noscript, script, style, dialog, .toc, .progress, .toc-toggle, " +
    ".skip, .paper-nav, .section-next, .lightbox, .visually-hidden, .case-video__toggle, " +
    ".masthead__utility, .footer-tools, .colophon__top, .signature";

  function abs(href) {
    if (!href) return "";
    if (/^(?:https?:|mailto:|tel:|data:)/.test(href)) return href;
    if (href.charAt(0) === "#") return href;
    return siteOrigin + href.replace(/^\.\//, "");
  }

  function norm(text) {
    return String(text).replace(/\s+/g, " ");
  }

  /* Join inline parts, inserting a space where two elements meet with no
     whitespace of their own (the site separates them with CSS instead). */
  function join(parts) {
    var out = "";
    for (var i = 0; i < parts.length; i++) {
      var part = parts[i];
      if (!part) continue;
      if (
        out &&
        !/\s$/.test(out) &&
        !/^\s/.test(part) &&
        !/^[.,;:!?)\]%]/.test(part) &&
        !/[(\[]$/.test(out)
      ) {
        out += " ";
      }
      out += part;
    }
    return out;
  }

  function inline(node) {
    if (node.nodeType === 3) return norm(node.nodeValue);
    if (node.nodeType !== 1) return "";
    var el = node;
    if (el.matches(SKIP)) return "";
    var tag = el.tagName.toLowerCase();
    var inner = join(
      Array.prototype.map.call(el.childNodes, function (child) {
        return inline(child);
      }),
    );

    switch (tag) {
      case "strong":
      case "b":
        return "**" + norm(inner).trim() + "**";
      case "em":
      case "i":
        return "*" + norm(inner).trim() + "*";
      case "code":
        return "`" + inner.replace(/`/g, "\\`") + "`";
      case "br":
        return " ";
      case "img":
        return el.alt
          ? "![" +
              norm(el.alt).trim() +
              "](" +
              abs(el.getAttribute("src")) +
              ")"
          : "";
      case "video": {
        var label = el.getAttribute("aria-label");
        var poster = el.getAttribute("poster");
        return label
          ? "![" + norm(label).trim() + "](" + abs(poster) + ")"
          : "";
      }
      case "a": {
        var href = el.getAttribute("href") || "";
        var text = norm(inner).trim();
        if (!text) return "";
        if (!href) return text;
        return "[" + text + "](" + abs(href) + ")";
      }
      default:
        return inner;
    }
  }

  function inlineOf(el) {
    return norm(inline(el)).trim();
  }

  function listMarkdown(list, depth, ordered) {
    var lines = [];
    Array.prototype.forEach.call(list.children, function (li, index) {
      if (li.tagName.toLowerCase() !== "li") return;
      var nested = [];
      var parts = [];
      var heading = li.querySelector(":scope > h3, :scope > h4");
      var mono = li.querySelector(":scope > .mono");
      Array.prototype.forEach.call(li.childNodes, function (child) {
        if (child.nodeType === 1 && /^(?:ul|ol)$/i.test(child.tagName)) {
          nested.push(child);
          return;
        }
        if (child === heading || child === mono) return;
        parts.push(inline(child));
      });
      var text = norm(join(parts)).trim();
      if (heading || mono) {
        var leadBits = [];
        if (mono) leadBits.push(inlineOf(mono));
        if (heading) leadBits.push(inlineOf(heading));
        var lead = "**" + leadBits.join(" · ") + "**";
        text = text ? lead + " — " + text : lead;
      }
      var marker = ordered ? index + 1 + "." : "-";
      lines.push("  ".repeat(depth) + marker + (text ? " " + text : ""));
      nested.forEach(function (child) {
        lines.push(
          listMarkdown(child, depth + 1, child.tagName.toLowerCase() === "ol"),
        );
      });
    });
    return lines.join("\n");
  }

  function dlMarkdown(dl) {
    var lines = [];
    var term = "";
    Array.prototype.forEach.call(dl.children, function (child) {
      var tag = child.tagName.toLowerCase();
      if (tag === "dt") term = inlineOf(child);
      else if (tag === "dd") {
        lines.push("- **" + term + "**: " + inlineOf(child));
      }
    });
    return lines.join("\n");
  }

  function tableMarkdown(table) {
    var cell = function (node) {
      return inlineOf(node).replace(/\|/g, "\\|");
    };
    var lines = [];
    var caption = table.querySelector("caption");
    if (caption) lines.push("**" + inlineOf(caption) + "**", "");

    var head = table.querySelector("thead tr");
    var header = head ? Array.prototype.map.call(head.children, cell) : [];
    var rows = Array.prototype.map.call(
      table.querySelectorAll("tbody tr"),
      function (tr) {
        return Array.prototype.map.call(tr.children, cell);
      },
    );
    if (!header.length && rows.length)
      header = rows.shift().map(function () {
        return "";
      });
    if (header.length) {
      lines.push(
        "| " + header.join(" | ") + " |",
        "| " +
          header
            .map(function () {
              return "---";
            })
            .join(" | ") +
          " |",
      );
    }
    rows.forEach(function (row) {
      lines.push("| " + row.join(" | ") + " |");
    });
    return lines.join("\n");
  }

  /* Elements whose children are separate items the CSS spaces out. */
  var JOINED =
    ".case-meta, .hl-card__meta, .lead__byline, .role-when, .site-when";
  var BLOCKISH =
    /^(?:div|section|article|header|footer|aside|nav|main|figure|figcaption|picture|form|dl|table|ul|ol|blockquote|details|summary)$/;

  function blocks(root, out) {
    var pendingNum = "";

    Array.prototype.forEach.call(root.childNodes, function (node) {
      if (node.nodeType === 3) {
        var text = norm(node.nodeValue).trim();
        if (text) out.push(text);
        return;
      }
      if (node.nodeType !== 1) return;
      var el = node;
      if (el.matches(SKIP)) return;
      var tag = el.tagName.toLowerCase();

      if (el.matches(".section-num")) {
        pendingNum = inlineOf(el);
        return;
      }
      if (/^h[1-6]$/.test(tag)) {
        var level = Number(tag.charAt(1));
        var heading = inlineOf(el);
        if (level === 2 && pendingNum) {
          heading = pendingNum + " · " + heading;
          pendingNum = "";
        }
        out.push("#".repeat(level) + " " + heading);
        return;
      }
      if (el.matches(JOINED)) {
        var pieces = Array.prototype.map
          .call(el.children, inlineOf)
          .filter(Boolean);
        var joined = pieces.length ? pieces.join(" · ") : inlineOf(el);
        if (joined) out.push(joined);
        return;
      }
      if (el.matches(".pills")) {
        var tags = Array.prototype.map
          .call(el.children, inlineOf)
          .filter(Boolean);
        if (tags.length) {
          out.push(
            (el.closest(".case-head") ? "**Skills:** " : "**Tags:** ") +
              tags.join(" · "),
          );
        }
        return;
      }
      if (el.matches(".shot__link, .plate__link")) {
        var img = el.querySelector("img");
        if (img && img.alt) {
          out.push(
            "![" +
              norm(img.alt).trim() +
              "](" +
              abs(el.getAttribute("href")) +
              ")",
          );
        }
        return;
      }
      if (el.matches(".case-kicker, .eyebrow, .box-label, .mono")) {
        var label = inlineOf(el);
        if (label) out.push("**" + label + "**");
        return;
      }
      if (tag === "p") {
        var body = inlineOf(el);
        if (body) out.push(body);
        return;
      }
      if (tag === "ul" || tag === "ol") {
        var list = listMarkdown(el, 0, tag === "ol");
        if (list) out.push(list);
        return;
      }
      if (tag === "dl") {
        var defs = dlMarkdown(el);
        if (defs) out.push(defs);
        return;
      }
      if (tag === "table") {
        out.push(tableMarkdown(el));
        return;
      }
      if (el.matches(".plate__caption")) {
        var num = inlineOf(el.querySelector(".plate__num"));
        var title = inlineOf(el.querySelector(".plate__title"));
        var meta = inlineOf(el.querySelector(".plate__meta"));
        var note = inlineOf(el.querySelector(".plate__note"));
        out.push(
          "**" + num + " · " + title + "** — " + meta + ". *" + note + "*",
        );
        return;
      }
      if (tag === "figcaption") {
        var caption = inlineOf(el);
        if (caption) out.push("*" + caption + "*");
        return;
      }
      if (tag === "pre") {
        var code = el.textContent.replace(/^\n+/, "").replace(/\s+$/, "");
        if (code) out.push("```\n" + code + "\n```");
        return;
      }
      if (tag === "video") {
        var clip = inline(el);
        if (clip) out.push(clip);
        return;
      }
      if (tag === "img") {
        var image = inline(el);
        if (image) out.push(image);
        return;
      }
      if (tag === "a") {
        var link = inline(el);
        if (link) out.push(link);
        return;
      }
      if (tag === "blockquote") {
        var quote = [];
        blocks(el, quote);
        if (quote.length) {
          out.push(
            quote
              .join("\n\n")
              .split("\n")
              .map(function (line) {
                return "> " + line;
              })
              .join("\n"),
          );
        }
        return;
      }

      if (BLOCKISH.test(tag)) {
        var before = out.length;
        blocks(el, out);
        if (out.length === before) {
          var fallback = inlineOf(el);
          if (fallback) out.push(fallback);
        }
        return;
      }

      var loose = inlineOf(el);
      if (loose) out.push(loose);
    });
  }

  var main = document.getElementById("main");
  var body = [];
  if (main) blocks(main, body);

  var contact = Array.prototype.map.call(
    document.querySelectorAll(".contact a"),
    function (link) {
      var span = link.querySelector("span");
      var label = span ? norm(span.textContent).trim() : "";
      var full = norm(link.textContent).trim();
      var value =
        label && full.indexOf(label) === 0
          ? full.slice(label.length).trim()
          : full;
      return { label: label, value: value, href: link.getAttribute("href") };
    },
  );

  return { body: body, contact: contact };
}

/* Assemble the file: provenance comment, edition line, the page body, contact. */
export function renderPage(page, extracted) {
  const head = [
    `<!-- Generated from ${SITE_ORIGIN}${page.html} by tools/build-markdown.mjs. Do not edit by hand: run \`npm run markdown\` after any content change. -->`,
    "",
    `_${page.description}_`,
    "",
    `_The AGB Gazette · ${page.edition} · <${SITE_ORIGIN}${page.html}>_`,
  ].join("\n");

  const contact = extracted.contact
    .map((item) => {
      const url =
        item.href &&
        !item.href.startsWith("mailto:") &&
        item.href !== item.value
          ? ` <${item.href}>`
          : "";
      return `- **${item.label}**: ${item.value}${url}`;
    })
    .join("\n");

  const text = [
    head,
    "",
    "---",
    "",
    extracted.body.join("\n\n"),
    "",
    "---",
    "",
    "## Contact",
    "",
    contact,
    "",
  ].join("\n");

  return text.trimEnd() + "\n";
}

/* Render every page. Takes a running origin and browser so callers control
   their own lifecycle (the test reuses the suite's server). */
export async function buildMarkdown({ origin, browser }) {
  const files = {};
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
  });
  try {
    const page = await context.newPage();
    for (const entry of PAGES) {
      await page.goto(`${origin}/${entry.html}`, { waitUntil: "networkidle" });
      await page.waitForTimeout(150);
      const extracted = await page.evaluate(extractMarkdown, SITE_ORIGIN);
      files[entry.out] = renderPage(entry, extracted);
    }
  } finally {
    await context.close();
  }
  return files;
}
