// ── Mock data for the AgentTefi product UI ───────────────────────────────
import { IMG, PEOPLE } from '@/lib/v2assets';

export const STYLE_AVATARS = [
  {
    name: 'Minimal Luxury',
    description: 'Elevated, refined, timeless staples with modern sophistication.',
    palette: ['#F4EEE5', '#C8A98A', '#6F5A45', '#111111'],
    img: PEOPLE.creamSuit,
  },
  {
    name: 'Soft Feminine',
    description: 'Romantic, elegant silhouettes with delicate details.',
    palette: ['#F1D6D0', '#E7C3B5', '#C8A98A', '#FFF8F0'],
    img: PEOPLE.blushPleated,
  },
  {
    name: 'Modern Classic',
    description: 'Polished, confident, clean lines, and enduring style.',
    palette: ['#F8F3EA', '#B79A7A', '#3A332D', '#111111'],
    img: PEOPLE.whiteShirtClassic,
  },
  {
    name: 'Street Chic',
    description: 'Bold, edgy, cool, trend-forward with urban attitude.',
    palette: ['#111111', '#FFFFFF', '#B08A6A', '#6E6E6E'],
    img: PEOPLE.whiteCamiShades,
  },
  {
    name: 'Corporate Elegant',
    description: 'Structured, powerful, polished and refined.',
    palette: ['#F8F3EA', '#D6BFA8', '#332820', '#000000'],
    img: PEOPLE.tanWideleg,
  },
  {
    name: 'Resort Muse',
    description: 'Relaxed luxury, warm neutrals, vacation-ready elegance.',
    palette: ['#FFF7E8', '#D9B88F', '#A8754F', '#6B4E3D'],
    img: PEOPLE.offShoulderKnit,
  },
];

export const AVATAR_TYPES = [
  'Minimal Luxury', 'Soft Feminine', 'Old Money', 'Street Chic', 'Corporate Elegant',
  'Resort Muse', 'Romantic Classic', 'Clean Girl', 'Creative Director', 'Elevated Casual',
];

export const TRENDS = [
  { name: 'Quiet Luxury 2.0', match: 92, description: 'Refined pieces, neutral tones, elevated simplicity.', how: 'Pair a camel coat with ivory knitwear and tailored trousers.', img: PEOPLE.creamDuster },
  { name: 'Soft Power Tailoring', match: 88, description: 'Sharp silhouettes with feminine elegance.', how: 'A structured blazer over a silk slip, cinched at the waist.', img: PEOPLE.tanSuitShades },
  { name: 'Mocha Mousse', match: 81, description: 'Warm brown tones that feel expensive and wearable.', how: 'Tonal espresso-to-caramel layering, head to toe.', img: PEOPLE.mauveBlazer },
  { name: 'Elevated Basics', match: 86, description: 'Better versions of everyday essentials.', how: 'A pristine white tee, wide denim, and a gold cuff.', img: PEOPLE.whiteShirtJeans },
  { name: 'Statement Bags', match: 74, description: 'Accessories that transform simple outfits.', how: 'Let a sculptural bag anchor an all-neutral look.', img: PEOPLE.blackBag },
  { name: 'Resort Minimalism', match: 79, description: 'Clean vacation-ready silhouettes with timeless elegance.', how: 'Linen sets in sand and cream with leather sandals.', img: PEOPLE.offShoulderKnit },
];

export const TRENDS_FOR_YOU = ['Quiet Luxury', 'Soft Tailoring', 'Warm Neutrals'];
export const TRENDS_AVOID = ['Neon Streetwear', 'Harsh Metallics', 'Overly Oversized Shapes'];

export const COLOR_ANALYSIS = {
  skinTone: 'Medium',
  undertone: 'Warm Neutral',
  contrast: 'Medium',
  season: 'Soft Autumn',
  matchScore: 92,
  bestNeutrals: ['#F4EEE5', '#EDE3D2', '#C8A98A', '#8A6A4F', '#5A4636', '#3A332D'],
  powerColors: ['#7A3E2D', '#B85C38', '#A67C52', '#3F4A36', '#7E2B36', '#9C6B2E'],
  softColors: ['#E8CFC2', '#D9B7A8', '#B8A58A', '#A5A58D', '#C9B7D0'],
  eveningColors: ['#111111', '#3A332D', '#5A1F2B', '#2C3A2E', '#E6CFA8'],
  avoidColors: ['#BFD7EA', '#F4F4F4', '#FF69B4', '#9AA7B0'],
};

export const COLOR_INTEL = {
  metals: ['Gold', 'Rose Gold', 'Champagne'],
  lips: ['Warm Nude', 'Rose Brown', 'Terracotta'],
  blush: ['Peach', 'Soft Rose', 'Warm Coral'],
  hair: ['Soft Brunette', 'Caramel', 'Chestnut'],
};

export const DASHBOARD_METRICS = {
  colorMatchScore: 92,
  trendMatch: 78,
  outfitConfidence: 88,
  wardrobeItems: 432,
  outfitCombinations: 128,
  closetGaps: 12,
  costPerWear: '$1.32',
  styleScore: 92,
};

export const STYLE_DNA = {
  primary: 'Minimal Luxury',
  secondary: 'Modern Classic',
  accent: 'Soft Feminine',
  confidence: 92,
  silhouettes: ['Tailored', 'Structured', 'Clean lines'],
  colors: ['#F4EEE5', '#C8A98A', '#5A4636', '#111111'],
  keywords: ['Elegant', 'Timeless', 'Refined', 'Polished'],
};

export const WARDROBE_CATEGORIES = [
  { name: 'Tops', pct: 36 },
  { name: 'Bottoms', pct: 25 },
  { name: 'Dresses', pct: 16 },
  { name: 'Outerwear', pct: 10 },
  { name: 'Shoes', pct: 8 },
  { name: 'Bags', pct: 5 },
];

export const CLOSET_GAPS = [
  'You are missing a neutral blazer.',
  'You need a soft ivory blouse.',
  'You have too many black tops.',
  'This beige trouser would create 14 new outfits.',
];

export const TRYON_LOOKS = [
  // Official editorial photography (HD)
  { name: 'The Mirror Moment', img: '/ui/tryon-1.jpg' },
  { name: 'Three Ways to Wear It', img: '/ui/tryon-2.jpg' },
  { name: 'Virtual Try-On', img: '/ui/tryon-3.jpg' },
  { name: 'First Impression Power', img: '/ui/tryon-4.jpg' },
];

export const PRICING_PLANS = [
  {
    name: 'Free', price: '$0', cadence: '/month', highlight: false,
    features: ['Basic style quiz', 'Limited color preview', '3 outfit recommendations', 'Basic trend feed'],
    cta: 'Get Started',
  },
  {
    name: 'Premium', price: '$29', cadence: '/month', highlight: true,
    features: ['Full color analysis', 'Style avatar', 'Virtual try-on', 'Wardrobe dashboard', 'Daily outfit recommendations', 'Trend match score', 'Shopping intelligence'],
    cta: 'Start Premium',
  },
  {
    name: 'Concierge', price: '$79', cadence: '/month', highlight: false,
    features: ['Everything in Premium', 'Human stylist review', 'Event styling', 'Travel packing', 'Monthly image report', 'Private style direction'],
    cta: 'Start Concierge',
  },
];

// Trilingual pricing (single source for the Pricing page + home PricingSection)
export const PRICING_PLANS_I18N = {
  en: [
    { name: 'Free', price: '$0', cadence: '/month', highlight: false, cta: 'Get Started', popular: 'Most Popular',
      features: ['Basic style quiz', 'Limited color preview', '3 outfit recommendations', 'Basic trend feed'] },
    { name: 'Premium', price: '$29', cadence: '/month', highlight: true, cta: 'Start Premium', popular: 'Most Popular',
      features: ['Full color analysis', 'Style avatar', 'Virtual try-on', 'Wardrobe dashboard', 'Daily outfit recommendations', 'Trend match score', 'Shopping intelligence'] },
    { name: 'Concierge', price: '$79', cadence: '/month', highlight: false, cta: 'Start Concierge', popular: 'Most Popular',
      features: ['Everything in Premium', 'Human stylist review', 'Event styling', 'Travel packing', 'Monthly image report', 'Private style direction'] },
  ],
  es: [
    { name: 'Gratis', price: '$0', cadence: '/mes', highlight: false, cta: 'Empezar', popular: 'Más Popular',
      features: ['Quiz de estilo básico', 'Vista previa de color limitada', '3 recomendaciones de outfit', 'Feed de tendencias básico'] },
    { name: 'Premium', price: '$29', cadence: '/mes', highlight: true, cta: 'Empezar Premium', popular: 'Más Popular',
      features: ['Análisis de color completo', 'Avatar de estilo', 'Prueba virtual', 'Panel de guardarropa', 'Recomendaciones diarias de outfit', 'Puntaje de tendencia', 'Inteligencia de compras'] },
    { name: 'Concierge', price: '$79', cadence: '/mes', highlight: false, cta: 'Empezar Concierge', popular: 'Más Popular',
      features: ['Todo lo de Premium', 'Revisión de estilista humano', 'Estilo para eventos', 'Maleta de viaje', 'Reporte de imagen mensual', 'Dirección de estilo privada'] },
  ],
  pt: [
    { name: 'Grátis', price: '$0', cadence: '/mês', highlight: false, cta: 'Começar', popular: 'Mais Popular',
      features: ['Quiz de estilo básico', 'Prévia de cor limitada', '3 recomendações de look', 'Feed de tendências básico'] },
    { name: 'Premium', price: '$29', cadence: '/mês', highlight: true, cta: 'Começar Premium', popular: 'Mais Popular',
      features: ['Análise de cor completa', 'Avatar de estilo', 'Prova virtual', 'Painel de guarda-roupa', 'Recomendações diárias de look', 'Pontuação de tendência', 'Inteligência de compras'] },
    { name: 'Concierge', price: '$79', cadence: '/mês', highlight: false, cta: 'Começar Concierge', popular: 'Mais Popular',
      features: ['Tudo do Premium', 'Revisão de estilista humano', 'Estilo para eventos', 'Mala de viagem', 'Relatório de imagem mensal', 'Direção de estilo privada'] },
  ],
};

export const TODAYS_LOOK = {
  items: ['Cream blazer', 'Silk camisole', 'Wide-leg trousers', 'Gold hoops', 'Black structured bag'],
  why: [
    'Matches your warm-neutral undertone.',
    'Fits your Minimal Luxury style avatar.',
    'Flatters your body shape.',
    'Right for your dinner event.',
    'Uses pieces already in your closet.',
  ],
  img: PEOPLE.tanSuitShades,
};

export const RECOMMENDED = [
  { title: 'Curated Outfits', desc: 'New looks chosen just for you.', img: PEOPLE.creamSuit },
  { title: 'Suggested Purchases', desc: 'Pieces that elevate your wardrobe.', img: IMG.flatlay },
  { title: 'Before / After', desc: 'See your style transformation.', img: PEOPLE.whiteShirtClassic },
];

export const DASHBOARD_EVENTS = [
  { title: 'Dinner Party', date: 'May 24 · 7:00 PM' },
  { title: 'Client Meeting', date: 'May 27 · 9:30 AM' },
  { title: 'Weekend Brunch', date: 'May 31 · 11:00 AM' },
];

// ── Closet Scanner ───────────────────────────────────────────────────────
export const SCAN_STEPS = [
  { n: '01', title: 'Snap or upload', desc: 'Photograph your closet or drop in a few shots — one piece or a full rail.' },
  { n: '02', title: 'AI recognizes & tags', desc: 'Every piece is identified and tagged by color, fabric, category, fit, and season.' },
  { n: '03', title: 'Organizes your closet', desc: 'A clean, searchable digital wardrobe — no manual tagging, no spreadsheets.' },
  { n: '04', title: 'Builds your outfits', desc: 'AI assembles real outfits from what you own and flags the gaps worth filling.' },
];

export const SCANNED_ITEMS = [
  { img: PEOPLE.tanSuitShades, name: 'Tailored Wool Blazer', tags: ['Camel', 'Wool', 'Outerwear', 'All-season'] },
  { img: PEOPLE.whiteShirtClassic, name: 'Silk Camisole', tags: ['Ivory', 'Silk', 'Top', 'Year-round'] },
  { img: IMG.flatlay, name: 'Wide-Leg Trousers', tags: ['Espresso', 'Crepe', 'Bottom', 'Tailored'] },
  { img: PEOPLE.trench, name: 'Belted Trench', tags: ['Sand', 'Cotton', 'Outerwear', 'Trans-seasonal'] },
];

export const GENERATED_OUTFITS = [
  { img: PEOPLE.creamSuit, name: 'Boardroom', pieces: 6 },
  { img: PEOPLE.blushPleated, name: 'Dinner Date', pieces: 4 },
  { img: PEOPLE.whiteShirtJeans, name: 'Off-Duty', pieces: 5 },
  { img: PEOPLE.blackEvening, name: 'Evening', pieces: 3 },
];

// ── Marketplace ──────────────────────────────────────────────────────────
export const MARKET_BRANDS = ['THE ROW', 'TOTÊME', 'KHAITE', 'COS', 'ARKET', 'SÉZANE', 'MASSIMO DUTTI'];

export const MARKET_PRODUCTS = [
  // Real product photography (sliced from the official garment-rail shot)
  { img: '/ui/product-trouser.jpg', name: 'Pleated Wide Trouser', brand: 'Totême', price: '$320', match: 96, why: 'Completes 14 outfits' },
  { img: '/ui/product-shirt.jpg', name: 'Silk Poplin Shirt', brand: 'COS', price: '$110', match: 94, why: 'Matches your palette' },
  { img: '/ui/product-coat.jpg', name: 'Longline Wool Coat', brand: 'The Row', price: '$540', match: 92, why: 'Your missing neutral layer' },
  { img: '/ui/product-dress.jpg', name: 'Draped Evening Dress', brand: 'Khaite', price: '$420', match: 89, why: 'Your evening gap' },
  { img: PEOPLE.blushMaxi, name: 'Bias Slip Dress', brand: 'Sézanne', price: '$180', match: 87, why: 'Soft Autumn evening' },
  { img: PEOPLE.offShoulderKnit, name: 'Merino Knit', brand: 'Arket', price: '$95', match: 85, why: 'Warm-neutral basic' },
];

export const MARKET_GAPS = [
  { label: 'A neutral blazer', unlocks: '12 new outfits' },
  { label: 'A soft ivory blouse', unlocks: '9 new outfits' },
  { label: 'Tailored trousers', unlocks: '14 new outfits' },
];
