// Tefi web v4 — copy + links for the home page and site chrome (tefi.app laptop mockup, Dec 2026).
// English is the mockup's copy verbatim; Spanish and Portuguese are faithful translations.

// ── Links ───────────────────────────────────────────────────────────
// Auth lives in the app for now: Sign up = the working early-access flow (/onboarding,
// which writes the lead to Base44), Log in = a short page pointing members to the app.
// Point either at the real app's auth with VITE_SIGNUP_URL / VITE_LOGIN_URL.
const SIGNUP_URL = import.meta.env.VITE_SIGNUP_URL || '/onboarding';
const LOGIN_URL = import.meta.env.VITE_LOGIN_URL || '/login';

function withParams(base, params) {
  const q = new URLSearchParams(Object.entries(params).filter(([, v]) => v != null && v !== '')).toString();
  return q ? `${base}${base.includes('?') ? '&' : '?'}${q}` : base;
}
export const signupHref = (source, extra = {}) => withParams(SIGNUP_URL, { source, ...extra });
export const loginHref = (source) => withParams(LOGIN_URL, { source });
export const isExternal = (href) => /^https?:\/\//.test(href);

// ── Chapters of the 90-second app tour (laptop mockup v2). `screen` is the app screen it opens on.
export const TOUR_TOTAL = 90;
export const CHAPTERS = [
  { start: 0, screen: '/ui/app/ask.webp' },
  { start: 24, screen: '/ui/app/color.webp' },
  { start: 48, screen: '/ui/app/avatar.webp' },
  { start: 70, screen: '/ui/app/closet.webp' },
];

// ── Plans (single source for home + /pricing). Premium → Plus → Free, Plus highlighted.
export const PLANS = {
  en: [
    { id: 'premium', name: 'Premium', price: '$9.99', period: '/ month', srPrice: '9 dollars 99 per month', cta: 'Go Premium',
      features: ['Everything in Plus', 'Unlimited fitting room', 'Inner Circle voting', 'Personal shopping picks'] },
    { id: 'plus', name: 'Plus', price: '$4.99', period: '/ month', srPrice: '4 dollars 99 per month', cta: 'Try Plus free for 7 days', badge: 'Most popular', highlighted: true, trialDays: 7,
      features: ['Everything in Free', 'Unlimited closet + chats', 'Avatar try-on', 'Trip planner'] },
    { id: 'free', name: 'Free', price: '$0', period: 'forever', srPrice: 'free forever', cta: 'Start free',
      features: ['Free color analysis', 'Closet up to 30 pieces', '5 Tefi chats a day', 'Your avatar'] },
  ],
  es: [
    { id: 'premium', name: 'Premium', price: '$9.99', period: '/ mes', srPrice: '9 dólares con 99 al mes', cta: 'Ir a Premium',
      features: ['Todo lo de Plus', 'Probador ilimitado', 'Votos del Inner Circle', 'Selección de compras personal'] },
    { id: 'plus', name: 'Plus', price: '$4.99', period: '/ mes', srPrice: '4 dólares con 99 al mes', cta: 'Prueba Plus gratis 7 días', badge: 'Más popular', highlighted: true, trialDays: 7,
      features: ['Todo lo de Free', 'Clóset y chats ilimitados', 'Prueba con tu avatar', 'Planificador de viajes'] },
    { id: 'free', name: 'Free', price: '$0', period: 'para siempre', srPrice: 'gratis para siempre', cta: 'Empieza gratis',
      features: ['Análisis de color gratis', 'Clóset de hasta 30 prendas', '5 chats con Tefi al día', 'Tu avatar'] },
  ],
  pt: [
    { id: 'premium', name: 'Premium', price: '$9.99', period: '/ mês', srPrice: '9 dólares e 99 por mês', cta: 'Assinar Premium',
      features: ['Tudo do Plus', 'Provador ilimitado', 'Votos do Inner Circle', 'Seleção de compras pessoal'] },
    { id: 'plus', name: 'Plus', price: '$4.99', period: '/ mês', srPrice: '4 dólares e 99 por mês', cta: 'Teste o Plus grátis por 7 dias', badge: 'Mais popular', highlighted: true, trialDays: 7,
      features: ['Tudo do Free', 'Closet e chats ilimitados', 'Prova com seu avatar', 'Planejador de viagens'] },
    { id: 'free', name: 'Free', price: '$0', period: 'para sempre', srPrice: 'grátis para sempre', cta: 'Comece grátis',
      features: ['Análise de cor grátis', 'Closet de até 30 peças', '5 chats com a Tefi por dia', 'Seu avatar'] },
  ],
};

// ── Page copy ───────────────────────────────────────────────────────
export const COPY = {
  en: {
    nav: { how: 'How it works', color: 'Free color analysis', pricing: 'Pricing', login: 'Log in', signup: 'Sign up', menu: 'Menu', close: 'Close menu', skip: 'Skip to main content', home: 'Tefi home' },
    hero: {
      eyebrow: 'Your closet, full of possibilities',
      title: 'Ask Tefi *what to wear.*',
      sub: 'Your AI stylist, built from your own closet. Try it now, no account needed.',
      signup: 'Sign up free', login: 'Log in',
      film: 'Style, connected beautifully.',
      filmLabel: 'The Tefi film', filmName: 'The Tefi film, 15 seconds, no sound', play: 'Play the film', pause: 'Pause the film', fullscreen: 'Full screen',
      seasonCard: 'Your season', seasonName: 'Warm Autumn',
    },
    chat: {
      label: 'Message Tefi', placeholder: 'Ask Tefi anything…', send: 'Send', mic: 'Speak to Tefi', stop: 'Stop recording', listening: 'Listening…',
      log: 'Conversation with Tefi',
      sample: [
        { role: 'user', content: 'Dinner at 8 tonight and it might rain. What do I wear?' },
        { role: 'assistant', content: 'Your field jacket with the red leather skirt. Swap the sandals for loafers, the streets will be wet.' },
      ],
      chips: ['Plan a trip', 'Office look', 'First date', "What's trending?"],
      note: 'Sample replies. Sign up and Tefi styles from your own closet.',
      limit: 'Sign up free to keep chatting and use your own closet.',
      limitCta: 'Sign up free',
      error: 'Something went wrong. Try again.', retry: 'Retry',
      replies: {
        trip: 'Pack a capsule: one neutral blazer, two knits, wide-leg trousers, a slip skirt and white sneakers. Twelve outfits from nine pieces, all in your carry-on.',
        office: 'Camel blazer over a cream knit, straight dark trousers and pointed flats. Add small gold hoops. Polished, never stiff.',
        date: 'Your black slip dress with a cropped leather jacket and a low heel. Keep the jewelry to one piece so the look feels easy.',
        trend: 'Quiet tailoring is everywhere right now: soft-shouldered blazers, wide-leg trousers and tonal layering in taupe, ivory and chocolate.',
        rain: 'A trench in a mid-tone, dark straight jeans and leather loafers or ankle boots. Skip suede today.',
        cold: 'Layer a fine merino under a wool coat, wide trousers and leather boots. Ivory and camel keep it warm-looking and light.',
        hot: 'Linen everything: a relaxed shirt, a midi skirt or loose trousers and flat sandals. Light colors, one woven bag.',
        wedding: 'A bias-cut midi dress in a deep jewel tone, a sleek heel and a structured clutch. Avoid white and anything too bright for daytime.',
        interview: 'Navy or charcoal suit, a crisp white shirt and clean leather shoes. One quiet watch. Confident, not loud.',
        color: 'Your color season shapes everything. Take the free color analysis and I will only suggest the shades that light you up.',
        default: 'Love that. Start with one piece you already trust, then build around its color: a neutral base, one texture and a single accent. Sign up and I will pull the exact pieces from your closet.',
      },
      keywords: {
        trip: ['trip', 'travel', 'vacation', 'pack', 'beach', 'flight'],
        office: ['office', 'work', 'meeting', 'business'],
        date: ['date', 'romantic', 'dinner date'],
        trend: ['trend', 'trending', 'fashion now', 'in style'],
        rain: ['rain', 'raining', 'wet', 'storm'],
        cold: ['cold', 'winter', 'snow', 'freezing'],
        hot: ['hot', 'summer', 'heat', 'warm weather'],
        wedding: ['wedding', 'gala', 'party', 'event'],
        interview: ['interview', 'job'],
        color: ['color', 'colour', 'season', 'skin', 'undertone'],
      },
    },
    how: {
      eyebrow: 'See it in action', title: 'Watch Tefi style *a real week.*',
      sub1: 'A 90-second tour of the app.', sub2: 'Pick a chapter or watch it all.',
      label: 'App demo', chapter: 'Chapter', play: 'Play', pause: 'Pause', fullscreen: 'Full screen', exitFullscreen: 'Exit full screen',
      cc: 'Captions', seek: 'Seek', videoName: 'Tefi app demo', noSound: 'This tour has no sound yet',
      tour: {
        ask: ["What's trending for a dinner tonight?", 'Quiet tailoring. Your khaki wide-leg trousers with the ivory top fit right in.'],
        season: 'Your color season', care: 'Use with care', match: '97% match', looks: '31 looks this week',
        swatches: ['Camel', 'Terracotta', 'Wine', 'Olive', 'Ivory', 'Mustard', 'Espresso', 'Teal'],
      },
      error: "Video couldn't load.", retry: 'Retry',
      chapters: [
        { title: 'Ask Tefi', desc: 'Chat or talk, get a look in seconds.', caption: 'Ask Tefi anything. A full look, styled from your closet, in seconds.' },
        { title: 'Color analysis', desc: 'One selfie, your season.', caption: 'One selfie. Tefi reads your undertone, eyes and hair, and finds your season.' },
        { title: 'Your avatar', desc: 'Try looks on a realistic you.', caption: 'Try every look on a realistic avatar of you before you get dressed.' },
        { title: 'Mix your closet', desc: 'New combos, same closet.', caption: 'Scan your closet once. Tefi finds the combinations you never tried.' },
      ],
    },
    color: {
      badge: 'Unlocked for you · $0',
      title: 'Unlock *your colors.*',
      body: "One selfie, 30 seconds, and Tefi reveals the season you were born with and the colors that make you glow. No card, no catch. It's yours to keep.",
      perks: ['Your season, 1 of 12', 'Your best-colors palette', 'Colors to use with care', 'Saved to your profile'],
      cta: 'Unlock your colors for free',
      wlLabel: 'Save your spot. Your analysis is waiting at launch.',
      wlPlaceholder: 'you@email.com', wlButton: 'Join the waitlist', wlSending: 'Joining…',
      wlInvalid: 'Enter a valid email address.', wlError: 'Something went wrong. Please try again.',
      wlDoneTitle: "You're in. Your free color analysis is reserved.", wlDoneSub: "We'll email you the moment it's ready to unlock.",
      proof: (n) => [n + ' people', ' are already on the waitlist'],
      reassure: ['No card required', 'Photos stay private', 'Ready in 30 seconds'],
      could: 'You could be', pill: 'One of 12 seasons',
      prev: 'Previous season', next: 'Next season',
      explore: 'Tap or hover a season to explore. Your selfie finds the real one.',
      seasons: [
        [['Soft', 'Autumn'], 'muted, warm and gentle'], [['Warm', 'Autumn'], 'golden, earthy and rich'], [['Deep', 'Autumn'], 'dark, warm and intense'],
        [['Deep', 'Winter'], 'dark, cool and dramatic'], [['Cool', 'Winter'], 'icy, clear and crisp'], [['Bright', 'Winter'], 'vivid, cool and bold'],
        [['Bright', 'Spring'], 'vivid, warm and electric'], [['Warm', 'Spring'], 'sunny, golden and fresh'], [['Light', 'Spring'], 'light, warm and airy'],
        [['Light', 'Summer'], 'light, cool and soft'], [['Cool', 'Summer'], 'cool, calm and elegant'], [['Soft', 'Summer'], 'dusty, cool and blended'],
      ],
    },
    app: {
      eyebrow: 'Inside the app', title: 'Everything you will *see in Tefi.*', sub: 'A preview of the app with sample content, styled the way your own closet will be.',
      preview: 'App preview · sample content',
      tabs: [
        { key: 'closet', title: 'Your closet, organized', desc: 'Scan once. Every piece sorted, every outfit ready.' },
        { key: 'tryon', title: 'Try it on first', desc: 'See each look on a realistic avatar of you.' },
        { key: 'shop', title: 'Shop what you are missing', desc: 'Picks from the brands you love that fill real gaps.' },
        { key: 'trends', title: 'Trends that fit you', desc: 'What is new, matched to what you already own.' },
      ],
      closet: { label: 'Wardrobe scan', pieces: 'pieces', outfits: 'outfits ready', cats: ['Outerwear', 'Knits', 'Trousers', 'Shoes', 'Bags'], done: 'Scan complete' },
      tryon: { label: 'Avatar try-on', look: 'Slip dress + camel coat', fit: 'Looks right on you', palette: 'In your season' },
      shop: { label: 'Picks for your closet', why: ['Your missing outer layer', 'Works with 14 pieces', 'Your season, exactly', 'Completes 9 outfits'], match: 'match' },
      trends: { label: 'Trending for you', items: [['Ballet flats', 'You own 2 matches'], ['Wide-leg trousers', 'Pairs with 11 pieces'], ['Chocolate brown', 'Made for Warm Autumn']] },
    },
    pricing: { eyebrow: 'Pricing', title: 'Pick your plan, *or start free.*', foot: 'Prices in USD. Cancel anytime.' },
    brands: { eyebrow: 'Brands in the app', title: 'Style the brands *you already love.*', note: 'Brand partnerships coming soon. Logos shown for illustration; trademarks belong to their owners.' },
    cta: {
      title: 'Start with *one selfie.*', sub: 'Sign up in under a minute.',
      signup: 'Sign up free', login: 'Log in', stores: 'Also on the App Store and Google Play',
    },
    footer: {
      tagline: 'Your closet, full of possibilities',
      cols: [
        { title: 'Product', links: [['Stylist', '/ai-image-consultant'], ['Closet', '/closet-scanner'], ['Colorimetry', '/color-analysis']] },
        { title: 'Company', links: [['About', '/about'], ['Careers', '/careers'], ['Press', '/press']] },
        { title: 'Help', links: [['Support', 'mailto:hello@tefiai.com'], ['Privacy', '/privacy'], ['Terms', '/terms']] },
      ],
      rights: 'All rights reserved.', language: 'Language',
    },
    login: {
      eyebrow: 'Members', title: 'Log in to Tefi.',
      sub: 'Tefi is in private beta. Members sign in from the Tefi app on their phone, with the email they joined with.',
      stores: 'The app opens to everyone on the App Store and Google Play soon.',
      notYet: 'Not a member yet?', signup: 'Sign up free', back: 'Back to tefiai.com',
    },
  },

  es: {
    nav: { how: 'Cómo funciona', color: 'Análisis de color gratis', pricing: 'Precios', login: 'Entrar', signup: 'Regístrate', menu: 'Menú', close: 'Cerrar menú', skip: 'Saltar al contenido', home: 'Inicio de Tefi' },
    hero: {
      eyebrow: 'Tu clóset, lleno de posibilidades',
      title: 'Pregúntale a Tefi *qué ponerte.*',
      sub: 'Tu estilista con IA, creada a partir de tu propio clóset. Pruébala ya, sin crear cuenta.',
      signup: 'Regístrate gratis', login: 'Entrar',
      film: 'Estilo, conectado con belleza.',
      filmLabel: 'El film de Tefi', filmName: 'El film de Tefi, 15 segundos, sin sonido', play: 'Reproducir el film', pause: 'Pausar el film', fullscreen: 'Pantalla completa',
      seasonCard: 'Tu estación', seasonName: 'Otoño Cálido',
    },
    chat: {
      label: 'Escríbele a Tefi', placeholder: 'Pregúntale lo que quieras a Tefi…', send: 'Enviar', mic: 'Háblale a Tefi', stop: 'Detener grabación', listening: 'Escuchando…',
      log: 'Conversación con Tefi',
      sample: [
        { role: 'user', content: 'Cena a las 8 esta noche y puede que llueva. ¿Qué me pongo?' },
        { role: 'assistant', content: 'Tu chaqueta militar con la falda de cuero roja. Cambia las sandalias por mocasines, las calles van a estar mojadas.' },
      ],
      chips: ['Planear un viaje', 'Look de oficina', 'Primera cita', '¿Qué es tendencia?'],
      note: 'Respuestas de muestra. Regístrate y Tefi te viste desde tu propio clóset.',
      limit: 'Regístrate gratis para seguir conversando y usar tu propio clóset.',
      limitCta: 'Regístrate gratis',
      error: 'Algo salió mal. Inténtalo de nuevo.', retry: 'Reintentar',
      replies: {
        trip: 'Arma una cápsula: un blazer neutro, dos tejidos, pantalón ancho, una falda lencera y tenis blancos. Doce outfits con nueve prendas, todo en tu equipaje de mano.',
        office: 'Blazer camel sobre un tejido crema, pantalón recto oscuro y flats de punta. Suma unas argollas doradas pequeñas. Pulido, nunca rígido.',
        date: 'Tu vestido lencero negro con una chaqueta de cuero corta y un tacón bajo. Una sola joya para que el look se sienta natural.',
        trend: 'La sastrería suave está en todas partes: blazers de hombro relajado, pantalón ancho y capas tono sobre tono en taupe, marfil y chocolate.',
        rain: 'Una gabardina en tono medio, jeans rectos oscuros y mocasines de cuero o botines. Hoy nada de gamuza.',
        cold: 'Un merino fino bajo un abrigo de lana, pantalón ancho y botas de cuero. Marfil y camel se ven cálidos y ligeros.',
        hot: 'Todo en lino: camisa suelta, falda midi o pantalón amplio y sandalias planas. Colores claros y un bolso tejido.',
        wedding: 'Un vestido midi al bies en un tono joya profundo, un tacón fino y un clutch estructurado. Evita el blanco.',
        interview: 'Traje azul marino o gris carbón, camisa blanca impecable y zapatos de cuero limpios. Un reloj discreto. Seguridad sin ruido.',
        color: 'Tu estación de color lo define todo. Haz el análisis de color gratis y solo te sugeriré los tonos que te iluminan.',
        default: 'Me encanta. Empieza con una prenda en la que confíes y construye alrededor de su color: una base neutra, una textura y un solo acento. Regístrate y elegiré las prendas exactas de tu clóset.',
      },
      keywords: {
        trip: ['viaje', 'viajar', 'vacaciones', 'maleta', 'playa', 'vuelo'],
        office: ['oficina', 'trabajo', 'reunión', 'reunion', 'negocios'],
        date: ['cita', 'romántic', 'romantic'],
        trend: ['tendencia', 'moda', 'de moda'],
        rain: ['lluvia', 'llueve', 'llover', 'mojad'],
        cold: ['frío', 'frio', 'invierno', 'nieve'],
        hot: ['calor', 'verano', 'caliente'],
        wedding: ['boda', 'gala', 'fiesta', 'evento', 'matrimonio'],
        interview: ['entrevista', 'empleo'],
        color: ['color', 'estación', 'estacion', 'piel', 'subtono'],
      },
    },
    how: {
      eyebrow: 'Mírala en acción', title: 'Mira a Tefi vestir *una semana real.*',
      sub1: 'Un recorrido de 90 segundos por la app.', sub2: 'Elige un capítulo o míralo completo.',
      label: 'Demo de la app', chapter: 'Capítulo', play: 'Reproducir', pause: 'Pausar', fullscreen: 'Pantalla completa', exitFullscreen: 'Salir de pantalla completa',
      cc: 'Subtítulos', seek: 'Buscar', videoName: 'Demo de la app Tefi', noSound: 'Este recorrido aún no tiene sonido',
      tour: {
        ask: ['¿Qué es tendencia para una cena esta noche?', 'Sastrería discreta. Tu pantalón ancho caqui con el top marfil queda perfecto.'],
        season: 'Tu estación de color', care: 'Usar con cuidado', match: '97% afín', looks: '31 looks esta semana',
        swatches: ['Camel', 'Terracota', 'Vino', 'Oliva', 'Marfil', 'Mostaza', 'Espresso', 'Petróleo'],
      },
      error: 'No se pudo cargar el video.', retry: 'Reintentar',
      chapters: [
        { title: 'Pregúntale a Tefi', desc: 'Escribe o habla, recibe un look en segundos.', caption: 'Pregúntale lo que quieras. Un look completo, desde tu clóset, en segundos.' },
        { title: 'Análisis de color', desc: 'Una selfie, tu estación.', caption: 'Una selfie. Tefi lee tu subtono, ojos y cabello, y encuentra tu estación.' },
        { title: 'Tu avatar', desc: 'Pruébate looks en un tú realista.', caption: 'Pruébate cada look en un avatar realista antes de vestirte.' },
        { title: 'Combina tu clóset', desc: 'Nuevas combinaciones, mismo clóset.', caption: 'Escanea tu clóset una vez. Tefi encuentra las combinaciones que nunca probaste.' },
      ],
    },
    color: {
      badge: 'Desbloqueado para ti · $0',
      title: 'Desbloquea *tus colores.*',
      body: 'Una selfie, 30 segundos, y Tefi revela la estación con la que naciste y los colores que te hacen brillar. Sin tarjeta, sin trampa. Es tuyo para siempre.',
      perks: ['Tu estación, 1 de 12', 'Tu paleta de mejores colores', 'Colores para usar con cuidado', 'Guardado en tu perfil'],
      cta: 'Desbloquea tus colores gratis',
      wlLabel: 'Reserva tu lugar. Tu análisis te espera en el lanzamiento.',
      wlPlaceholder: 'tu@email.com', wlButton: 'Únete a la lista', wlSending: 'Uniéndote…',
      wlInvalid: 'Escribe un email válido.', wlError: 'Algo salió mal. Inténtalo de nuevo.',
      wlDoneTitle: 'Ya estás dentro. Tu análisis de color gratis está reservado.', wlDoneSub: 'Te escribiremos en cuanto esté listo para desbloquear.',
      proof: (n) => [n + ' personas', ' ya están en la lista de espera'],
      reassure: ['Sin tarjeta', 'Tus fotos son privadas', 'Listo en 30 segundos'],
      could: 'Podrías ser', pill: 'Una de 12 estaciones',
      prev: 'Estación anterior', next: 'Estación siguiente',
      explore: 'Toca o pasa el cursor por una estación. Tu selfie encuentra la tuya.',
      seasons: [
        [['Otoño', 'Suave'], 'apagado, cálido y delicado'], [['Otoño', 'Cálido'], 'dorado, terroso y rico'], [['Otoño', 'Profundo'], 'oscuro, cálido e intenso'],
        [['Invierno', 'Profundo'], 'oscuro, frío y dramático'], [['Invierno', 'Frío'], 'helado, claro y nítido'], [['Invierno', 'Brillante'], 'vivo, frío y audaz'],
        [['Primavera', 'Brillante'], 'viva, cálida y eléctrica'], [['Primavera', 'Cálida'], 'soleada, dorada y fresca'], [['Primavera', 'Clara'], 'clara, cálida y ligera'],
        [['Verano', 'Claro'], 'claro, frío y suave'], [['Verano', 'Frío'], 'frío, sereno y elegante'], [['Verano', 'Suave'], 'empolvado, frío y difuminado'],
      ],
    },
    app: {
      eyebrow: 'Dentro de la app', title: 'Todo lo que vas a *ver en Tefi.*', sub: 'Una vista previa de la app con contenido de muestra, como se verá tu propio clóset.',
      preview: 'Vista previa · contenido de muestra',
      tabs: [
        { key: 'closet', title: 'Tu clóset, en orden', desc: 'Escanea una vez. Cada prenda ordenada, cada outfit listo.' },
        { key: 'tryon', title: 'Pruébatelo primero', desc: 'Mira cada look en un avatar realista de ti.' },
        { key: 'shop', title: 'Compra lo que te falta', desc: 'Selección de las marcas que amas que llena vacíos reales.' },
        { key: 'trends', title: 'Tendencias que te quedan', desc: 'Lo nuevo, combinado con lo que ya tienes.' },
      ],
      closet: { label: 'Escaneo de clóset', pieces: 'prendas', outfits: 'outfits listos', cats: ['Abrigos', 'Tejidos', 'Pantalones', 'Zapatos', 'Bolsos'], done: 'Escaneo completo' },
      tryon: { label: 'Prueba en avatar', look: 'Vestido lencero + abrigo camel', fit: 'Te queda perfecto', palette: 'En tu estación' },
      shop: { label: 'Para tu clóset', why: ['La capa que te faltaba', 'Combina con 14 prendas', 'Tu estación, exacta', 'Completa 9 outfits'], match: 'afinidad' },
      trends: { label: 'Tendencias para ti', items: [['Bailarinas', 'Tienes 2 que combinan'], ['Pantalón ancho', 'Combina con 11 prendas'], ['Marrón chocolate', 'Hecho para Otoño Cálido']] },
    },
    pricing: { eyebrow: 'Precios', title: 'Elige tu plan, *o empieza gratis.*', foot: 'Precios en USD. Cancela cuando quieras.' },
    brands: { eyebrow: 'Marcas en la app', title: 'Combina las marcas *que ya amas.*', note: 'Alianzas con marcas muy pronto. Logotipos con fines ilustrativos; las marcas pertenecen a sus dueños.' },
    cta: {
      title: 'Empieza con *una selfie.*', sub: 'Regístrate en menos de un minuto.',
      signup: 'Regístrate gratis', login: 'Entrar', stores: 'También en App Store y Google Play',
    },
    footer: {
      tagline: 'Tu clóset, lleno de posibilidades',
      cols: [
        { title: 'Producto', links: [['Estilista', '/ai-image-consultant'], ['Clóset', '/closet-scanner'], ['Colorimetría', '/color-analysis']] },
        { title: 'Compañía', links: [['Nosotros', '/about'], ['Empleo', '/careers'], ['Prensa', '/press']] },
        { title: 'Ayuda', links: [['Soporte', 'mailto:hello@tefiai.com'], ['Privacidad', '/privacy'], ['Términos', '/terms']] },
      ],
      rights: 'Todos los derechos reservados.', language: 'Idioma',
    },
    login: {
      eyebrow: 'Miembros', title: 'Entra a Tefi.',
      sub: 'Tefi está en beta privada. Los miembros entran desde la app Tefi en su teléfono, con el correo con el que se registraron.',
      stores: 'La app abrirá para todos en App Store y Google Play muy pronto.',
      notYet: '¿Aún no eres miembro?', signup: 'Regístrate gratis', back: 'Volver a tefiai.com',
    },
  },

  pt: {
    nav: { how: 'Como funciona', color: 'Análise de cor grátis', pricing: 'Preços', login: 'Entrar', signup: 'Cadastre-se', menu: 'Menu', close: 'Fechar menu', skip: 'Pular para o conteúdo', home: 'Início da Tefi' },
    hero: {
      eyebrow: 'Seu closet, cheio de possibilidades',
      title: 'Pergunte à Tefi *o que vestir.*',
      sub: 'Sua stylist com IA, criada a partir do seu próprio closet. Experimente agora, sem criar conta.',
      signup: 'Cadastre-se grátis', login: 'Entrar',
      film: 'Estilo, conectado com beleza.',
      filmLabel: 'O filme da Tefi', filmName: 'O filme da Tefi, 15 segundos, sem som', play: 'Reproduzir o filme', pause: 'Pausar o filme', fullscreen: 'Tela cheia',
      seasonCard: 'Sua estação', seasonName: 'Outono Quente',
    },
    chat: {
      label: 'Mensagem para a Tefi', placeholder: 'Pergunte qualquer coisa à Tefi…', send: 'Enviar', mic: 'Fale com a Tefi', stop: 'Parar gravação', listening: 'Ouvindo…',
      log: 'Conversa com a Tefi',
      sample: [
        { role: 'user', content: 'Jantar às 8 hoje e pode chover. O que eu visto?' },
        { role: 'assistant', content: 'Sua jaqueta utilitária com a saia de couro vermelha. Troque as sandálias por mocassins, as ruas vão estar molhadas.' },
      ],
      chips: ['Planejar uma viagem', 'Look de escritório', 'Primeiro encontro', 'O que está em alta?'],
      note: 'Respostas de exemplo. Cadastre-se e a Tefi monta looks com o seu próprio closet.',
      limit: 'Cadastre-se grátis para continuar conversando e usar seu próprio closet.',
      limitCta: 'Cadastre-se grátis',
      error: 'Algo deu errado. Tente de novo.', retry: 'Tentar de novo',
      replies: {
        trip: 'Monte uma cápsula: um blazer neutro, duas malhas, calça pantalona, uma saia slip e tênis brancos. Doze looks com nove peças, tudo na mala de mão.',
        office: 'Blazer caramelo sobre malha creme, calça reta escura e sapatilhas de bico fino. Some argolas douradas pequenas. Elegante, nunca rígido.',
        date: 'Seu vestido slip preto com uma jaqueta de couro curta e um salto baixo. Uma joia só, para o look parecer natural.',
        trend: 'A alfaiataria suave está em todo lugar: blazers de ombro relaxado, calça pantalona e camadas tom sobre tom em taupe, marfim e chocolate.',
        rain: 'Um trench em tom médio, jeans reto escuro e mocassins de couro ou botinhas. Hoje nada de camurça.',
        cold: 'Um merino fino sob um casaco de lã, calça ampla e botas de couro. Marfim e caramelo parecem quentes e leves.',
        hot: 'Tudo em linho: camisa solta, saia midi ou calça ampla e rasteiras. Cores claras e uma bolsa de palha.',
        wedding: 'Um vestido midi enviesado em tom joia profundo, um salto fino e uma clutch estruturada. Evite o branco.',
        interview: 'Terno azul-marinho ou grafite, camisa branca impecável e sapatos de couro limpos. Um relógio discreto. Confiança sem barulho.',
        color: 'Sua estação de cor define tudo. Faça a análise de cor grátis e eu só vou sugerir os tons que iluminam você.',
        default: 'Adorei. Comece com uma peça em que você confia e construa em volta da cor dela: uma base neutra, uma textura e um único destaque. Cadastre-se e eu escolho as peças exatas do seu closet.',
      },
      keywords: {
        trip: ['viagem', 'viajar', 'férias', 'ferias', 'mala', 'praia', 'voo'],
        office: ['escritório', 'escritorio', 'trabalho', 'reunião', 'reuniao'],
        date: ['encontro', 'romântic', 'romantic'],
        trend: ['tendência', 'tendencia', 'em alta', 'moda'],
        rain: ['chuva', 'chover', 'chovendo', 'molhad'],
        cold: ['frio', 'inverno', 'neve'],
        hot: ['calor', 'verão', 'verao', 'quente'],
        wedding: ['casamento', 'gala', 'festa', 'evento'],
        interview: ['entrevista', 'emprego'],
        color: ['cor', 'estação', 'estacao', 'pele', 'subtom'],
      },
    },
    how: {
      eyebrow: 'Veja em ação', title: 'Veja a Tefi vestir *uma semana real.*',
      sub1: 'Um tour de 90 segundos pelo app.', sub2: 'Escolha um capítulo ou assista tudo.',
      label: 'Demo do app', chapter: 'Capítulo', play: 'Reproduzir', pause: 'Pausar', fullscreen: 'Tela cheia', exitFullscreen: 'Sair da tela cheia',
      cc: 'Legendas', seek: 'Buscar', videoName: 'Demo do app Tefi', noSound: 'Este tour ainda não tem som',
      tour: {
        ask: ['O que está em alta para um jantar hoje à noite?', 'Alfaiataria discreta. Sua calça pantalona cáqui com o top marfim fica perfeita.'],
        season: 'Sua estação de cor', care: 'Usar com cuidado', match: '97% compatível', looks: '31 looks esta semana',
        swatches: ['Camel', 'Terracota', 'Vinho', 'Oliva', 'Marfim', 'Mostarda', 'Espresso', 'Petróleo'],
      },
      error: 'Não foi possível carregar o vídeo.', retry: 'Tentar de novo',
      chapters: [
        { title: 'Pergunte à Tefi', desc: 'Escreva ou fale, receba um look em segundos.', caption: 'Pergunte qualquer coisa. Um look completo, do seu closet, em segundos.' },
        { title: 'Análise de cor', desc: 'Uma selfie, sua estação.', caption: 'Uma selfie. A Tefi lê seu subtom, olhos e cabelo, e encontra sua estação.' },
        { title: 'Seu avatar', desc: 'Prove looks em um você realista.', caption: 'Prove cada look em um avatar realista antes de se vestir.' },
        { title: 'Combine seu closet', desc: 'Novas combinações, mesmo closet.', caption: 'Escaneie seu closet uma vez. A Tefi encontra as combinações que você nunca testou.' },
      ],
    },
    color: {
      badge: 'Desbloqueado para você · $0',
      title: 'Desbloqueie *suas cores.*',
      body: 'Uma selfie, 30 segundos, e a Tefi revela a estação com que você nasceu e as cores que fazem você brilhar. Sem cartão, sem pegadinha. É sua para sempre.',
      perks: ['Sua estação, 1 de 12', 'Sua paleta de melhores cores', 'Cores para usar com cuidado', 'Salvo no seu perfil'],
      cta: 'Desbloqueie suas cores grátis',
      wlLabel: 'Garanta seu lugar. Sua análise espera por você no lançamento.',
      wlPlaceholder: 'voce@email.com', wlButton: 'Entrar na lista', wlSending: 'Entrando…',
      wlInvalid: 'Digite um e-mail válido.', wlError: 'Algo deu errado. Tente novamente.',
      wlDoneTitle: 'Você está dentro. Sua análise de cor grátis está reservada.', wlDoneSub: 'Vamos te avisar por e-mail assim que estiver pronta para desbloquear.',
      proof: (n) => [n + ' pessoas', ' já estão na lista de espera'],
      reassure: ['Sem cartão', 'Suas fotos são privadas', 'Pronta em 30 segundos'],
      could: 'Você pode ser', pill: 'Uma de 12 estações',
      prev: 'Estação anterior', next: 'Próxima estação',
      explore: 'Toque ou passe o cursor por uma estação. Sua selfie encontra a sua.',
      seasons: [
        [['Outono', 'Suave'], 'esfumado, quente e delicado'], [['Outono', 'Quente'], 'dourado, terroso e rico'], [['Outono', 'Profundo'], 'escuro, quente e intenso'],
        [['Inverno', 'Profundo'], 'escuro, frio e dramático'], [['Inverno', 'Frio'], 'gelado, claro e nítido'], [['Inverno', 'Brilhante'], 'vivo, frio e ousado'],
        [['Primavera', 'Brilhante'], 'viva, quente e elétrica'], [['Primavera', 'Quente'], 'ensolarada, dourada e fresca'], [['Primavera', 'Clara'], 'clara, quente e leve'],
        [['Verão', 'Claro'], 'claro, frio e suave'], [['Verão', 'Frio'], 'frio, sereno e elegante'], [['Verão', 'Suave'], 'empoeirado, frio e esfumado'],
      ],
    },
    app: {
      eyebrow: 'Dentro do app', title: 'Tudo o que você vai *ver na Tefi.*', sub: 'Uma prévia do app com conteúdo de exemplo, como o seu próprio closet vai aparecer.',
      preview: 'Prévia do app · conteúdo de exemplo',
      tabs: [
        { key: 'closet', title: 'Seu closet, organizado', desc: 'Escaneie uma vez. Cada peça no lugar, cada look pronto.' },
        { key: 'tryon', title: 'Prove antes', desc: 'Veja cada look em um avatar realista de você.' },
        { key: 'shop', title: 'Compre o que falta', desc: 'Seleção das marcas que você ama que preenche lacunas reais.' },
        { key: 'trends', title: 'Tendências que combinam', desc: 'O que é novo, combinado com o que você já tem.' },
      ],
      closet: { label: 'Scan do closet', pieces: 'peças', outfits: 'looks prontos', cats: ['Casacos', 'Tricôs', 'Calças', 'Sapatos', 'Bolsas'], done: 'Scan completo' },
      tryon: { label: 'Prova no avatar', look: 'Vestido slip + casaco camel', fit: 'Fica perfeito em você', palette: 'Na sua estação' },
      shop: { label: 'Para o seu closet', why: ['A camada que faltava', 'Combina com 14 peças', 'Sua estação, exata', 'Completa 9 looks'], match: 'afinidade' },
      trends: { label: 'Tendências para você', items: [['Sapatilhas', 'Você tem 2 que combinam'], ['Calça pantalona', 'Combina com 11 peças'], ['Marrom chocolate', 'Feito para Outono Quente']] },
    },
    pricing: { eyebrow: 'Preços', title: 'Escolha seu plano, *ou comece grátis.*', foot: 'Preços em USD. Cancele quando quiser.' },
    brands: { eyebrow: 'Marcas no app', title: 'Combine as marcas *que você já ama.*', note: 'Parcerias com marcas em breve. Logotipos meramente ilustrativos; as marcas pertencem aos seus donos.' },
    cta: {
      title: 'Comece com *uma selfie.*', sub: 'Cadastre-se em menos de um minuto.',
      signup: 'Cadastre-se grátis', login: 'Entrar', stores: 'Também na App Store e no Google Play',
    },
    footer: {
      tagline: 'Seu closet, cheio de possibilidades',
      cols: [
        { title: 'Produto', links: [['Stylist', '/ai-image-consultant'], ['Closet', '/closet-scanner'], ['Colorimetria', '/color-analysis']] },
        { title: 'Empresa', links: [['Sobre', '/about'], ['Carreiras', '/careers'], ['Imprensa', '/press']] },
        { title: 'Ajuda', links: [['Suporte', 'mailto:hello@tefiai.com'], ['Privacidade', '/privacy'], ['Termos', '/terms']] },
      ],
      rights: 'Todos os direitos reservados.', language: 'Idioma',
    },
    login: {
      eyebrow: 'Membros', title: 'Entre na Tefi.',
      sub: 'A Tefi está em beta privado. Os membros entram pelo app Tefi no celular, com o e-mail com que se cadastraram.',
      stores: 'O app abre para todos na App Store e no Google Play em breve.',
      notYet: 'Ainda não é membro?', signup: 'Cadastre-se grátis', back: 'Voltar para tefiai.com',
    },
  },
};

export const useCopy = (lang) => COPY[lang] || COPY.en;
