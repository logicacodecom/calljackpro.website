// Scene definitions for the Christmas campaign. Each returns the inner SVG for a 1200x800 canvas
// (hero/banner use their own sizes). Inspirational illustrations — not photos of completed jobs.
import { C, along, bulbs, sky, ground, house, window_, palm, shrub, candyCane, wreath, bow_, garland, pot, lantern, stakeLight, gift, jackFestive } from "./lib.mjs";

const GY = 640;
const warm = [C.y];
const multi = [C.red, C.green, C.y, "#ffffff"];

function rooflineHouse(x, w, h, colors = warm, opts = {}) {
  const hs = house(x, GY, w, h, opts);
  const [a, b] = hs.eave, [p, q] = hs.ridge;
  let s = hs.svg;
  s += bulbs(along([a, p, q, b], 30), { colors, rr: 5.5, sag: 6 });
  s += bulbs(along([a, b], 30), { colors, rr: 5.5, sag: 6 });
  return { s, hs };
}

export const scenes = {
  "classic-roofline": () => {
    const { s, hs } = rooflineHouse(260, 680, 230, warm, { garage: true });
    return sky({ moon: [1060, 110] }) + ground(GY) + palm(160, GY + 10, 400, { lean: 40 }) + s +
      wreath(hs.door.x + hs.door.w / 2, hs.door.y + 50, 24) +
      shrub(330, GY + 6, 60, 40) + shrub(560, GY + 6, 50, 34) + palm(1060, GY + 10, 330, { lean: -35 });
  },
  "florida-palm-trees": () => {
    const hs = house(330, GY - 30, 560, 190, { lit: true });
    return sky({ moon: [140, 110], seed: 7 }) + hs.svg + ground(GY - 20) +
      palm(220, GY + 10, 470, { lean: 50, lit: true }) +
      palm(990, GY + 10, 430, { lean: -45, lit: true, colors: [C.y] }) +
      palm(1130, GY + 24, 260, { lean: -10, lit: true, frondLights: false, colors: [C.red, C.green, C.y] }) +
      shrub(450, GY + 14, 50, 30, { lit: true }) + shrub(800, GY + 14, 55, 32, { lit: true });
  },
  "festive-front-porch": () => {
    // close-up entrance
    let s = `<rect width="1200" height="800" fill="#232328"/>`;
    s += `<g stroke="${C.line}" stroke-width="3"><rect x="0" y="0" width="1200" height="660" fill="${C.wall}"/>`;
    for (let y = 40; y < 660; y += 44) s += `<path d="M0 ${y}H1200" stroke="#3a3a40" stroke-width="2"/>`;
    s += `<rect x="470" y="170" width="260" height="490" fill="#1a1a1e"/><rect x="495" y="195" width="210" height="465" fill="${C.red}"/>`;
    s += `<rect x="520" y="225" width="160" height="170" fill="none" stroke="${C.ink}" stroke-width="4"/><rect x="520" y="420" width="160" height="200" fill="none" stroke="${C.ink}" stroke-width="4"/><circle cx="680" cy="420" r="7" fill="${C.y}" stroke="${C.ink}"/>`;
    s += window_(250, 230, 150, 200, { lit: true, candle: true }) + window_(800, 230, 150, 200, { lit: true, candle: true });
    s += `<rect x="0" y="660" width="1200" height="140" fill="#1b1b1f"/><path d="M0 660H1200" /><rect x="420" y="660" width="360" height="40" fill="#2a2a30"/><rect x="380" y="700" width="440" height="40" fill="#25252a"/></g>`;
    s += garland([[455, 660], [455, 160], [745, 160], [745, 660]], { w: 22 });
    s += wreath(600, 300, 62);
    s += pot(380, 660, 90, 80) + pot(820, 660, 90, 80) + lantern(300, 660, 110) + lantern(900, 660, 110);
    s += `<rect x="520" y="700" width="160" height="30" rx="4" fill="${C.green}" stroke="${C.ink}" stroke-width="3"/>`;
    return s;
  },
  "affordable-decorating": () => {
    const hs = house(330, GY, 540, 200, { lit: true });
    let s = sky({ seed: 11, moon: [1050, 120] }) + ground(GY) + hs.svg;
    s += wreath(hs.door.x + hs.door.w / 2, hs.door.y + 45, 22);
    s += shrub(420, GY + 6, 60, 40, { lit: true }) + shrub(780, GY + 6, 60, 40, { lit: true });
    for (const x of [520, 560, 600, 640, 680]) s += stakeLight(x, GY + 70);
    s += candyCane(470, GY + 60, 70) + candyCane(730, GY + 60, 70, { flip: true });
    s += palm(180, GY + 10, 360, { lean: 35 }) + palm(1020, GY + 10, 330, { lean: -30 });
    return s;
  },
  "candy-cane-pathways": () => {
    const hs = house(300, 470, 600, 190, { lit: true });
    let s = sky({ seed: 5, moon: [120, 100] }) + ground(470) + hs.svg + wreath(hs.door.x + hs.door.w / 2, hs.door.y + 40, 20);
    s += `<path d="M560 470 L640 470 L900 800 L300 800 Z" fill="#26262b" stroke="${C.line}" stroke-width="3"/>`;
    for (let i = 0; i < 5; i++) {
      const t = i / 4, yy = 500 + t * 280, lx = 560 - t * 260 - 30 - t * 30, rx = 640 + t * 260 + 30 + t * 30, h = 50 + t * 70;
      s += candyCane(lx, yy, h, { flip: true }) + candyCane(rx, yy, h);
    }
    s += palm(140, 520, 360, { lean: 40, lit: true }) + palm(1070, 520, 340, { lean: -40, lit: true });
    return s;
  },
  "christmas-window-decorations": () => {
    let s = `<rect width="1200" height="800" fill="${C.wall}"/>`;
    for (let y = 30; y < 800; y += 40) s += `<path d="M0 ${y}H1200" stroke="#3a3a40" stroke-width="2"/>`;
    s += `<g stroke="${C.line}" stroke-width="4">`;
    for (const x of [130, 690]) {
      s += `<rect x="${x - 20}" y="140" width="420" height="420" fill="#1a1a1e"/>` + window_(x, 160, 380, 380, { lit: true });
      s += `<rect x="${x - 40}" y="560" width="460" height="30" fill="#2f2f35"/>`;
    }
    s += `</g>`;
    for (const x of [130, 690]) {
      s += wreath(x + 190, 350, 80);
      s += bulbs(along([[x - 20, 140], [x + 400, 140], [x + 400, 560], [x - 20, 560], [x - 20, 140]], 30), { colors: warm, rr: 5, wire: false });
      s += garland([[x - 40, 590], [x + 420, 590]], { w: 16 });
    }
    s += `<rect x="0" y="640" width="1200" height="160" fill="#1b1b1f"/>` + shrub(340, 800, 230, 120, { lit: true }) + shrub(900, 800, 230, 120, { lit: true });
    return s;
  },
  "backyard-lanai-lighting": () => {
    let s = sky({ seed: 9, moon: [1080, 90] });
    // lanai screen cage
    s += `<g stroke="${C.line}" stroke-width="3" fill="none"><path d="M120 640 V260 L600 170 L1080 260 V640"/>`;
    for (let x = 200; x < 1080; x += 80) s += `<path d="M${x} 640 V${260 - (x < 600 ? (x - 120) * 0.1875 : (1080 - x) * 0.1875) + 0}" stroke-width="1.5" opacity=".7"/>`;
    s += `<path d="M120 420 H1080" stroke-width="1.5" opacity=".7"/></g>`;
    s += `<rect x="0" y="640" width="1200" height="160" fill="#1e1e22"/><path d="M0 640H1200" stroke="${C.line}" stroke-width="3"/>`;
    s += `<path d="M330 690 h540 a30 30 0 0 1 30 30 v30 h-600 v-30 a30 30 0 0 1 30 -30z" fill="#1a2b33" stroke="${C.line}" stroke-width="3"/>`;
    s += `<path d="M360 720 q40 -10 80 0 t80 0 t80 0 t80 0 t80 0 t80 0" stroke="#5a6b73" stroke-width="2" fill="none"/>`;
    for (const [a, b] of [[[120, 270], [600, 330]], [[600, 330], [1080, 270]], [[120, 330], [600, 400]], [[600, 400], [1080, 330]]]) s += bulbs(along([a, b], 40), { colors: warm, rr: 6, sag: 12 });
    // patio set
    s += `<g stroke="${C.line}" stroke-width="3"><ellipse cx="240" cy="640" rx="70" ry="14" fill="#2b2b30"/><path d="M240 640v60M200 700h80"/><rect x="900" y="590" width="150" height="50" rx="10" fill="#2b2b30"/><path d="M910 640v40M1040 640v40"/></g>`;
    s += pot(1000, 590, 50, 40) + lantern(160, 700, 80);
    s += palm(60, 650, 400, { lean: 30, lit: true });
    return s;
  },
  "warm-white-vs-multicolored": () => {
    let s = sky({ seed: 2, moon: null });
    const a = rooflineHouse(70, 440, 190, warm), b = rooflineHouse(690, 440, 190, multi);
    s += ground(GY) + a.s + b.s;
    s += shrub(170, GY + 6, 50, 34, { lit: true }) + shrub(440, GY + 6, 50, 34, { lit: true });
    s += shrub(790, GY + 6, 50, 34, { lit: true, colors: multi }) + shrub(1060, GY + 6, 50, 34, { lit: true, colors: multi });
    s += `<path d="M600 60 V780" stroke="#fff" stroke-width="3" stroke-dasharray="10 10" opacity=".6"/>`;
    s += `<g font-family="Poppins, Arial, sans-serif" font-weight="800" font-style="italic" font-size="44" text-anchor="middle"><rect x="150" y="60" width="300" height="70" rx="14" fill="${C.y}" stroke="${C.ink}" stroke-width="3"/><text x="300" y="110" fill="${C.ink}">Warm white</text>
      <rect x="760" y="60" width="300" height="70" rx="14" fill="#fff" stroke="${C.ink}" stroke-width="3"/><text x="910" y="110" fill="${C.ink}">Multicolor</text></g>`;
    return s;
  },
  "illuminated-shrubs-and-gardens": () => {
    const hs = house(380, 520, 440, 150, { lit: true });
    let s = sky({ seed: 13, moon: [1060, 100] }) + ground(520) + hs.svg;
    s += `<path d="M0 640 C300 610 900 610 1200 640 V800 H0Z" fill="#141416" stroke="#3a3a40" stroke-width="2"/>`;
    s += shrub(160, 700, 110, 80, { lit: true }) + shrub(420, 690, 80, 60, { lit: true }) + shrub(780, 690, 80, 60, { lit: true, colors: [C.y, C.red] }) + shrub(1040, 700, 110, 80, { lit: true });
    s += palm(600, 690, 260, { lean: 10, lit: true, frondLights: true });
    for (const x of [300, 520, 680, 900]) s += stakeLight(x, 770);
    return s;
  },
  "indoor-christmas-decorations": () => {
    let s = `<rect width="1200" height="800" fill="#2a2a30"/><rect x="0" y="640" width="1200" height="160" fill="#1c1c20"/><path d="M0 640H1200" stroke="${C.line}" stroke-width="3"/>`;
    // window with palm outside
    s += `<g stroke="${C.line}" stroke-width="4"><rect x="720" y="120" width="360" height="380" fill="#121216"/></g>`;
    s += `<svg x="720" y="120" width="360" height="380" viewBox="0 0 360 380">${sky({ w: 360, h: 380, moon: [290, 70], stars: 8 })}${palm(130, 400, 330, { lean: 30 })}</svg>`;
    s += `<path d="M900 120v380M720 310h360" stroke="${C.line}" stroke-width="4"/>`;
    s += garland([[700, 110], [800, 150], [900, 110], [1000, 150], [1100, 110]], { w: 16 });
    // tree
    const tx = 380;
    s += `<g stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"><rect x="${tx - 22}" y="560" width="44" height="60" fill="#4a3426"/>`;
    for (const [w, y, hh] of [[300, 560, 160], [240, 450, 150], [170, 340, 140], [100, 240, 120]]) s += `<path d="M${tx - w / 2} ${y} L${tx} ${y - hh} L${tx + w / 2} ${y} Z" fill="${C.green}"/>`;
    s += `</g>`;
    s += `<path d="M${tx} 92 l12 26 28 3 -21 19 6 28 -25 -14 -25 14 6 -28 -21 -19 28 -3z" fill="${C.y}" stroke="${C.ink}" stroke-width="3"/>`;
    s += bulbs(along([[tx - 40, 220], [tx + 50, 260], [tx - 80, 320], [tx + 90, 380], [tx - 110, 430], [tx + 120, 490], [tx - 140, 545]], 30), { colors: warm, rr: 5, sag: 4 });
    for (const [x, y] of [[tx - 20, 290], [tx + 40, 350], [tx - 60, 410], [tx + 70, 450], [tx - 90, 520], [tx + 100, 530], [tx + 10, 470]]) s += `<circle cx="${x}" cy="${y}" r="11" fill="${C.red}" stroke="${C.ink}" stroke-width="2.5"/>`;
    s += gift(200, 640, 90, 70, C.red) + gift(300, 640, 70, 50, C.green) + gift(470, 640, 100, 80, C.red) + gift(580, 640, 60, 45, C.green);
    s += pot(1000, 640, 90, 90);
    return s;
  },
  "last-minute-christmas-makeover": (jackPng) => {
    const hs = house(420, GY, 560, 200, { lit: true });
    let s = sky({ seed: 17, moon: [1080, 100] }) + ground(GY) + hs.svg;
    const [a, b] = hs.eave;
    s += bulbs(along([a, b], 30), { colors: warm, rr: 5.5, sag: 6 });
    s += wreath(hs.door.x + hs.door.w / 2, hs.door.y + 45, 22) + shrub(520, GY + 6, 60, 38, { lit: true }) + shrub(880, GY + 6, 60, 38, { lit: true });
    s += palm(1100, GY + 10, 330, { lean: -30, lit: true });
    s += `<g transform="translate(110 90)"><circle cx="90" cy="90" r="80" fill="#fff" stroke="${C.ink}" stroke-width="6"/><path d="M90 40v50l35 25" stroke="${C.ink}" stroke-width="8" stroke-linecap="round" fill="none"/>${bow_(90, 10, 26)}</g>`;
    s += jackFestive(10, 300, 0.78, jackPng);
    return s;
  },
  "post-holiday-decoration-removal": () => {
    // daytime: white background, black line art (brand look)
    const L = C.ink;
    let s = `<rect width="1200" height="800" fill="#ffffff"/><circle cx="1050" cy="110" r="50" fill="${C.y}" stroke="${L}" stroke-width="4"/>`;
    s += `<path d="M0 600 C400 590 800 610 1200 596 V800 H0Z" fill="#f2f2f2" stroke="${L}" stroke-width="3"/>`;
    s += `<g stroke="${L}" stroke-width="4" stroke-linejoin="round"><rect x="380" y="380" width="520" height="220" fill="#fff"/><path d="M350 380 L500 270 H780 L930 380Z" fill="#fff"/><rect x="610" y="470" width="62" height="130" fill="#fff"/>${[420, 520, 730, 820].map((x) => `<rect x="${x}" y="420" width="60" height="70" fill="#fff"/><path d="M${x + 30} 420v70M${x} 455h60" stroke-width="2.5"/>`).join("")}</g>`;
    // bins
    const bin = (x, label, color) => `<g stroke="${L}" stroke-width="4" stroke-linejoin="round"><rect x="${x}" y="610" width="200" height="120" rx="8" fill="#fff"/><rect x="${x - 8}" y="595" width="216" height="26" rx="6" fill="${color}"/><rect x="${x + 40}" y="650" width="120" height="44" rx="6" fill="#fff"/></g><text x="${x + 100}" y="681" font-family="Poppins, Arial, sans-serif" font-weight="800" font-size="20" text-anchor="middle" fill="${L}">${label}</text>`;
    s += bin(170, "LIGHTS", C.red) + bin(500, "DECOR", C.green) + bin(830, "WREATHS", C.red);
    // coiled light reel
    s += `<g stroke="${L}" stroke-width="3" fill="none"><circle cx="1080" cy="690" r="44"/><circle cx="1080" cy="690" r="30"/><circle cx="1080" cy="690" r="16"/></g>`;
    s += bulbs([[1040, 660], [1120, 660], [1124, 720], [1036, 720], [1080, 646]], { rr: 5, wire: false, colors: [C.y] });
    s += wreath(270, 560, 30, { lights: false });
    s += `<g stroke="${L}" stroke-width="3" fill="#fff">${palmDay(110, 600)}</g>`;
    return s;
  },
};

function palmDay(x, gy) {
  return `<path d="M${x - 10} ${gy} Q${x} ${gy - 150} ${x + 30} ${gy - 300} L${x + 42} ${gy - 300} Q${x + 14} ${gy - 150} ${x + 10} ${gy} Z"/>` +
    [[-120, 20], [-90, -40], [-20, -70], [60, -60], [120, -10], [110, 50], [-70, 60]].map(([dx, dy]) => `<path d="M${x + 36} ${gy - 300} q${dx * 0.5} ${Math.min(dy, -20) * 0.6 - 20} ${dx} ${dy + 30}" fill="none" stroke-width="4"/>`).join("");
}

/** Landing hero: Florida home at night, palms, festive Jack in front. 1400x900 */
export function heroScene(jackPng) {
  const W = 1400, H = 900, gy = 720;
  const hs = house(430, gy - 40, 760, 250, { lit: true, garage: true });
  const [a, b] = hs.eave, [p, q] = hs.ridge;
  let s = sky({ w: W, h: H, moon: [1290, 110], stars: 34, seed: 21 }) + hs.svg;
  s += bulbs(along([a, p, q, b], 32), { colors: warm, rr: 6, sag: 6 }) + bulbs(along([a, b], 32), { colors: warm, rr: 6, sag: 6 });
  s += ground(gy - 20, W, H);
  s += wreath(hs.door.x + hs.door.w / 2, hs.door.y + 55, 26);
  s += palm(1290, gy + 20, 520, { lean: -60, lit: true }) + palm(1180, gy + 30, 360, { lean: -20, lit: true, frondLights: false, colors: [C.red, C.green, C.y] });
  s += shrub(760, gy + 10, 70, 44, { lit: true }) + shrub(1050, gy + 10, 70, 44, { lit: true });
  s += candyCane(640, gy + 90, 80) + candyCane(900, gy + 90, 80, { flip: true });
  for (const x of [700, 760, 820]) s += stakeLight(x, gy + 120);
  s += jackFestive(-10, 220, 1.12, jackPng);
  return { W, H, s };
}

/** Banner art: festive Jack waist-up with a few lights. 640x520 transparent. */
export function bannerJack(jackPng) {
  const W = 640, H = 600;
  const s = jackFestive(30, 70, 1, jackPng) + bulbs(along([[0, 40], [160, 70], [320, 40], [480, 70], [640, 40]], 40), { colors: [C.red, C.green, C.y], rr: 7, sag: 10 });
  return { W, H, s };
}
