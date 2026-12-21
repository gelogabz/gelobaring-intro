/* ==========================================================================
   build-markdown.mjs — write markdown_versions/*.md from the rendered site

   Run it after any content change:

     npm run markdown

   The pages are rendered in a real browser first, so the Markdown always
   matches what the site actually shows. tests/markdown.test.mjs fails when
   the committed files fall behind, so a stale copy cannot ship quietly.
   ========================================================================== */

import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { chromium } from "playwright";
import { startServer } from "../tests/server.mjs";
import { buildMarkdown, PAGES } from "./markdown.mjs";

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const OUT_DIR = join(ROOT, "markdown_versions");

async function main() {
  const server = await startServer(ROOT);
  const browser = await chromium.launch();
  try {
    const files = await buildMarkdown({ origin: server.origin, browser });
    await mkdir(OUT_DIR, { recursive: true });
    for (const entry of PAGES) {
      await writeFile(join(OUT_DIR, entry.out), files[entry.out], "utf8");
      console.log(`wrote markdown_versions/${entry.out}`);
    }
  } finally {
    await browser.close();
    await server.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
