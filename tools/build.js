// Builds index.html from src/index.template.html:
//  - inlines the tile visuals (exported from the .fig file)
//  - inlines all monochrome icons as an SVG sprite (<symbol> + <use>), so the page
//    works even when opened straight from disk (file://), with no server.
// Usage: node tools/build.js   (no dependencies)
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
let html = fs.readFileSync(path.join(root, 'src/index.template.html'), 'utf8');

const uniq = (svg, prefix) => svg
  .replace(/id="([\w-]+)"/g, `id="${prefix}-$1"`)
  .replace(/url\(#([\w-]+)\)/g, `url(#${prefix}-$1)`);

// 1) tile visuals
html = html.replace(/<!--VISUAL:(\w+)-->/g, (m, name) => {
  const svg = uniq(fs.readFileSync(path.join(root, 'assets/visuals', name + '.svg'), 'utf8'), name);
  return svg.replace('<svg ', '<svg aria-hidden="true" focusable="false" preserveAspectRatio="xMaxYMax meet" ');
});

// 2) icon sprite
const ICONS = { logo: 'logo', angle: 'angle-down', search: 'search', cube: 'cube', user: 'user', basket: 'basket',
  'arrow-l': 'arrow-left', 'arrow-r': 'arrow-right', return: 'return', bookmark: 'bookmark', truck: 'truck',
  pl: 'pl-product', trophy: 'trophy', facebook: 'facebook', instagram: 'instagram', tiktok: 'tiktok',
  youtube: 'youtube', 'logo-footer': 'logo-footer' };
const used = new Set();
html = html.replace(/<(i|span) class="i i--([\w-]+)"><\/\1>/g, (m, tag, name) => {
  if (!ICONS[name]) return m;
  used.add(name);
  return `<svg class="i i--${name}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;
});
const symbols = [...used].map(name => {
  const svg = fs.readFileSync(path.join(root, 'assets/icons', ICONS[name] + '.svg'), 'utf8');
  const vb = svg.match(/viewBox="([^"]+)"/)[1];
  const inner = uniq(svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, ''), 'i-' + name);
  return `<symbol id="i-${name}" viewBox="${vb}">${inner}</symbol>`;
}).join('');
html = html.replace('<body>', `<body>\n<svg width="0" height="0" style="position:absolute" aria-hidden="true">${symbols}</svg>`);

fs.writeFileSync(path.join(root, 'index.html'), html);
console.log('index.html built (' + used.size + ' icons inlined)');
