// Renders 1200x630 social preview cards (Open Graph) for /christmas and each decorating idea.
// Usage: NODE_PATH=<playwright dir> node --experimental-strip-types scripts/christmas-art/og.mjs <art-dir> <out-dir> <built-css> "<phone>"
import { createRequire } from "node:module";
import { mkdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { christmasCampaign as c } from "../../src/config/campaigns/christmas.ts";
const { chromium } = createRequire(import.meta.url)("playwright");

const [artDir, out, css, phone] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const data = (f) => `data:image/png;base64,${readFileSync(`${artDir}/${f}.png`).toString("base64")}`;

const card = ({ image, chip, title, sub }) => `<!doctype html><html><head><link rel="stylesheet" href="file://${resolve(css)}"><style>
body{margin:0;width:1200px;height:630px;font-family:Poppins,sans-serif;background:#fff;display:flex;overflow:hidden}
.l{width:500px;padding:44px 40px 36px 52px;box-sizing:border-box;display:flex;flex-direction:column;border-right:6px solid #111}
.logo{font-style:italic;font-weight:800;font-size:40px;letter-spacing:-.04em;color:#111}
.sw{height:6px;width:250px;background:#FFCC00;border-radius:6px;margin-top:2px}
.chip{align-self:flex-start;margin-top:34px;background:#D62839;color:#fff;font-weight:800;font-style:italic;font-size:22px;padding:6px 16px;border-radius:999px;border:3px solid #111}
h1{font-style:italic;font-weight:800;font-size:${title.length > 34 ? 46 : 54}px;line-height:1.02;letter-spacing:-.02em;margin:18px 0 0;color:#111}
.sub{margin-top:auto;font-weight:700;font-size:22px;color:#111}
.cta{margin-top:12px;display:inline-block;background:#FFCC00;border:3px solid #111;border-radius:14px;padding:8px 16px;font-weight:800;font-style:italic;font-size:24px;box-shadow:0 4px 0 #111}
.r{flex:1;background:url(${image}) center/cover}
.bulbs{position:absolute;left:0;right:0;top:0;height:16px;display:flex;justify-content:space-around}
.bulbs i{width:14px;height:14px;border-radius:50%;border:2px solid #111;margin-top:-4px}
</style></head><body><div class="bulbs">${Array.from({ length: 24 }, (_, i) => `<i style="background:${["#D62839", "#2E8B3E", "#FFCC00"][i % 3]}"></i>`).join("")}</div>
<div class="l"><div class="logo">Call Jack Pro</div><div class="sw"></div><div class="chip">${chip}</div><h1>${title}</h1>
<div class="sub">${sub}</div><div><span class="cta">Free estimate · ${phone}</span></div></div><div class="r"></div></body></html>`;

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
async function shot(name, html) {
  await p.setContent(html, { waitUntil: "load" });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `${out}/${name}.png` });
}
await shot("christmas", card({ image: data("christmas-hero"), chip: "Christmas 2026", title: "You Bring the Lights. Jack Makes Christmas Shine.", sub: c.positioning.headline }));
for (const idea of c.ideas)
  await shot(idea.slug, card({ image: data(idea.slug), chip: `Day ${idea.day} of 12`, title: idea.title, sub: c.seo.ideasTagline }));
await b.close();
console.log("rendered", c.ideas.length + 1, "cards");
