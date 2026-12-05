// Renders the Christmas campaign illustrations to PNG with the pre-installed Playwright.
// Usage: NODE_PATH=<dir with playwright> node scripts/christmas-art/generate.mjs <jack-cutout.png> <out-dir>
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { defs } from "./lib.mjs";
import { scenes, heroScene, bannerJack } from "./scenes.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");

const [jackPng, out] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const b = await chromium.launch();
async function render(name, W, H, body, transparent = false) {
  const p = await b.newPage({ viewport: { width: W, height: H } });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${defs}${body}</svg>`;
  await p.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
  await p.screenshot({ path: `${out}/${name}.png`, omitBackground: transparent });
  await p.close();
}
for (const [name, fn] of Object.entries(scenes)) await render(name, 1200, 800, fn(jackPng));
const h = heroScene(jackPng); await render("christmas-hero", h.W, h.H, h.s);
const j = bannerJack(jackPng); await render("jack-christmas", j.W, j.H, j.s, true);
await b.close();
console.log("rendered", Object.keys(scenes).length + 2, "images to", out);
