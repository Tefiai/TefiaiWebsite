// Curated image library for the AgentTefi teaser.
// People imagery = brand model tiles cut from the contact sheet (public/models).
// Texture / product / palette shots reuse the original project media.
const M = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942';
const ML = '/models';

// ── Brand models (cut from contact sheet 2bc0231a; m12 is a label legend, omitted) ──
export const PEOPLE = {
  heroWhiteBlazer: `${ML}/m11.png`,
  beigeBlazer: `${ML}/m13.png`,
  tanSuitShades: `${ML}/m14.png`,
  creamSuit: `${ML}/m15.png`,
  blackSlip: `${ML}/m16.png`,
  whiteShirtJeans: `${ML}/m17.png`,
  blackCoat: `${ML}/m18.png`,
  creamDuster: `${ML}/m21.png`,
  blushMaxi: `${ML}/m22.png`,
  blackPantsuit: `${ML}/m23.png`,
  blackBag: `${ML}/m24.png`,
  blackEvening: `${ML}/m25.png`,
  blackHalter: `${ML}/m26.png`,
  tanWideleg: `${ML}/m27.png`,
  trench: `${ML}/m28.png`,
  beautyHeadshot: `${ML}/m31.png`,
  mauveBlazer: `${ML}/m32.png`,
  whiteCamiShades: `${ML}/m33.png`,
  offShoulderKnit: `${ML}/m34.png`,
  whiteShirtClassic: `${ML}/m35.png`,
  blackHandHair: `${ML}/m36.png`,
  blushPleated: `${ML}/m37.png`,
  blackBlazerShades: `${ML}/m38.png`,
};

export const IMG = {
  // Portraits / editorial → now the cut brand models
  heroPortrait: PEOPLE.heroWhiteBlazer,
  ctaPortrait: PEOPLE.mauveBlazer,
  firstImpression: PEOPLE.tanSuitShades,
  capsule: PEOPLE.whiteShirtClassic,
  coupleStyling: PEOPLE.blackEvening,
  morningWoman: PEOPLE.creamDuster,
  laughingDressed: PEOPLE.blushPleated,
  mirror: PEOPLE.creamSuit,
  closetWoman: PEOPLE.offShoulderKnit,
  coffeeOutfit: PEOPLE.whiteShirtJeans,
  streetFashion: PEOPLE.whiteCamiShades,
  editorialB203: PEOPLE.blackBag,
  editorialB209: PEOPLE.blackBlazerShades,
  wrongColors: PEOPLE.beigeBlazer,

  // Color / palette / texture (kept from project media)
  colorDraping: `${M}/296d0f32c_b4_01_color_draping.jpg`,
  paletteWinter: `${M}/4c2e11010_b2_02_color_palette_winter.jpg`,
  pigment: `${M}/5e38b01c2_a60c3bcb-9f4a-456a-89bc-7cd329b1460f.png`,
  flatlay: `${M}/ba2192bf3_image_08_clothes_flatlay.png`,

  // Try-on / trends / product / closet context
  tryOn: PEOPLE.tanWideleg,
  quietLuxury: `${M}/26e8d18a9_trends_01_quiet_luxury.jpg`,
  trendBoard: `${M}/c7b09e012_trends_02_six_trends_board.jpg`,
  scannerUI: `${M}/2006227e4_image_scanner_ui.png`,
  phoneMockup: `${M}/95be0de57_image_02_phone_mockup.png`,
  overwhelmed: `${M}/e943a6fdc_b6_09_sitting_floor_overwhelmed.jpg`,
  nothingToWear: `${M}/781378af3_b5_05_closet_full_nothing_wear.jpg`,
  collageA: `${M}/94f95d36e_49ad9554-a54e-4bcc-b703-4e7490b96d14.png`,
  collageB: `${M}/a20170785_49ad9554-a54e-4bcc-b703-4e7490b96d14.png`,
};

// Design tokens shared across the v2 landing
export const C = {
  cream: '#F4EFE8',
  creamDeep: '#EDE6DB',
  ink: '#211C18',
  charcoal: '#17140F',
  charcoalSoft: '#211D17',
  gold: '#A8874A',
  tan: '#B89A6B',
  taupe: '#8C7B6B',
  blush: '#E7D3CB',
  blushDeep: '#DDC3B8',
};
