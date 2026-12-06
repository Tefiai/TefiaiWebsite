import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';

/*
 * Per-route <title>, description, canonical and Open Graph tags, plus <html lang>.
 * The site is a SPA on one HTML shell, so without this every page shares the home
 * title and every share card is identical. Rendered once inside the Router.
 */
export const SITE = 'https://tefiai.com';
const OG_IMAGE = `${SITE}/og-image.jpg?v=3`;
const BRAND = 'Tefi';

const META = {
  '/': {
    en: ['Tefi — Your AI stylist, built from your own closet', 'Ask Tefi what to wear. Outfits from your own closet, a free color analysis from one selfie, and a realistic avatar to try looks on.'],
    es: ['Tefi — Tu estilista con IA, creada desde tu clóset', 'Pregúntale a Tefi qué ponerte. Outfits con tu propio clóset, análisis de color gratis con una selfie y un avatar realista para probarte looks.'],
    pt: ['Tefi — Sua stylist com IA, criada do seu closet', 'Pergunte à Tefi o que vestir. Looks com seu próprio closet, análise de cor grátis com uma selfie e um avatar realista para provar looks.'],
  },
  '/login': {
    en: ['Log in — Tefi', 'Members sign in from the Tefi app.'],
    es: ['Entrar — Tefi', 'Los miembros entran desde la app Tefi.'],
    pt: ['Entrar — Tefi', 'Os membros entram pelo app Tefi.'],
  },
  '/ai-image-consultant': {
    en: ['AI Image Consultant — Tefi', 'One consultant for colour, style, closet, travel and every occasion you dress for. See it work.'],
    es: ['Consultor de Imagen IA — Tefi', 'Un consultor para color, estilo, clóset, viajes y cada ocasión. Míralo en acción.'],
    pt: ['Consultor de Imagem IA — Tefi', 'Um consultor para cor, estilo, closet, viagens e cada ocasião. Veja funcionando.'],
  },
  '/color-analysis': {
    en: ['AI Color Analysis for Your Skin Tone — Tefi', 'Discover your season, undertone and the exact palette that makes you look rested, radiant and expensive.'],
    es: ['Análisis de Color con IA para Tu Tono de Piel — Tefi', 'Descubre tu estación, subtono y la paleta exacta que te hace ver radiante.'],
    pt: ['Análise de Cor com IA para Seu Tom de Pele — Tefi', 'Descubra sua estação, subtom e a paleta exata que faz você parecer radiante.'],
  },
  '/style-avatar': {
    en: ['Build Your Style Avatar — Tefi', 'A digital twin of your taste: body, lifestyle and preferences, turned into a style identity the AI dresses every day.'],
    es: ['Crea Tu Avatar de Estilo — Tefi', 'Un gemelo digital de tu gusto: cuerpo, estilo de vida y preferencias, convertidos en una identidad de estilo.'],
    pt: ['Crie Seu Avatar de Estilo — Tefi', 'Um gêmeo digital do seu gosto: corpo, estilo de vida e preferências, transformados em identidade de estilo.'],
  },
  '/closet-scanner': {
    en: ['Closet Scanner — Your Closet, Understood by AI — Tefi', 'Scan your wardrobe once. Tefi recognizes every piece, organizes your closet and builds real outfits from what you own.'],
    es: ['Escáner de Clóset — Tu Clóset, Entendido por la IA — Tefi', 'Escanea tu guardarropa una vez. Tefi reconoce cada prenda y crea outfits reales con lo que ya tienes.'],
    pt: ['Scanner de Closet — Seu Closet, Entendido pela IA — Tefi', 'Escaneie seu guarda-roupa uma vez. A Tefi reconhece cada peça e cria looks reais com o que você já tem.'],
  },
  '/pricing': {
    en: ['Pricing — Free, Plus and Premium — Tefi', 'Start free with your color analysis. Plus is $6.99 a month with a 7-day free trial; Premium is $12.99.'],
    es: ['Precios — Free, Plus y Premium — Tefi', 'Empieza gratis con tu análisis de color. Plus cuesta $6.99 al mes con 7 días gratis; Premium, $12.99.'],
    pt: ['Preços — Free, Plus e Premium — Tefi', 'Comece grátis com sua análise de cor. Plus custa $6.99 por mês com 7 dias grátis; Premium, $12.99.'],
  },
  '/onboarding': {
    en: ['Build Your Image Profile — Tefi', 'Answer a few quick questions and Tefi composes your colours, style identity, fit guidance and first outfit.'],
    es: ['Crea Tu Perfil de Imagen — Tefi', 'Responde unas preguntas rápidas y Tefi compone tus colores, identidad de estilo y primer outfit.'],
    pt: ['Crie Seu Perfil de Imagem — Tefi', 'Responda algumas perguntas rápidas e a Tefi compõe suas cores, identidade de estilo e primeiro look.'],
  },
  '/virtual-try-on': { en: ['Virtual Try-On — Tefi', 'See how you would look before you wear it.'], es: ['Prueba Virtual — Tefi', 'Mira cómo te quedaría antes de ponértelo.'], pt: ['Prova Virtual — Tefi', 'Veja como ficaria antes de vestir.'] },
  '/trends': { en: ['Trends, Personalized for You — Tefi', 'What is trending, filtered through your colours, body and style.'], es: ['Tendencias Personalizadas — Tefi', 'Lo que es tendencia, filtrado por tus colores, cuerpo y estilo.'], pt: ['Tendências Personalizadas — Tefi', 'O que está em alta, filtrado pelas suas cores, corpo e estilo.'] },
  '/marketplace': { en: ['Shop the brands you love, matched to you — Tefi', 'Pieces from Zara, Massimo Dutti, Mango and more, scored against your colours, shape and closet.'], es: ['Un Marketplace Que Sabe Qué Te Queda — Tefi', 'Prendas afines a tu perfil con puntaje de compatibilidad.'], pt: ['Um Marketplace Que Sabe o Que Cai Bem — Tefi', 'Peças compatíveis com seu perfil, com pontuação de match.'] },
  '/wardrobe': { en: ['Your Wardrobe, Finally Intelligent — Tefi', 'A searchable digital wardrobe the AI can reason about.'], es: ['Tu Guardarropa, Por Fin Inteligente — Tefi', 'Un guardarropa digital sobre el que la IA puede razonar.'], pt: ['Seu Guarda-roupa, Finalmente Inteligente — Tefi', 'Um guarda-roupa digital sobre o qual a IA consegue raciocinar.'] },
};

// Routes that search engines should index; everything else is noindex (app previews, admin, 404).
export const INDEXABLE = ['/', '/ai-image-consultant', '/color-analysis', '/style-avatar', '/closet-scanner', '/marketplace', '/trends', '/pricing', '/onboarding'];

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute('content', value);
}
function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) { el = document.createElement('link'); el.setAttribute('rel', rel); document.head.appendChild(el); }
  el.setAttribute('href', href);
}

export default function Seo() {
  const { pathname } = useLocation();
  const { lang } = useLang();

  useEffect(() => {
    const entry = META[pathname] || META['/'];
    const [title, description] = entry[lang] || entry.en;
    const url = SITE + (pathname === '/' ? '/' : pathname);
    document.title = title;
    document.documentElement.lang = lang;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', INDEXABLE.includes(pathname) ? 'index,follow' : 'noindex,follow');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', OG_IMAGE);
    setMeta('property', 'og:site_name', BRAND);
    setMeta('property', 'og:locale', lang === 'es' ? 'es_ES' : lang === 'pt' ? 'pt_BR' : 'en_US');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', OG_IMAGE);
    setLink('canonical', url);
  }, [pathname, lang]);

  return null;
}
