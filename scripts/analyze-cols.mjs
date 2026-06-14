import sharp from 'sharp';

const SRC = '2bc0231a-1d44-4a25-882d-d9a8cdff8b07.png';
const { data, info } = await sharp(SRC).greyscale().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;

// For each column, fraction of very-white pixels within row-1 band (y 0..349)
function colWhiteFrac(y0, y1, thr) {
  const out = [];
  for (let x = 0; x < W; x++) {
    let light = 0;
    for (let y = y0; y <= y1; y++) if (data[y * W + x] >= thr) light++;
    out.push(light / (y1 - y0 + 1));
  }
  return out;
}

// gutter columns = high white fraction; find their centers
function gutterCenters(frac, GT) {
  const centers = [];
  let s = -1;
  for (let x = 0; x < W; x++) {
    const gut = frac[x] >= GT;
    if (gut && s === -1) s = x;
    if (!gut && s !== -1) { centers.push(Math.round((s + x - 1) / 2)); s = -1; }
  }
  if (s !== -1) centers.push(Math.round((s + W - 1) / 2));
  return centers;
}

for (const [y0, y1, name] of [[0, 349, 'row1'], [353, 699, 'row2'], [704, 1023, 'row3']]) {
  for (const thr of [245, 248, 250]) {
    for (const GT of [0.6, 0.75, 0.9]) {
      const f = colWhiteFrac(y0, y1, thr);
      const g = gutterCenters(f, GT);
      if (g.length >= 5 && g.length <= 12) console.log(`${name} thr=${thr} GT=${GT} gutters(${g.length}):`, JSON.stringify(g));
    }
  }
}
