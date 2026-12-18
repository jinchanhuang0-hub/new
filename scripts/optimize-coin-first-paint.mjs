import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import Beasties from 'beasties';
import sharp from 'sharp';

// Only direct entries to this static ad need the cold-load optimization.
// Keep the shared CSS chunks intact for client navigation and other routes.
const build = path.resolve('.next');
const documentPath = path.join(build, 'server/app/custom-challenge-coins.html');
const html = await readFile(documentPath, 'utf8');
const processor = new Beasties({
  path: build,
  publicPath: '/_next/',
  preload: 'media',
  noscriptFallback: true,
  pruneSource: false,
  logLevel: 'warn',
});
const optimized = await processor.process(html);
const head = optimized.slice(0, optimized.indexOf('</head>'));
if (!head.includes('<style') || !head.includes('media="print"')) {
  throw new Error('Expected inline campaign styles and deferred full stylesheets');
}

// Paint a small version of the actual artwork while the sharp hero downloads.
const preview = await sharp('public/assets/images/coin-campaign/hero-mobile.webp')
  .resize({ width: 150 }).webp({ quality: 45 }).toBuffer();
const previewStyle = `<style>@media(max-width:600px){[data-coin-hero]{background-image:url(data:image/webp;base64,${preview.toString('base64')});background-size:cover;background-position:center}}</style>`;
// Keep a recognizable image visible even on an immediate tab or slide change.
const sources = new Set(Array.from(
  html.matchAll(/data-coin-preview="(\/assets\/images\/coin-campaign\/[\w-]+\.webp)"/g),
  match => match[1],
));
const rules = await Promise.all(Array.from(sources, async src => {
  const thumbnail = await sharp(path.join('public', src))
    .resize({ width: 86, height: 100, fit: 'inside' }).webp({ quality: 40 }).toBuffer();
  return `[data-coin-preview="${src}"]{background-image:url(data:image/webp;base64,${thumbnail.toString('base64')})}`;
}));
// Put below-fold previews after the content so their bytes never delay the hero.
const mediaStyle = `<style>@media(max-width:767px){${rules.join('')}}</style>`;
await writeFile(documentPath, head + previewStyle + html.slice(html.indexOf('</head>')).replace('</body>', mediaStyle + '</body>'));
