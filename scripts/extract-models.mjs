import sharp from 'sharp';
import fs from 'fs';

const SRC = '2bc0231a-1d44-4a25-882d-d9a8cdff8b07.png';
const OUT = 'public/models';
fs.mkdirSync(OUT, { recursive: true });

const W = 1536;
const ROWS = [[0, 349], [353, 699], [704, 1023]];
const COLS = 8;
const INSET = 6;

const tiles = [];
for (let r = 0; r < ROWS.length; r++) {
  const [y0, y1] = ROWS[r];
  const top = y0 + INSET;
  const h = (y1 - y0 + 1) - INSET * 2;
  for (let c = 0; c < COLS; c++) {
    const x0 = Math.round((c * W) / COLS) + INSET;
    const x1 = Math.round(((c + 1) * W) / COLS) - INSET;
    const w = x1 - x0;
    const id = `m${r + 1}${c + 1}`;
    const file = `${OUT}/${id}.png`;
    await sharp(SRC)
      .extract({ left: x0, top, width: w, height: h })
      .trim({ background: '#ffffff', threshold: 14 })
      .png()
      .toFile(file);
    tiles.push({ id, file });
  }
}

// Build a labeled montage (6 cols) to verify cuts
const COLM = 8, TW = 175, TH = 300, PAD = 8, LBL = 22;
const cellW = TW + PAD * 2, cellH = TH + PAD * 2 + LBL;
const rowsM = Math.ceil(tiles.length / COLM);
const composites = [];
for (let i = 0; i < tiles.length; i++) {
  const cx = (i % COLM) * cellW + PAD;
  const cy = Math.floor(i / COLM) * cellH + PAD;
  const buf = await sharp(tiles[i].file).resize(TW, TH, { fit: 'cover' }).png().toBuffer();
  composites.push({ input: buf, left: cx, top: cy });
  const label = Buffer.from(`<svg width="${TW}" height="${LBL}"><text x="2" y="13" font-family="sans-serif" font-size="13" fill="black">${tiles[i].id}</text></svg>`);
  composites.push({ input: label, left: cx, top: cy + TH + 2 });
}
await sharp({ create: { width: COLM * cellW, height: rowsM * cellH, channels: 3, background: '#ffffff' } })
  .composite(composites).png().toFile('scripts/montage.png');

console.log('extracted', tiles.length, 'tiles to', OUT);
console.log('ids:', tiles.map(t => t.id).join(' '));
