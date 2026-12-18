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
// Preserve the original body, including Next's hydration payload, byte for byte.
await writeFile(documentPath, head + previewStyle + html.slice(html.indexOf('</head>')));
