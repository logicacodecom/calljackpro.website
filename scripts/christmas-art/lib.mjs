// Building blocks for the Christmas campaign illustrations.
// Style: Call Jack Pro line art (white lines on near-black night scenes),
// warm-yellow bulbs, with selective Christmas red/green accents.
import { readFileSync } from "node:fs";

export const C = {
  sky1: "#1c1c22", sky2: "#0f0f12", line: "#ececec", wall: "#2a2a30", wall2: "#34343b",
  roof: "#1a1a1e", ground: "#0b0b0d", y: "#FFCC00", warm: "#FFE08A", red: "#D62839",
  green: "#2E8B3E", green2: "#1F6B2E", white: "#ffffff", ink: "#111111",
};

const r = (n) => Math.round(n * 10) / 10;

export const defs = `
<defs>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.sky1}"/><stop offset="1" stop-color="${C.sky2}"/></linearGradient>
  <filter id="glow" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="softglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
  <radialGradient id="warmglow"><stop offset="0" stop-color="${C.y}" stop-opacity=".55"/><stop offset="1" stop-color="${C.y}" stop-opacity="0"/></radialGradient>
</defs>`;

/** Points spaced `step` apart along a polyline. */
export function along(pts, step) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
    const len = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.round(len / step));
    for (let k = 0; k < n; k++) out.push([x1 + ((x2 - x1) * k) / n, y1 + ((y2 - y1) * k) / n]);
  }
  out.push(pts[pts.length - 1]);
  return out;
}

/** Bulbs with glow. colors cycles through a list. */
export function bulbs(points, { colors = [C.y], rr = 5, wire = true, sag = 0 } = {}) {
  let s = "";
  if (wire && points.length > 1) {
    let d = `M${r(points[0][0])} ${r(points[0][1])}`;
    for (let i = 1; i < points.length; i++) {
      const [x0, y0] = points[i - 1], [x1, y1] = points[i];
      d += ` Q${r((x0 + x1) / 2)} ${r((y0 + y1) / 2 + sag)} ${r(x1)} ${r(y1)}`;
    }
    s += `<path d="${d}" stroke="#555" stroke-width="1.5" fill="none"/>`;
  }
  s += `<g filter="url(#glow)">` + points.map(([x, y], i) => `<circle cx="${r(x)}" cy="${r(y + (wire ? 4 : 0))}" r="${rr}" fill="${colors[i % colors.length]}"/>`).join("") + `</g>`;
  return s;
}

export function sky({ w = 1200, h = 800, moon = [1030, 110], stars = 26, seed = 3 } = {}) {
  let s = `<rect width="${w}" height="${h}" fill="url(#sky)"/>`;
  let a = seed;
  const rnd = () => ((a = (a * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < stars; i++) {
    const x = rnd() * w, y = rnd() * h * 0.45, k = 2 + rnd() * 4;
    s += `<path d="M${r(x)} ${r(y - k)}L${r(x + k * 0.3)} ${r(y - k * 0.3)}L${r(x + k)} ${r(y)}L${r(x + k * 0.3)} ${r(y + k * 0.3)}L${r(x)} ${r(y + k)}L${r(x - k * 0.3)} ${r(y + k * 0.3)}L${r(x - k)} ${r(y)}L${r(x - k * 0.3)} ${r(y - k * 0.3)}Z" fill="#fff" opacity="${(0.4 + rnd() * 0.6).toFixed(2)}"/>`;
  }
  if (moon) {
    const [mx, my] = moon;
    s += `<path d="M${mx} ${my - 42}a44 44 0 1 0 40 62a36 36 0 1 1 -40 -62z" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`;
  }
  return s;
}

export function ground(y, w = 1200, h = 800) {
  return `<path d="M0 ${y}C${w * 0.3} ${y - 10} ${w * 0.7} ${y + 8} ${w} ${y - 4}V${h}H0Z" fill="${C.ground}"/>
  <path d="M0 ${y}C${w * 0.3} ${y - 10} ${w * 0.7} ${y + 8} ${w} ${y - 4}" stroke="#3a3a40" stroke-width="2" fill="none"/>`;
}

/** Single-story Florida ranch house with hip roof. Returns {svg, eave, ridge} anchor lines. */
export function house(x, gy, w, h, { roofH = 0.55 * h, door = "center", doorColor = C.wall2, windows = true, lit = true, garage = false } = {}) {
  const top = gy - h, ov = 26, rh = roofH;
  const eave = [[x - ov, top], [x + w + ov, top]];
  const ridge = [[x + w * 0.22, top - rh], [x + w * 0.78, top - rh]];
  let s = `<g stroke="${C.line}" stroke-width="3" stroke-linejoin="round">`;
  s += `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${C.wall}"/>`;
  s += `<path d="M${x - ov} ${top} L${ridge[0][0]} ${ridge[0][1]} L${ridge[1][0]} ${ridge[1][1]} L${x + w + ov} ${top} Z" fill="${C.roof}"/>`;
  // roof shingle hint lines
  for (let i = 1; i < 4; i++) {
    const yy = top - (rh * i) / 4, k = i / 4;
    s += `<path d="M${r(x - ov + (ridge[0][0] - x + ov) * k)} ${r(yy)} H${r(x + w + ov - (x + w + ov - ridge[1][0]) * k)}" stroke="#3b3b42" stroke-width="2"/>`;
  }
  const dw = w * 0.11, dh = h * 0.62;
  const dx = door === "center" ? x + w / 2 - dw / 2 : x + w * 0.3;
  s += `<rect x="${dx}" y="${gy - dh}" width="${dw}" height="${dh}" fill="${doorColor}"/>`;
  s += `<circle cx="${dx + dw * 0.8}" cy="${gy - dh / 2}" r="3" fill="${C.line}" stroke="none"/>`;
  if (garage) {
    const gw = w * 0.32;
    s += `<rect x="${x + w - gw - w * 0.06}" y="${gy - h * 0.7}" width="${gw}" height="${h * 0.7}" fill="${C.wall2}"/>`;
    for (let i = 1; i < 4; i++) s += `<path d="M${x + w - gw - w * 0.06} ${gy - h * 0.7 + (h * 0.7 * i) / 4}h${gw}" stroke-width="2"/>`;
  }
  if (windows) {
    const ww = w * 0.13, wh = h * 0.36, wy = top + h * 0.22;
    const xs = garage ? [x + w * 0.07, dx - ww - w * 0.05] : [x + w * 0.08, x + w * 0.26, x + w * 0.61, x + w * 0.79];
    for (const wx of xs) s += window_(wx, wy, ww, wh, { lit });
  }
  s += `</g>`;
  return { svg: s, eave, ridge, top, door: { x: dx, y: gy - dh, w: dw, h: dh }, x, w };
}

export function window_(x, y, w, h, { lit = true, candle = false } = {}) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${lit ? C.y : C.wall2}" fill-opacity="${lit ? 0.85 : 1}"/>`;
  s += `<path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" stroke="${C.ink}" stroke-width="2.5"/>`;
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
  if (candle) s += `<rect x="${x + w / 2 - 4}" y="${y + h - 26}" width="8" height="22" fill="#fff" stroke="${C.ink}" stroke-width="1.5"/><circle cx="${x + w / 2}" cy="${y + h - 32}" r="5" fill="#fff" filter="url(#glow)"/>`;
  return s;
}

/** Palm tree. lean in px at top. lit → spiral bulbs on trunk + fronds. */
export function palm(x, gy, h, { lean = 30, lit = false, frondLights = lit, colors = [C.y] } = {}) {
  const tx = x + lean, ty = gy - h, cx = x + lean * 0.2, cy = gy - h * 0.5;
  let s = `<g stroke="${C.line}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">`;
  // trunk (two edges)
  s += `<path d="M${x - 13} ${gy} Q${cx - 10} ${cy} ${tx - 7} ${ty} L${tx + 7} ${ty} Q${cx + 12} ${cy} ${x + 13} ${gy} Z" fill="#2b2b30"/>`;
  for (let i = 1; i < 12; i++) {
    const t = i / 12, px = (1 - t) * (1 - t) * x + 2 * (1 - t) * t * cx + t * t * tx, py = (1 - t) * (1 - t) * gy + 2 * (1 - t) * t * cy + t * t * ty;
    const hw = 13 - 6 * t;
    s += `<path d="M${r(px - hw)} ${r(py + 3)} Q${r(px)} ${r(py - 4)} ${r(px + hw)} ${r(py + 3)}" stroke-width="2" fill="none"/>`;
  }
  // fronds
  const fr = [[-160, 60], [-130, -10], [-70, -60], [10, -80], [85, -55], [145, 0], [160, 70], [-100, 100], [100, 105]];
  const tips = [];
  const k0 = h / 380;
  for (const [dx, dy] of fr) {
    const ex = tx + dx * k0, ey = ty + (dy + 70) * k0;
    const mx = tx + dx * 0.55 * k0, my = ty + Math.min(dy, -10) * 0.75 * k0 - 30 * k0;
    s += `<path d="M${tx} ${ty} Q${r(mx)} ${r(my)} ${r(ex)} ${r(ey)}" fill="none" stroke-width="3.5"/>`;
    // leaflets swept back from the frond, on both sides
    for (let k = 1; k <= 7; k++) {
      const t = k / 8, px = (1 - t) * (1 - t) * tx + 2 * (1 - t) * t * mx + t * t * ex, py = (1 - t) * (1 - t) * ty + 2 * (1 - t) * t * my + t * t * ey;
      const gx = 2 * (1 - t) * (mx - tx) + 2 * t * (ex - mx), gy2 = 2 * (1 - t) * (my - ty) + 2 * t * (ey - my);
      const gl = Math.hypot(gx, gy2) || 1, ux = gx / gl, uy = gy2 / gl;
      const len = 30 * (1 - t * 0.55) * k0;
      for (const sd of [1, -1]) {
        const lx = (-uy * sd * 0.85 - ux * 0.55) * len, ly = (ux * sd * 0.85 - uy * 0.55) * len + len * 0.35;
        s += `<path d="M${r(px)} ${r(py)} q${r(lx * 0.4)} ${r(ly * 0.6)} ${r(lx)} ${r(ly)}" stroke-width="1.8" fill="none"/>`;
      }
    }
    tips.push([[tx, ty], [mx, my], [ex, ey]]);
  }
  s += `<circle cx="${tx}" cy="${ty + 6}" r="9" fill="#2b2b30"/><circle cx="${tx - 10}" cy="${ty + 14}" r="7" fill="#2b2b30"/><circle cx="${tx + 10}" cy="${ty + 14}" r="7" fill="#2b2b30"/>`;
  s += `</g>`;
  if (lit) {
    // spiral wrap: alternate sides going up
    const pts = [];
    for (let i = 0; i <= 26; i++) {
      const t = i / 26, px = (1 - t) * (1 - t) * x + 2 * (1 - t) * t * cx + t * t * tx, py = (1 - t) * (1 - t) * gy + 2 * (1 - t) * t * cy + t * t * ty;
      const hw = 13 - 6 * t;
      pts.push([px + Math.sin(i * 1.3) * hw, py]);
    }
    s += bulbs(pts, { colors, rr: 4.5, wire: false });
  }
  if (frondLights) {
    const pts = [];
    for (const [[x0, y0], [mx, my], [ex, ey]] of tips)
      for (let k = 2; k <= 6; k++) {
        const t = k / 6;
        pts.push([(1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * mx + t * t * ex, (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * my + t * t * ey]);
      }
    s += bulbs(pts, { colors, rr: 3.5, wire: false });
  }
  return s;
}

/** Bumpy shrub; lit → net-light grid. */
export function shrub(x, gy, rw, rh, { lit = false, colors = [C.y], fill = "#1d2a20" } = {}) {
  const n = 9;
  let d = `M${x - rw} ${gy}`;
  for (let i = 0; i <= n; i++) {
    const a = Math.PI - (Math.PI * i) / n, px = x + Math.cos(a) * rw, py = gy - Math.sin(a) * rh;
    d += ` Q${r(x + Math.cos(a + 0.17) * rw * 1.18)} ${r(gy - Math.sin(a + 0.17) * rh * 1.18)} ${r(px)} ${r(py)}`;
  }
  d += " Z";
  let s = `<path d="${d}" fill="${fill}" stroke="${C.line}" stroke-width="3" stroke-linejoin="round"/>`;
  if (lit) {
    const pts = [];
    for (let yy = gy - rh * 0.85; yy < gy - 6; yy += 16)
      for (let xx = x - rw; xx <= x + rw; xx += 18) {
        const nx = (xx - x) / (rw * 0.92), ny = (gy - yy) / (rh * 0.95);
        if (nx * nx + ny * ny < 1) pts.push([xx + ((yy / 16) % 2) * 9, yy]);
      }
    s += bulbs(pts, { colors, rr: 3.5, wire: false });
  }
  return s;
}

export function candyCane(x, gy, h, { flip = false } = {}) {
  const hook = h * 0.28, dir = flip ? -1 : 1;
  const d = `M${x} ${gy} V${gy - h + hook} A${hook * 0.6} ${hook * 0.6} 0 0 ${flip ? 0 : 1} ${x + dir * hook * 1.2} ${gy - h + hook} v${hook * 0.4}`;
  return `<path d="${d}" stroke="${C.ink}" stroke-width="16" fill="none" stroke-linecap="round"/>
  <path d="${d}" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round"/>
  <path d="${d}" stroke="${C.red}" stroke-width="11" fill="none" stroke-dasharray="9 9" stroke-linecap="butt"/>`;
}

export function wreath(x, y, rr, { lights = true, bow = true } = {}) {
  let s = `<circle cx="${x}" cy="${y}" r="${rr}" fill="none" stroke="${C.ink}" stroke-width="${rr * 0.55 + 4}"/>`;
  s += `<circle cx="${x}" cy="${y}" r="${rr}" fill="none" stroke="${C.green}" stroke-width="${rr * 0.55}"/>`;
  s += `<circle cx="${x}" cy="${y}" r="${rr}" fill="none" stroke="${C.green2}" stroke-width="${rr * 0.3}" stroke-dasharray="4 7"/>`;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.3;
    s += `<circle cx="${r(x + Math.cos(a) * rr)}" cy="${r(y + Math.sin(a) * rr)}" r="${rr * 0.07 + 1.5}" fill="${C.red}" stroke="${C.ink}" stroke-width="1"/>`;
  }
  if (lights) {
    const pts = [];
    for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; pts.push([x + Math.cos(a) * rr * 1.05, y + Math.sin(a) * rr * 1.05]); }
    s += bulbs(pts, { rr: Math.max(2.5, rr * 0.06), wire: false });
  }
  if (bow) s += bow_(x, y + rr * 0.95, rr * 0.45);
  return s;
}

export function bow_(x, y, k) {
  return `<g stroke="${C.ink}" stroke-width="2" stroke-linejoin="round">
  <path d="M${x} ${y} C${x - k} ${y - k * 0.9} ${x - k * 1.3} ${y + k * 0.5} ${x} ${y}Z" fill="${C.red}"/>
  <path d="M${x} ${y} C${x + k} ${y - k * 0.9} ${x + k * 1.3} ${y + k * 0.5} ${x} ${y}Z" fill="${C.red}"/>
  <path d="M${x} ${y} l${-k * 0.5} ${k * 1.1} l${k * 0.2} ${-k * 0.1}Z M${x} ${y} l${k * 0.5} ${k * 1.1} l${-k * 0.2} ${-k * 0.1}Z" fill="${C.red}"/>
  <circle cx="${x}" cy="${y}" r="${k * 0.22}" fill="${C.red}"/></g>`;
}

/** Garland swag with lights along a polyline. */
export function garland(pts, { lights = true, w = 14 } = {}) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) d += ` L${pts[i][0]} ${pts[i][1]}`;
  let s = `<path d="${d}" stroke="${C.ink}" stroke-width="${w + 4}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="${d}" stroke="${C.green}" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="${d}" stroke="${C.green2}" stroke-width="${w * 0.5}" fill="none" stroke-dasharray="3 6"/>`;
  if (lights) s += bulbs(along(pts, 28), { rr: 3.5, wire: false });
  return s;
}

export function pot(x, gy, w, h, { plant = "poinsettia" } = {}) {
  let s = `<path d="M${x - w / 2} ${gy - h} h${w} l${-w * 0.12} ${h} h${-w * 0.76} Z" fill="#2b2b30" stroke="${C.line}" stroke-width="3" stroke-linejoin="round"/>`;
  if (plant === "poinsettia") {
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.45, lx = x + Math.cos(a) * w * 0.55, ly = gy - h - 10 + Math.sin(a) * w * 0.45;
      s += `<path d="M${x} ${gy - h - 8} Q${r((x + lx) / 2 + 6)} ${r((gy - h - 8 + ly) / 2 - 8)} ${r(lx)} ${r(ly)} Q${r((x + lx) / 2 - 6)} ${r((gy - h - 8 + ly) / 2 + 6)} ${x} ${gy - h - 8}Z" fill="${i % 2 ? C.red : C.green}" stroke="${C.ink}" stroke-width="1.5"/>`;
    }
    s += `<circle cx="${x}" cy="${gy - h - 10}" r="4" fill="${C.y}"/>`;
  }
  return s;
}

export function lantern(x, gy, h) {
  return `<g stroke="${C.line}" stroke-width="2.5"><rect x="${x - h * 0.2}" y="${gy - h}" width="${h * 0.4}" height="${h * 0.8}" rx="3" fill="#222"/><path d="M${x - h * 0.24} ${gy - h} h${h * 0.48} l-${h * 0.06} -${h * 0.12} h-${h * 0.36}z" fill="#222"/><rect x="${x - h * 0.24}" y="${gy - h * 0.2}" width="${h * 0.48}" height="${h * 0.2}" fill="#222"/></g><circle cx="${x}" cy="${gy - h * 0.55}" r="${h * 0.11}" fill="${C.warm}" filter="url(#glow)"/>`;
}

export function stakeLight(x, gy) {
  return `<path d="M${x} ${gy} v-22" stroke="${C.line}" stroke-width="2.5"/><circle cx="${x}" cy="${gy - 26}" r="7" fill="${C.warm}" filter="url(#glow)"/><ellipse cx="${x}" cy="${gy + 2}" rx="26" ry="5" fill="url(#warmglow)"/>`;
}

export function gift(x, gy, w, h, color) {
  return `<g stroke="${C.ink}" stroke-width="2.5"><rect x="${x}" y="${gy - h}" width="${w}" height="${h}" fill="${color}"/><path d="M${x + w / 2} ${gy - h}v${h}M${x} ${gy - h * 0.55}h${w}" stroke="${C.y}" stroke-width="5"/></g>${bow_(x + w / 2, gy - h, w * 0.22)}`;
}

/** Jack (existing artwork) with a Santa hat + holly. Image is 550x620; returns svg placed at (x,y) scaled. */
export function jackFestive(x, y, scale, jackPng) {
  const href = `data:image/png;base64,${readFileSync(jackPng).toString("base64")}`;
  const hat = `
  <g stroke="${C.ink}" stroke-width="4" stroke-linejoin="round">
    <path d="M178 86 C190 20 260 -40 330 -38 C370 -36 405 -10 418 40 C400 30 380 24 360 30 C350 52 352 70 352 70 Z" fill="${C.red}"/>
    <path d="M300 -20 C320 -30 345 -28 360 -14" stroke="#fff" stroke-width="3" fill="none" opacity=".5"/>
    <circle cx="420" cy="52" r="24" fill="#fff"/>
    <path d="M164 104 C200 66 300 46 362 64 C372 68 378 92 368 98 C300 82 210 98 170 128 C158 124 156 112 164 104Z" fill="#fff"/>
    <path d="M196 92 q-20 -14 -34 -2 q14 4 18 18 q6 -10 16 -16Z" fill="${C.green}"/>
    <path d="M196 92 q-6 -24 8 -32 q2 14 14 22 q-12 2 -22 10Z" fill="${C.green}"/>
    <circle cx="200" cy="96" r="6" fill="${C.red}"/><circle cx="210" cy="90" r="5" fill="${C.red}"/>
  </g>`;
  return `<g transform="translate(${x} ${y}) scale(${scale})"><image href="${href}" x="0" y="0" width="550" height="620"/>${hat}</g>`;
}
