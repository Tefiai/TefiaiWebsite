import sharp from 'sharp';

const SRC = '2bc0231a-1d44-4a25-882d-d9a8cdff8b07.png';
const img = sharp(SRC);
const { width, height } = await img.metadata();
const { data, info } = await img.greyscale().raw().toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;

// fraction of "light" pixels (>=235) per column and per row
const colLight = new Array(W).fill(0);
const rowLight = new Array(H).fill(0);
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    if (data[y * W + x] >= 235) { colLight[x]++; rowLight[y]++; }
  }
}
const colFrac = colLight.map((c) => c / H);
const rowFrac = rowLight.map((r) => r / W);

// A gutter line = fraction light above threshold
const GT = 0.92;
function bands(frac, n) {
  // returns content bands [start,end] where frac < GT
  const bands = [];
  let s = -1;
  for (let i = 0; i < n; i++) {
    const content = frac[i] < GT;
    if (content && s === -1) s = i;
    if (!content && s !== -1) { bands.push([s, i - 1]); s = -1; }
  }
  if (s !== -1) bands.push([s, n - 1]);
  // merge tiny gaps & drop tiny bands
  return bands.filter(([a, b]) => b - a > 20);
}

console.log('image', W, 'x', H);
console.log('COLUMN bands:', JSON.stringify(bands(colFrac, W)));
console.log('ROW bands:', JSON.stringify(bands(rowFrac, H)));
