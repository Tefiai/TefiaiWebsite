// Generates the share image and favicons from the Tefi logo kit with sharp.
//   node scripts/make-brand-assets.mjs
// Inputs:  public/brand/tefi-mark-*.svg, tefi-logo-black.svg (vector logo, Oct 2026 brand board),
//          public/brand/og-copy.svg (share-image copy, outlined in Cormorant Garamond Italic + DM Sans),
//          public/ui/look-4.jpg (editorial photo)
// Outputs: public/og-image.jpg (1200x630), public/favicon.svg, public/favicon-32.png,
//          public/apple-touch-icon.png (180x180)
import sharp from 'sharp';
import fs from 'fs';

const BLACK = '#0E0E0E', BONE = '#F7F3EC';

const read = (f) => fs.readFileSync(f, 'utf8');
const inner = (svg) => svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const dims = (svg) => svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number);

// ── Favicon / app icon: bone ribbon-T on black (the board's black icon variation) ──
const markSvg = read('public/brand/tefi-mark-white.svg');
const [mW, mH] = dims(markSvg);
const icon = (size, radius) => {
  const pad = size * 0.17, w = size - pad * 2, s = w / mW, h = mH * s;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
  <rect width="${size}" height="${size}" rx="${radius}" fill="${BLACK}"/>
  <g transform="translate(${pad.toFixed(2)} ${((size - h) / 2 + size * 0.012).toFixed(2)}) scale(${s.toFixed(4)})">${inner(markSvg)}</g>
</svg>`;
};
fs.writeFileSync('public/favicon.svg', icon(100, 22).trim() + '\n');
await sharp(Buffer.from(icon(256, 56))).resize(32, 32).png().toFile('public/favicon-32.png');
await sharp(Buffer.from(icon(720, 0))).resize(180, 180).png().toFile('public/apple-touch-icon.png'); // iOS rounds the corners

// ── OG image: bone panel with the stacked logo + tagline | editorial photo ──────────
const W = 1200, H = 630, SPLIT = 600;
const logoSvg = read('public/brand/tefi-logo-black.svg');
const [lW, lH] = dims(logoSvg);
const LOGO_W = 132, ls = LOGO_W / lW;
const panel = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="${SPLIT}" height="${H}" fill="${BONE}"/>
  <g transform="translate(84 110) scale(${ls.toFixed(4)})">${inner(logoSvg)}</g>
  <rect x="${SPLIT}" y="0" width="1" height="${H}" fill="${BLACK}" fill-opacity="0.08"/>
</svg>`;
const photo = await sharp('public/ui/look-4.jpg').resize(W - SPLIT, H, { fit: 'cover', position: 'attention' }).toBuffer();
await sharp({ create: { width: W, height: H, channels: 3, background: BONE } })
  .composite([
    { input: photo, left: SPLIT, top: 0 },
    { input: Buffer.from(panel), left: 0, top: 0 },
    { input: Buffer.from(read('public/brand/og-copy.svg')), left: 0, top: 0 },
  ])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile('public/og-image.jpg');

for (const f of ['public/og-image.jpg', 'public/favicon.svg', 'public/favicon-32.png', 'public/apple-touch-icon.png']) {
  const m = /\.svg$/.test(f) ? null : await sharp(f).metadata();
  console.log(f, m ? `${m.width}x${m.height}` : 'svg', Math.round(fs.statSync(f).size / 1024) + 'KB');
}
