// Renders the 1200x630 link-preview card for /call (public/images/og-call-handyman.jpg).
// Usage (after `npm run build`): NODE_PATH=<playwright dir> node scripts/call-card/og.mjs <built-css> "<phone>"
// <built-css> is the file in .next/static that contains the Poppins @font-face rules.
import { createRequire } from "node:module";
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { resolve } from "node:path";
const { chromium } = createRequire(import.meta.url)("playwright");

const [css, phone] = process.argv.slice(2);
if (!css || !phone) throw new Error('Usage: node scripts/call-card/og.mjs <built-css> "<phone>"');
const root = fileURLToPath(new URL("../../", import.meta.url));
const jack = `data:image/webp;base64,${readFileSync(`${root}public/images/jack-hero-van.webp`).toString("base64")}`;

const html = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${pathToFileURL(resolve(css))}"><style>
body{margin:0;padding:0;width:1200px;height:630px;font-family:Poppins,sans-serif;color:#111;background:#FFCC00;display:flex;flex-direction:row;overflow:hidden}
.l{width:730px;box-sizing:border-box;padding:42px 0 0 48px}
.logo{font-style:italic;font-weight:800;font-size:34px;letter-spacing:-.03em;line-height:1}
h1{font-style:italic;font-weight:800;font-size:104px;line-height:.95;letter-spacing:-.035em;margin:24px 0 0}
.jobs{font-weight:700;font-size:31px;margin-top:20px}
.phone{display:inline-flex;align-items:center;gap:18px;margin-top:24px;background:#111;color:#fff;border-radius:20px;padding:14px 28px;font-weight:800;font-size:62px;line-height:1.1;white-space:nowrap}
.phone svg{width:50px;height:50px;fill:#FFCC00}
.lock{font-weight:700;font-size:31px;margin-top:22px}
.r{position:relative;flex:1;margin:0;background:#fff;border-left:6px solid #111;overflow:hidden}
.r img{position:absolute;height:590px;width:auto;max-width:none;left:-38px;bottom:0}
</style></head><body>
<div class="l"><div class="logo">Call Jack Pro · Tampa Bay</div><h1>Need a handyman?</h1>
<div class="jobs">Repairs · Assembly · Mounting</div>
<div class="phone"><svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>${phone}</div>
<div class="lock">Locked out? Call 24/7.</div></div>
<div class="r"><img src="${jack}"></div></body></html>`;

// Loaded from disk (not setContent) so the page may read the local CSS and font files.
const tmp = `${root}.call-card.tmp.html`;
writeFileSync(tmp, html);
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.goto(pathToFileURL(tmp).href, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  if (!(await page.evaluate(() => [...document.fonts].some((f) => f.family === "Poppins" && f.status === "loaded"))))
    throw new Error("Poppins did not load; pass the built CSS file that has its @font-face rules");
  await page.screenshot({ path: `${root}public/images/og-call-handyman.jpg`, type: "jpeg", quality: 90 });
} finally {
  await browser.close();
  rmSync(tmp, { force: true });
}
