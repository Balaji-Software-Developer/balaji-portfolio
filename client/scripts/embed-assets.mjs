// Embeds every file in /public as a data: URI and writes portfolio.html next to package.json.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, extname, relative } from 'node:path';

const MIME = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.gif': 'image/gif' };
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));

const assets = {};
for (const file of walk('public')) {
  const mime = MIME[extname(file).toLowerCase()];
  if (!mime) continue;
  assets['/' + relative('public', file).split('\\').join('/')] = `data:${mime};base64,${readFileSync(file).toString('base64')}`;
}

let html = readFileSync('dist-single/index.html', 'utf8');
const inject = `<script>window.__ASSETS=${JSON.stringify(assets)};</script>`;
html = html.replace('<head>', '<head>' + inject);
const icon = assets['/assets/icon.svg'];
if (icon) html = html.replace('</head>', `<link rel="icon" href="${icon}"></head>`);
writeFileSync('../portfolio.html', html);
console.log(`portfolio.html written (${(html.length / 1024 / 1024).toFixed(2)} MB, ${Object.keys(assets).length} images embedded)`);
