import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { chromium } from "playwright";
import { startServer } from "./server.mjs";
import { buildMarkdown, PAGES } from "../tools/markdown.mjs";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));

let server;
let browser;

before(async () => {
  server = await startServer(ROOT);
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  await server?.close();
});

/* Report the first line that differs instead of dumping both files. */
function firstDifference(generated, committed) {
  const a = generated.split("\n");
  const b = committed.split("\n");
  for (let i = 0; i < Math.max(a.length, b.length); i += 1) {
    if (a[i] !== b[i]) {
      return [
        `line ${i + 1}`,
        `  site:      ${JSON.stringify(a[i])}`,
        `  committed: ${JSON.stringify(b[i])}`,
      ].join("\n");
    }
  }
  return "identical";
}

test("markdown_versions matches the rendered site", async () => {
  const generated = await buildMarkdown({ origin: server.origin, browser });

  for (const page of PAGES) {
    const committed = await readFile(
      join(ROOT, "markdown_versions", page.out),
      "utf8",
    );
    assert.equal(
      generated[page.out],
      committed,
      `markdown_versions/${page.out} is out of date — run \`npm run markdown\`.\n${firstDifference(generated[page.out], committed)}`,
    );
  }
});
