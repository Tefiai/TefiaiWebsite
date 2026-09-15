// Generates the share image and favicons from existing official assets with sharp.
//   node scripts/make-brand-assets.mjs
// Outputs: public/og-image.jpg (1200x630), public/favicon.svg, public/favicon-32.png,
//          public/apple-touch-icon.png (180x180)
import sharp from 'sharp';
import fs from 'fs';

const INK = '#211C18', GOLD = '#A8874A', CREAM = '#F4EFE8';

// ── Favicon: gold "T" monogram on ink, rounded square ────────────────────────
const monogram = (size) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}">
  <rect width="100" height="100" rx="22" fill="${INK}"/>
  <rect x="3" y="3" width="94" height="94" rx="19" fill="none" stroke="${GOLD}" stroke-opacity="0.35" stroke-width="1.5"/>
  <text x="50" y="68" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="58" fill="${CREAM}" letter-spacing="1">T</text>
  <circle cx="72" cy="30" r="4" fill="${GOLD}"/>
</svg>`;
fs.writeFileSync('public/favicon.svg', monogram(100).trim());
await sharp(Buffer.from(monogram(64))).png().toFile('public/favicon-32.png');
await sharp(Buffer.from(monogram(360))).resize(180, 180).png().toFile('public/apple-touch-icon.png');

// ── OG image: official closet-scan still, darkened left, wordmark + line ─────
const W = 1200, H = 630;
const photo = await sharp('public/ui/closet-scan.jpg').resize(W, H, { fit: 'cover', position: 'attention' }).toBuffer();
const overlay = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#0F0C09" stop-opacity="0.92"/>
      <stop offset="0.55" stop-color="#0F0C09" stop-opacity="0.62"/>
      <stop offset="1" stop-color="#0F0C09" stop-opacity="0.18"/>
    </linearGradient>
    <linearGradient id="b" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stop-color="#0F0C09" stop-opacity="0.7"/>
      <stop offset="0.45" stop-color="#0F0C09" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect width="${W}" height="${H}" fill="url(#b)"/>
  <text x="80" y="150" font-family="Georgia, 'Times New Roman', serif" font-size="30" letter-spacing="9" fill="${CREAM}">AGENT TEFI</text>
  <text x="80" y="186" font-family="'DM Sans', Arial, sans-serif" font-size="14" letter-spacing="6" fill="${GOLD}">PERSONAL IMAGE INTELLIGENCE</text>
  <text x="80" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="74" fill="${CREAM}">Your closet,</text>
  <text x="80" y="412" font-family="Georgia, 'Times New Roman', serif" font-size="74" font-style="italic" fill="#E8D4A8">understood by AI.</text>
  <text x="80" y="480" font-family="'DM Sans', Arial, sans-serif" font-size="22" fill="${CREAM}" fill-opacity="0.82">Colour analysis · Style avatar · Closet scanner · AI image consultant</text>
  <rect x="80" y="538" width="330" height="46" rx="23" fill="${CREAM}"/>
  <text x="245" y="568" text-anchor="middle" font-family="'DM Sans', Arial, sans-serif" font-size="15" letter-spacing="3" font-weight="600" fill="${INK}">JOIN THE WAITLIST</text>
  <text x="${W - 80}" y="${H - 44}" text-anchor="end" font-family="'DM Sans', Arial, sans-serif" font-size="16" letter-spacing="2" fill="${CREAM}" fill-opacity="0.7">agenttefi.com</text>
</svg>`;
await sharp(photo).composite([{ input: Buffer.from(overlay) }]).jpeg({ quality: 86, mozjpeg: true }).toFile('public/og-image.jpg');

for (const f of ['public/og-image.jpg', 'public/favicon.svg', 'public/favicon-32.png', 'public/apple-touch-icon.png']) {
  const m = /\.svg$/.test(f) ? null : await sharp(f).metadata();
  console.log(f, m ? `${m.width}x${m.height}` : 'svg', Math.round(fs.statSync(f).size / 1024) + 'KB');
}
