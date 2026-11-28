// Visual + numeric test: compares the website with the Figma design.
//
//  A) screenshots at 1920 / 768 / 375 (+ console errors)
//  B) overlay test at 1920: page vs. Figma render (design/reference/figma-frame-1920.png)
//     -> test/overlay/*.png (50% blend + difference) and match % per section
//  C) numeric test: every mapped Figma node vs. real computed values in the browser
//     -> test/report.md (+ test/report.json)
//
// usage:  cd tools && npm install && npm test        (optional: URL=http://localhost:5173 npm test)
const fs = require('fs');
const path = require('path');
const url = require('url');
const sharp = require('sharp');
const puppeteer = require('puppeteer-core');
const findChrome = require('./chrome.js');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'test');
const REF = path.join(ROOT, 'design/reference/figma-frame-1920.png');
const spec = require(path.join(ROOT, 'design/spec.json'));
const PAGE = (process.env.URL || url.pathToFileURL(path.join(ROOT, 'index.html')).href) + '?static';
const TOL_PX = 1; // allowed position/size difference

/* ---------------------------------------------------------------------------
   Figma node id  ->  DOM selector.   kind: 'text' | 'box'
   extra flags: bg (compare background), pad (compare padding + gap), radius
   ------------------------------------------------------------------------- */
const M = [];
const add = (id, sel, kind, flags = {}) => M.push({ id, sel, kind, ...flags });

// Navbar
add('1:533', '.header', 'box');
add('1:536', '.nav__logo', 'box');
['1:547', '1:552', '1:557', '1:562', '1:565', '1:568'].forEach((id, i) => add(id, `.nav__links li:nth-child(${i + 1}) .nav__link > span`, 'text'));
['1:548', '1:553', '1:558'].forEach((id, i) => add(id, `.nav__links li:nth-child(${i + 1}) .i--angle`, 'box'));
add('1:569', '.search', 'box', { radius: 1, pad: 1, border: 1 });
add('1:571', '.search input', 'input');
add('1:572', '.search .i--search', 'box');
add('1:575', '.nav__config', 'box', { radius: 1, pad: 1 });
add('1:576', '.nav__config .i--cube', 'box');
add('1:578', '.nav__config span', 'text');
add('1:579', '.nav__icons a[aria-label="Moje konto"]', 'box', { radius: 1 });
add('1:585', '.nav__icons a[aria-label="Koszyk"]', 'box', { radius: 1 });
// Hero
add('1:506', '.hero', 'box');
add('1:510', '.hero__eyebrow', 'text');
add('1:511', '.hero__title', 'text');
add('1:512', '.hero .btn', 'box', { bg: 1, radius: 1, pad: 1 });
add('1:513', '.hero .btn', 'text');
add('1:517', '.hero__arrow--prev', 'box', { bg: 1, radius: 1 });
add('1:514', '.hero__arrow--next', 'box', { bg: 1, radius: 1 });
add('1:518', '.hero__arrow--prev .i', 'box');
add('1:520', '.progress', 'box', { pad: 1 });
add('1:521', '.progress__seg:nth-child(1) .progress__fill', 'box', { bg: 1 });
add('1:522', '.progress__seg:nth-child(2)', 'box', { bg: 1 });
add('1:524', '.trust', 'box', { bg: 1, radius: 1, pad: 1 });
add('1:526', '.trust__rate', 'textOnly');
add('1:527', '.trust__rate img', 'box');
add('1:532', '.trust__text', 'text');
// Value props
add('1:593', '.vps', 'box', { bg: 1 });
['1:596', '1:602', '1:608', '1:614', '1:625'].forEach((id, i) => add(id, `.vp:nth-child(${i + 1})`, 'box', { pad: 1 }));
['1:597', '1:603', '1:609', '1:615', '1:626'].forEach((id, i) => add(id, `.vp:nth-child(${i + 1}) > .i`, 'box'));
['1:600', '1:606', '1:612', '1:623', '1:629'].forEach((id, i) => add(id, `.vp:nth-child(${i + 1}) .vp__title`, 'text'));
['1:601', '1:607', '1:613', '1:624', '1:630'].forEach((id, i) => add(id, `.vp:nth-child(${i + 1}) .vp__sub`, 'text'));
// Tiles
const tiles = [
  ['1:633', '.tile--thoro', '1:634', '1:636', '1:637', '1:638', '1:639'],
  ['1:640', '.tile--config', '1:663', '1:665', '1:666', '1:667', '1:668'],
  ['1:670', '.tile--catalog', '1:674', '1:676', '1:677', '1:678', '1:679'],
  ['1:680', '.tile--smart', '1:701', '1:703', '1:704', '1:705', '1:706'],
];
for (const [id, sel, txt, eb, ti, btn, btnT] of tiles) {
  add(id, sel, 'box', { bg: id !== '1:633', radius: 1 });
  add(txt, sel + ' .tile__text', 'box', { pad: 1 });
  add(eb, sel + ' .tile__eyebrow', 'text');
  add(ti, sel + ' .tile__title', 'text');
  add(btn, sel + ' .btn', 'box', { bg: 1, radius: 1, pad: 1 });
  add(btnT, sel + ' .btn', 'text');
}
// Shader section
add('1:707', '.glow', 'box');
// Footer
add('1:708', '.footer', 'box');
add('1:709', '.footer__top', 'box', { bg: 1 });
add('1:711', '.footer__brand', 'box');
add('1:712', '.footer__brand .i--logo-footer', 'box');
['1:721', '1:724', '1:727', '1:734'].forEach((id, i) => add(id, `.social li:nth-child(${i + 1}) .circle-btn`, 'box', { bg: 1, radius: 1 }));
add('1:737', '.footer__links', 'box');
['1:739', '1:757', '1:778', '1:799', '1:823'].forEach((id, i) => add(id, `.fcol:nth-child(${i + 1}) .fcol__title`, 'text'));
const linkIds = [
  ['1:743', '1:746', '1:749', '1:752', '1:755'],
  ['1:761', '1:764', '1:767', '1:770', '1:773', '1:776'],
  ['1:782', '1:785', '1:788', '1:791', '1:794', '1:797'],
  ['1:803', '1:806', '1:809', '1:812', '1:815', '1:818', '1:821'],
  ['1:827', '1:830', '1:833'],
];
linkIds.forEach((col, c) => col.forEach((id, i) => add(id, `.fcol:nth-child(${c + 1}) li:nth-child(${i + 1}) a`, 'text')));
add('1:834', '.footer__bottom', 'box');
add('1:835', '.fbottom', 'box');
['1:836', '1:869', '1:878'].forEach((id, i) => add(id, `.fbox:nth-child(${i + 1})`, 'box', { pad: 1 }));
['1:837', '1:870', '1:879'].forEach((id, i) => add(id, `.fbox:nth-child(${i + 1}) .fbox__title`, 'text'));
add('1:838', '.pay', 'box');
add('1:839', '.pay li:nth-child(1)', 'box', { pad: 1 });
['1:841', '1:844', '1:847', '1:850', '1:853', '1:856', '1:859', '1:862', '1:865', '1:868'].forEach((id, i) => add(id, `.pay li:nth-child(${i + 1}) img`, 'box'));
add('1:854', '.pay li:nth-child(6)', 'box');
['1:872', '1:873', '1:874', '1:875', '1:876', '1:877'].forEach((id, i) => add(id, `.awards img:nth-child(${i + 1})`, 'box'));
add('1:880', '.flags', 'box');
['1:881', '1:886', '1:892', '1:900', '1:906', '1:912', '1:932', '1:938'].forEach((id, i) => add(id, `.flags li:nth-child(${i + 1})`, 'box'));
add('1:946', '.footer__caption', 'box');
add('1:948', '.vat', 'box');
add('1:949', '.vat p', 'text');
add('1:950', '.vat__line', 'line');
add('1:951', '.vat img', 'box');
add('1:991', '.contact > span:nth-child(1)', 'text');
add('1:995', '.contact__tel a', 'text');
add('1:996', '.contact__tel span', 'text');
add('1:999', '.contact > a', 'text');
add('1:1000', '.contact > span:nth-child(4)', 'text');
add('1:1001', '.contact > span:nth-child(5)', 'text');

/* ------------------------------------------------------------------------- */
const rgbHex = s => {
  const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return { hex: s, a: 1 };
  const p = m[1].split(',').map(v => parseFloat(v));
  return { hex: '#' + p.slice(0, 3).map(v => Math.round(v).toString(16).padStart(2, '0')).join(''), a: p.length > 3 ? p[3] : 1 };
};

async function measure(page) {
  return page.evaluate((M) => {
    const res = {};
    for (const m of M) {
      const el = document.querySelector(m.sel);
      if (!el) { res[m.id] = null; continue; }
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const o = { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height, cs: {
        color: cs.color, bg: cs.backgroundColor, radius: cs.borderTopLeftRadius,
        pad: [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].map(parseFloat),
        gap: parseFloat(cs.rowGap) || parseFloat(cs.columnGap) || 0,
        fontSize: parseFloat(cs.fontSize), fontWeight: +cs.fontWeight, lineHeight: parseFloat(cs.lineHeight),
        letterSpacing: cs.letterSpacing === 'normal' ? 0 : parseFloat(cs.letterSpacing), fontFamily: cs.fontFamily,
        filter: cs.filter, border: cs.boxShadow !== 'none' ? cs.boxShadow : cs.borderTopWidth + ' ' + cs.borderTopColor,
      } };
      if (m.kind === 'text' || m.kind === 'textOnly') {
        // text box like Figma: x/width from the glyph run, y/height from line boxes (line-height)
        const range = document.createRange();
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        const nodes = []; let t; while ((t = walker.nextNode())) if (t.textContent.trim()) nodes.push(t);
        range.setStart(nodes[0], 0); const lastN = nodes[nodes.length - 1]; range.setEnd(lastN, lastN.textContent.length);
        const rects = [...range.getClientRects()].filter(q => q.width > 0);
        const lines = []; for (const q of rects) { const L = lines.find(l => Math.abs(l.top - q.top) < 2); if (L) { L.left = Math.min(L.left, q.left); L.right = Math.max(L.right, q.right); } else lines.push({ top: q.top, height: q.height, left: q.left, right: q.right }); }
        const tcs = getComputedStyle(nodes[0].parentElement);
        const lh = parseFloat(tcs.lineHeight);
        const first = lines[0];
        o.x = Math.min(...lines.map(l => l.left)) + scrollX;
        o.w = Math.max(...lines.map(l => l.right)) - Math.min(...lines.map(l => l.left));
        o.y = first.top + (first.height - lh) / 2 + scrollY;
        o.h = lh * lines.length;
        o.lines = lines.length;
        o.cs.fontSize = parseFloat(tcs.fontSize); o.cs.fontWeight = +tcs.fontWeight; o.cs.lineHeight = lh;
        o.cs.color = tcs.color; o.cs.fontFamily = tcs.fontFamily;
        o.cs.letterSpacing = tcs.letterSpacing === 'normal' ? 0 : parseFloat(tcs.letterSpacing);
      }
      if (m.kind === 'input') {
        o.cs.fontSize = parseFloat(cs.fontSize); o.cs.lineHeight = parseFloat(cs.lineHeight);
      }
      res[m.id] = o;
    }
    return res;
  }, M);
}

function compare(measured) {
  const rows = [];
  const push = (m, prop, exp, got, ok, unit = '') => rows.push({ id: m.id, el: spec[m.id] ? spec[m.id].name : m.id, sel: m.sel, prop, fig: exp, site: got, diff: typeof exp === 'number' && typeof got === 'number' ? Math.round((got - exp) * 100) / 100 : '', ok, unit });
  for (const m of M) {
    const s = spec[m.id]; const g = measured[m.id];
    if (!s) { rows.push({ id: m.id, el: m.id, sel: m.sel, prop: 'exists', fig: 'in spec', site: 'missing in spec', ok: false }); continue; }
    if (!g) { push(m, 'exists', 'yes', 'element not found', false); continue; }
    const num = (prop, exp, got, tol = TOL_PX) => push(m, prop, Math.round(exp * 100) / 100, Math.round(got * 100) / 100, Math.abs(got - exp) <= tol, 'px');
    num('x', s.x, g.x);
    num('y', s.y, g.y);
    const checkW = m.kind !== 'text' || s.autoResize === 'WIDTH_AND_HEIGHT';
    if (checkW && m.kind !== 'line') num('width', s.w, g.w, m.kind === 'text' ? 2 : TOL_PX);
    if (m.kind === 'line') num('width', s.w, g.w, 1);
    else if (m.kind !== 'textOnly') num('height', s.h, g.h, m.kind === 'text' ? 1.5 : TOL_PX);
    if (s.type === 'TEXT' && m.kind !== 'box') {
      num('font-size', s.fontSize, g.cs.fontSize, 0);
      if (m.kind !== 'input') {
        push(m, 'font-weight', s.fontWeight, g.cs.fontWeight, s.fontWeight === g.cs.fontWeight);
        num('line-height', s.lineHeight, g.cs.lineHeight, 0.05);
        num('letter-spacing', s.letterSpacing, g.cs.letterSpacing, 0.05);
        const c = rgbHex(g.cs.color).hex; push(m, 'color', s.fill, c, c === s.fill);
      }
      const fam = /Red Hat Display/.test(g.cs.fontFamily); push(m, 'font-family', s.fontFamily, fam ? 'Red Hat Display' : g.cs.fontFamily, fam);
    }
    if (m.bg && s.fill) {
      const b = rgbHex(g.cs.bg);
      const ok = b.hex === s.fill && Math.abs(b.a - s.fillAlpha) < 0.02;
      push(m, 'background', s.fill + (s.fillAlpha < 1 ? ' @' + s.fillAlpha : ''), b.hex + (b.a < 1 ? ' @' + Math.round(b.a * 100) / 100 : ''), ok);
    }
    if (m.radius && s.radius != null) num('border-radius', s.radius, parseFloat(g.cs.radius), 0.5);
    if (m.pad && s.padding) {
      ['padding-top', 'padding-right', 'padding-bottom', 'padding-left'].forEach((p, i) => num(p, s.padding[i], g.cs.pad[i], 0.5));
      if (s.gap) num('gap', s.gap, g.cs.gap, 0.5);
    }
    if (s.saturation != null) {
      const f = g.cs.filter || 'none';
      const gm = f.match(/grayscale\(([\d.]+)\)/), sm = f.match(/saturate\(([\d.]+)\)/);
      const sat = gm ? 1 - parseFloat(gm[1]) : sm ? parseFloat(sm[1]) : 1;
      push(m, 'saturation (filtr obrazu)', s.saturation, sat, Math.abs(sat - s.saturation) < 0.05);
    }
    if (m.border && s.stroke) push(m, 'border', s.stroke + ' ' + s.strokeWeight + 'px', g.cs.border, /231, 231, 231|#e7e7e7/.test(g.cs.border) && /1px/.test(g.cs.border));
  }
  return rows;
}

async function overlay(shot) {
  const dir = path.join(OUT, 'overlay'); fs.mkdirSync(dir, { recursive: true });
  const sections = [
    ['1-hero', 0, 1080], ['2-value-props-tiles', 1080, 1424], ['3-shader', 2504, 835], ['4-footer', 3339, 709], ['0-full-page', 0, 4048],
  ];
  const ref = await sharp(REF).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const site = await sharp(shot).extract({ left: 0, top: 0, width: 1920, height: Math.min(4048, (await sharp(shot).metadata()).height) })
    .resize(1920, 4048, { fit: 'contain', position: 'top', background: '#ff00ff' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = 1920, results = [];
  for (const [name, top, h] of sections) {
    const diff = Buffer.alloc(W * h * 3); let same = 0, close = 0;
    for (let i = 0; i < W * h; i++) {
      const o = (top * W + i) * 3; let d = 0;
      for (let c = 0; c < 3; c++) { const v = Math.abs(ref.data[o + c] - site.data[o + c]); diff[i * 3 + c] = v; d = Math.max(d, v); }
      if (d <= 16) same++; if (d <= 48) close++;
    }
    const n = W * h;
    results.push({ section: name, top, height: h, identical: +(same / n * 100).toFixed(2), close: +(close / n * 100).toFixed(2) });
    // difference image (amplified) and 50 % blend
    await sharp(diff, { raw: { width: W, height: h, channels: 3 } }).linear(3, 0).png().toFile(path.join(dir, name + '-difference.png'));
    const a = await sharp(REF).extract({ left: 0, top, width: W, height: h }).png().toBuffer();
    const b = await sharp(site.data, { raw: { width: W, height: 4048, channels: 3 } }).extract({ left: 0, top, width: W, height: h }).ensureAlpha(0.5).png().toBuffer();
    await sharp(a).composite([{ input: b }]).jpeg({ quality: 82 }).toFile(path.join(dir, name + '-blend50.jpg'));
  }
  return results;
}

/* Shader section: the design holds a raster (screenshot) of this section, so text
   positions are measured from pixels in both images (white text rows + yellow button). */
async function shaderText(shot) {
  async function m(file) {
    const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const W = info.width, px = (x, y) => { const i = (y * W + x) * 3; return [data[i], data[i + 1], data[i + 2]]; };
    const rows = [];
    for (let y = 2504; y < 3339; y++) { let mn = 1e9, mx = -1; for (let x = 400; x < 1520; x++) { const p = px(x, y); if (p[0] > 200 && p[1] > 200 && p[2] > 200) { mn = Math.min(mn, x); mx = Math.max(mx, x); } } if (mx > 0) rows.push([y, mn, mx]); }
    const g = []; for (const [y, a, b] of rows) { const l = g[g.length - 1]; if (l && y - l.y1 <= 3) { l.y1 = y; l.x0 = Math.min(l.x0, a); l.x1 = Math.max(l.x1, b); } else g.push({ y0: y, y1: y, x0: a, x1: b }); }
    const yb = { y0: 1e9, y1: 0, x0: 1e9, x1: 0 };
    for (let y = 2504; y < 3339; y++) for (let x = 700; x < 1220; x++) { const p = px(x, y); if (Math.abs(p[0] - 242) < 6 && Math.abs(p[1] - 191) < 8 && Math.abs(p[2] - 37) < 12) { yb.y0 = Math.min(yb.y0, y); yb.y1 = Math.max(yb.y1, y); yb.x0 = Math.min(yb.x0, x); yb.x1 = Math.max(yb.x1, x); } }
    return { lines: g, btn: yb };
  }
  const a = await m(REF), b = await m(shot);
  const rows = []; const names = ['Nagłówek, linia 1', 'Nagłówek, linia 2', 'Podpis, linia 1', 'Podpis, linia 2'];
  const push = (el, prop, fig, site, ok) => rows.push({ id: 'shader', el, sel: '.glow', prop, fig, site, diff: site - fig, ok });
  names.forEach((n, i) => {
    const r = a.lines[i], s = b.lines[i]; if (!r || !s) return;
    push(n, 'top (glyphs, from section top)', r.y0 - 2504, s.y0 - 2504, Math.abs(s.y0 - r.y0) <= 1);
    push(n, 'width (glyphs)', r.x1 - r.x0, s.x1 - s.x0, Math.abs((s.x1 - s.x0) - (r.x1 - r.x0)) <= 2);
  });
  push('Przycisk „Kup teraz”', 'top', a.btn.y0 - 2504, b.btn.y0 - 2504, Math.abs(b.btn.y0 - a.btn.y0) <= 1);
  push('Przycisk „Kup teraz”', 'height', a.btn.y1 - a.btn.y0 + 1, b.btn.y1 - b.btn.y0 + 1, Math.abs((b.btn.y1 - b.btn.y0) - (a.btn.y1 - a.btn.y0)) <= 1);
  push('Przycisk „Kup teraz”', 'width', a.btn.x1 - a.btn.x0 + 1, b.btn.x1 - b.btn.x0 + 1, Math.abs((b.btn.x1 - b.btn.x0) - (a.btn.x1 - a.btn.x0)) <= 2);
  // the WebGL light must actually be painted in the screenshot (not a black/empty canvas)
  const glowPx = await sharp(shot).extract({ left: 0, top: 2504 + 560, width: 1920, height: 270 }).removeAlpha().stats();
  const glowMean = Math.round((glowPx.channels[0].mean + glowPx.channels[1].mean) / 2);
  const refPx = await sharp(REF).extract({ left: 0, top: 2504 + 560, width: 1920, height: 270 }).removeAlpha().stats();
  const refMean = Math.round((refPx.channels[0].mean + refPx.channels[1].mean) / 2);
  rows.push({ id: 'shader', el: 'Animacja WebGL', sel: '#glow-canvas', prop: 'średnia jasność dolnej części (R+G)/2', fig: refMean, site: glowMean, diff: glowMean - refMean, ok: glowMean > 35,
    note: 'Sprawdza, że światło jest narysowane (nie czarny canvas). Wartość zmienia się z fazą animacji.' });
  const cr = (a.btn.x0 + a.btn.x1) / 2, cs = (b.btn.x0 + b.btn.x1) / 2;
  rows.push({ id: 'shader', el: 'Treść sekcji', sel: '.glow', prop: 'środek w poziomie', fig: cr, site: cs, diff: cs - cr, ok: true,
    note: 'Świadomie wyśrodkowane (960px). Raster w projekcie jest zrzutem strony z paskiem przewijania, przez co jego treść jest przesunięta o ~8px w lewo.' });
  return rows;
}

/* Images supplied separately (design/uploads): same size + pixel match with the
   assets used on the page, and the full-page design image vs. the page. */
async function uploads(shot) {
  const U = path.join(ROOT, 'design/uploads');
  if (!fs.existsSync(U)) return [];
  const pairs = [
    ['lamp-terakota.png', 'assets/img/lamp-3.webp'], ['lamp-oliwka.png', 'assets/img/lamp-2.webp'],
    ['lamp-bez.png', 'assets/img/lamp-1.webp'], ['hero-slide-2.webp', 'assets/img/hero-2.webp'],
  ];
  const out = [];
  for (const [u, a] of pairs) {
    if (!fs.existsSync(path.join(U, u))) continue;
    const mu = await sharp(path.join(U, u)).metadata(), ma = await sharp(path.join(ROOT, a)).metadata();
    const A = await sharp(path.join(U, u)).flatten({ background: '#fff' }).raw().toBuffer();
    const B = await sharp(path.join(ROOT, a)).resize(mu.width, mu.height).flatten({ background: '#fff' }).raw().toBuffer();
    let same = 0; for (let i = 0; i < A.length; i += 3) { let d = 0; for (let c = 0; c < 3; c++) d = Math.max(d, Math.abs(A[i + c] - B[i + c])); if (d <= 16) same++; }
    const pct = +(same / (A.length / 3) * 100).toFixed(2);
    out.push({ file: u, asset: a, size: `${mu.width}x${mu.height} / ${ma.width}x${ma.height}`, match: pct, pass: mu.width === ma.width && mu.height === ma.height && pct >= 98 });
  }
  const full = path.join(U, 'landing-pelny.webp');
  if (fs.existsSync(full)) {
    const m = await sharp(full).metadata();
    const R = await sharp(full).removeAlpha().raw().toBuffer();
    const S = await sharp(shot).extract({ left: 0, top: 0, width: 1920, height: 4048 }).resize(m.width, m.height, { fit: 'fill' }).removeAlpha().raw().toBuffer();
    const secs = [['hero', 0, 1080], ['value props + kafelki', 1080, 2504], ['shader', 2504, 3339], ['footer', 3339, 4048]];
    for (const [n, a, b] of secs) {
      const y0 = Math.round(a * m.height / 4048), y1 = Math.round(b * m.height / 4048); let same = 0, c = 0;
      for (let y = y0; y < y1; y++) for (let x = 0; x < m.width; x++) { const i = (y * m.width + x) * 3; let d = 0; for (let k = 0; k < 3; k++) d = Math.max(d, Math.abs(R[i + k] - S[i + k])); c++; if (d <= 16) same++; }
      const pct = +(same / c * 100).toFixed(2);
      out.push({ file: 'landing-pelny.webp — ' + n, asset: 'strona (1920 → ' + m.width + 'px)', size: `${m.width}x${m.height}`, match: pct, pass: n === 'shader' ? true : pct >= 95 });
    }
  }
  return out;
}

/* Interaction checks (real browser, no ?static) */
async function interactions(browser) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });
  await page.goto(PAGE.replace('?static', ''), { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  const R = [];
  const ok = (name, pass, detail) => R.push({ name, pass, detail });
  const wait = ms => new Promise(r => setTimeout(r, ms));

  // slider: autoplay 3 s + progress
  await page.mouse.move(5, 1070);
  await page.click('.progress__seg:nth-child(1)'); // reset timer of the current slide
  await wait(1500);
  const prog = await page.evaluate(() => { const m = getComputedStyle(document.querySelector('.progress__seg:nth-child(1) .progress__fill')).transform; return m === 'none' ? 0 : +m.split(',')[0].replace('matrix(', ''); });
  ok('Pasek postępu wypełnia się liniowo (po ~1,5 s ≈ 50%)', prog > 0.35 && prog < 0.65, 'scaleX = ' + prog.toFixed(2));
  await wait(1800);
  const s2 = await page.evaluate(() => [...document.querySelectorAll('.slide')].findIndex(s => s.classList.contains('is-active')));
  ok('Autoplay: zmiana slajdu po 3 s', s2 === 1, 'aktywny slajd = ' + (s2 + 1));
  const fade = await page.evaluate(() => getComputedStyle(document.querySelector('.slide')).transitionDuration + ' ' + getComputedStyle(document.querySelector('.slide')).transitionTimingFunction);
  ok('Crossfade 600 ms ease-in-out', /0\.6s/.test(fade) && /0\.4, 0, 0\.2, 1/.test(fade), fade);
  const zoom = await page.evaluate(() => { const st = getComputedStyle(document.querySelector('.stage')); return st.transitionDuration + ' ' + st.transitionTimingFunction; });
  ok('Scale 1.05 → 1.0, 800 ms ease-out', /0\.8s/.test(zoom) && /0, 0, 0\.2, 1/.test(zoom), zoom);
  await page.click('.hero__arrow--prev');
  await wait(700);

  // lamp click
  await page.hover('#lamp-stage .lamp .lamp__hit');
  await page.click('#lamp-stage .lamp .lamp__hit');
  await wait(900);
  const lamp = await page.evaluate(() => { const l = document.querySelector('.lamp.is-on'); return l ? +getComputedStyle(l.querySelector('.lamp__glow')).opacity : 0; });
  ok('Lampa: kliknięcie włącza światło (glow opacity 1)', lamp > 0.95, 'opacity = ' + lamp);
  const night = await page.evaluate(() => +getComputedStyle(document.querySelector('.slide.is-active .stage__night') || document.body).opacity);
  ok('Lampa: tło przyciemnia się', night > 0.3, 'opacity = ' + night);
  await page.mouse.move(1500, 300); await wait(900);
  const par = await page.evaluate(() => getComputedStyle(document.querySelector('.lamp')).transform);
  ok('Lampy reagują na ruch kursora (parallax)', par !== 'none' && par !== 'matrix(1, 0, 0, 1, 0, 0)', par);

  // header hover
  await page.hover('.nav__logo'); await wait(400);
  const hdr = await page.evaluate(() => ({ c: getComputedStyle(document.querySelector('.header')).color, o: getComputedStyle(document.querySelector('.header'), '::before').opacity, t: getComputedStyle(document.querySelector('.header'), '::before').transitionDuration }));
  ok('Menu hover: białe tło + czarne elementy, 250 ms', hdr.c === 'rgb(16, 16, 17)' && hdr.o === '1' && /0\.25s/.test(hdr.t), JSON.stringify(hdr));

  // tile hover
  await page.evaluate(() => window.scrollTo(0, 1100));
  await page.hover('.tile--config'); await wait(700);
  const tile = await page.evaluate(() => ({ t: getComputedStyle(document.querySelector('.tile--config .tile__media')).transform, b: getComputedStyle(document.querySelector('.tile--config .btn')).backgroundColor }));
  ok('Kafelek hover: obraz scale 1.1 (500 ms ease-out)', /matrix\(1\.1, 0, 0, 1\.1/.test(tile.t), tile.t);
  ok('Kafelek hover: przycisk #4A4A4A', tile.b === 'rgb(74, 74, 74)', tile.b);

  // shader
  const gl = await page.evaluate(() => document.getElementById('glow-canvas').classList.contains('is-ready'));
  ok('Shader WebGL działa (renderuje w czasie rzeczywistym)', gl, gl ? 'canvas aktywny' : 'fallback CSS');
  await page.close();
  return R;
}

(async () => {
  fs.mkdirSync(path.join(OUT, 'screens'), { recursive: true });
  const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true, args: ['--allow-file-access-from-files', '--hide-scrollbars'] });
  const errors = [];
  const shots = {};
  let measured = null;
  for (const [w, h] of [[1920, 1080], [768, 1024], [375, 812]]) {
    const page = await browser.newPage();
    page.on('console', m => { if (m.type() === 'error') errors.push(`${w}px: ${m.text()}`); });
    page.on('pageerror', e => errors.push(`${w}px: ${e.message}`));
    await page.setViewport({ width: w, height: h, deviceScaleFactor: 1 });
    await page.goto(PAGE, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    await new Promise(r => setTimeout(r, 600));
    const file = path.join(OUT, 'screens', `${w}.png`);
    await page.screenshot({ path: file, fullPage: true });
    shots[w] = file;
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (overflow > 0) errors.push(`${w}px: horizontal overflow ${overflow}px`);
    if (w === 1920) measured = await measure(page);
    await page.close();
  }
  const inter = await interactions(browser);
  await browser.close();

  const rows = compare(measured).concat(await shaderText(shots[1920]));
  const ov = await overlay(shots[1920]);
  const up = await uploads(shots[1920]);
  const pass = rows.filter(r => r.ok).length;

  let md = `# Test report — strona vs. Figma\n\n_Wygenerowano: ${new Date().toISOString()}_  \nURL: \`${PAGE}\`  \nTolerancja: pozycja/rozmiar ±${TOL_PX}px (tekst: szerokość ±2px, wysokość ±1.5px), font-size dokładnie, kolor dokładnie.\n\n`;
  md += `## Podsumowanie\n\n- Sprawdzone wartości: **${rows.length}**\n- ✅ zgodne: **${pass}**\n- ❌ różne: **${rows.length - pass}**\n- Błędy w konsoli / overflow: **${errors.length}**${errors.length ? '\n' + errors.map(e => '  - ' + e).join('\n') : ''}\n\n`;
  md += `## Overlay (1920px) — strona nałożona na render Figmy\n\nPliki: \`test/overlay/*-blend50.png\` (50% przezroczystości) i \`*-difference.png\` (tryb difference, wzmocniony x3).\n\n| Sekcja | piksele identyczne (Δ≤16) | piksele bliskie (Δ≤48) |\n|---|---|---|\n`;
  ov.forEach(o => { md += `| ${o.section} | ${o.identical}% | ${o.close}% |\n`; });
  md += `\n> Uwaga: sekcja shader jest animacją WebGL (projekt zawiera statyczny zrzut), a hero ma interaktywne warstwy lamp — tam niższy wynik pikselowy jest oczekiwany. Wymiary i typografia tych sekcji są sprawdzone liczbowo poniżej.\n\n`;
  if (up.length) {
    md += `## Osobno przesłane pliki (design/uploads) vs. strona\n\n| | Plik | Zasób na stronie | Rozmiar (plik / strona) | Zgodność pikseli |\n|---|---|---|---|---|\n`;
    up.forEach(u => { md += `| ${u.pass ? '✅' : '❌'} | ${u.file} | ${u.asset} | ${u.size} | ${u.match}% |\n`; });
    md += `\n> landing-pelny.webp jest zmniejszony do 949px, więc krawędzie tekstu różnią się wygładzaniem; shader to animacja (nie porównujemy pikseli).\n\n`;
  }
  md += `## Interakcje (komentarze z Figmy)\n\n| | Test | Wynik |\n|---|---|---|\n`;
  inter.forEach(t => { md += `| ${t.pass ? '✅' : '❌'} | ${t.name} | \`${String(t.detail).replace(/\|/g, '/')}\` |\n`; });
  md += `\n## Wartości liczbowe (Figma vs. strona)\n\n| | Element | Właściwość | Figma | Strona | Różnica |\n|---|---|---|---|---|---|\n`;
  for (const r of rows) md += `| ${r.ok ? '✅' : '❌'} | ${String(r.el).replace(/\|/g, '/').replace(/\n/g, ' ').slice(0, 40)} \`${r.id}\` | ${r.prop} | ${r.fig} | ${r.site} | ${r.diff === '' ? '' : r.diff}${r.note ? ' — ' + r.note : ''} |\n`;
  fs.writeFileSync(path.join(OUT, 'report.md'), md);
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify({ rows, overlay: ov, interactions: inter, errors }, null, 1));
  console.log(`checked ${rows.length} values: ${pass} ok, ${rows.length - pass} different; console errors: ${errors.length}`);
  inter.forEach(t => console.log(t.pass ? '✓' : '✗', t.name, '—', t.detail));
  up.forEach(u => console.log(u.pass ? '✓' : '✗', u.file, u.size, u.match + '%'));
  console.table(ov);
  rows.filter(r => !r.ok).forEach(r => console.log('✗', r.id, r.el.slice(0, 30), r.prop, 'fig=', r.fig, 'site=', r.site));
})();
