// Extracts design values (absolute box, fills, radius, padding, gap, typography)
// for every visible node of the landing frame into design/spec.json.
// usage: node tools/fig/spec.js
const fs = require('fs');
const path = require('path');
const { N, K } = require('./svgx.js');

const ROOT = '1:505'; // "Landingp page" frame, 1920 x 4048
const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
const r2 = v => Math.round(v * 100) / 100;

const out = {};
function walk(id, ax, ay) {
  const n = N[id];
  if (!n || n.visible === false) return;
  const x = id === ROOT ? 0 : ax + n.transform.m02;
  const y = id === ROOT ? 0 : ay + n.transform.m12;
  const fill = (n.fillPaints || []).find(p => p.visible !== false && p.type === 'SOLID');
  const stroke = (n.strokePaints || []).find(p => p.visible !== false && p.type === 'SOLID');
  const s = {
    name: n.name, type: n.type,
    x: r2(x), y: r2(y), w: r2(n.size.x), h: r2(n.size.y),
  };
  if (fill) { s.fill = hex(fill.color); s.fillAlpha = r2((fill.opacity == null ? 1 : fill.opacity) * fill.color.a); }
  if (stroke && n.strokeWeight) { s.stroke = hex(stroke.color); s.strokeWeight = n.strokeWeight; }
  if (n.cornerRadius) s.radius = r2(n.cornerRadius);
  const img = (n.fillPaints || []).find(p => p.visible !== false && p.type === 'IMAGE');
  const flt = img && (img.imageFilters || img.paintFilter);
  if (flt && flt.vibrance) s.saturation = Math.max(0, 1 + flt.vibrance);
  if (n.stackMode) {
    s.layout = n.stackMode;
    s.gap = n.stackSpacing || 0;
    s.padding = [n.stackVerticalPadding || 0, n.stackPaddingRight || 0, n.stackPaddingBottom || 0, n.stackHorizontalPadding || 0];
  }
  if (n.type === 'TEXT') {
    const lh = n.lineHeight || {};
    s.text = n.textData.characters;
    s.fontFamily = n.fontName.family;
    s.fontWeight = /Bold/.test(n.fontName.style) ? 700 : /Medium/.test(n.fontName.style) ? 500 : 400;
    s.fontSize = n.fontSize;
    s.lineHeight = lh.units === 'RAW' ? r2(lh.value * n.fontSize) : lh.units === 'PIXELS' ? lh.value : null;
    s.letterSpacing = n.letterSpacing ? n.letterSpacing.value : 0;
    s.autoResize = n.textAutoResize || 'NONE';
    s.align = n.textAlignHorizontal || 'LEFT';
  }
  out[id] = s;
  (K[id] || []).forEach(c => walk(c, x, y));
}
walk(ROOT, 0, 0);
const file = path.join(__dirname, '../../design/spec.json');
fs.writeFileSync(file, JSON.stringify(out, null, 1));
console.log('spec nodes:', Object.keys(out).length, '->', file);
