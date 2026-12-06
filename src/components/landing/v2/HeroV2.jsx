import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Palette, Sparkles, TrendingUp, Shirt, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';
import WaitlistCounter from './WaitlistCounter';
import LazyVideo from './LazyVideo';
import { Caption } from './ui';

const copy = {
  en: {
    launch: 'Early access is open',
    eyebrow: 'AI Personal Image Consultant',
    title1: 'Personal image',
    title2: 'intelligence,',
    title3: 'powered by AI.',
    sub: 'Tefi analyzes your face, skin tone, body, style, and goals to deliver personalized image intelligence that transforms how you show up.',
    cta: 'Get Started',
    how: 'See it work',
    line: 'Style, connected beautifully.',
    film: 'The Tefi film',
    chips: [
      { icon: Palette, label: 'Color Science', sub: 'Precision' },
      { icon: Sparkles, label: 'Style Intelligence', sub: 'Personalized' },
      { icon: TrendingUp, label: 'Trend Forecasting', sub: 'Real-time' },
      { icon: Shirt, label: 'Virtual Try-On', sub: 'Realistic' },
    ],
  },
  es: {
    launch: 'Acceso anticipado abierto',
    eyebrow: 'Consultor de Imagen con IA',
    title1: 'Inteligencia de',
    title2: 'imagen personal,',
    title3: 'impulsada por IA.',
    sub: 'Tefi analiza tu rostro, tono de piel, cuerpo, estilo y objetivos para darte inteligencia de imagen personalizada que transforma cómo te presentas.',
    cta: 'Comenzar',
    how: 'Míralo en acción',
    line: 'Estilo, conectado con belleza.',
    film: 'La película Tefi',
    chips: [
      { icon: Palette, label: 'Ciencia del Color', sub: 'Precisión' },
      { icon: Sparkles, label: 'Inteligencia de Estilo', sub: 'Personalizada' },
      { icon: TrendingUp, label: 'Pronóstico de Tendencias', sub: 'En tiempo real' },
      { icon: Shirt, label: 'Prueba Virtual', sub: 'Realista' },
    ],
  },
  pt: {
    launch: 'Acesso antecipado aberto',
    eyebrow: 'Consultor de Imagem com IA',
    title1: 'Inteligência de',
    title2: 'imagem pessoal,',
    title3: 'movida por IA.',
    sub: 'A Tefi analisa seu rosto, tom de pele, corpo, estilo e objetivos para entregar inteligência de imagem personalizada que transforma como você se apresenta.',
    cta: 'Começar',
    how: 'Veja funcionando',
    line: 'Estilo, conectado com beleza.',
    film: 'O filme Tefi',
    chips: [
      { icon: Palette, label: 'Ciência da Cor', sub: 'Precisão' },
      { icon: Sparkles, label: 'Inteligência de Estilo', sub: 'Personalizada' },
      { icon: TrendingUp, label: 'Previsão de Tendências', sub: 'Tempo real' },
      { icon: Shirt, label: 'Prova Virtual', sub: 'Realista' },
    ],
  },
};

const ease = [0.16, 1, 0.3, 1];
const BONE = '255,255,255';

// The film is 864×496 — beautiful on a wide screen, but a phone would stretch it ~5×.
// Phones get an HD still instead (and never download the film).
function useDesktop() {
  const [desktop, setDesktop] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const on = (e) => setDesktop(e.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return desktop;
}

export default function HeroV2() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;
  const navigate = useNavigate();
  const desktop = useDesktop();

  const seeIt = () => document.getElementById('consultant')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <section className="relative overflow-hidden lg:min-h-[100vh] flex flex-col lg:justify-center bg-[#FFFFFF]">
      {/* Phone: an HD editorial still, edge to edge, the type below it on bone */}
      <div className="lg:hidden relative aspect-[4/5] overflow-hidden bg-[#F8F3EA]">
        <img src="/ui/hero-mobile.jpg" alt="" fetchpriority="high" className="w-full h-full object-cover object-top animate-drift" />
        <div className="absolute inset-x-0 top-0 h-32 pointer-events-none" style={{ background: `linear-gradient(to bottom, rgba(${BONE},0.6), transparent)` }} />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FFFFFF] to-transparent pointer-events-none" />
      </div>

      {/* Desktop: the editorial film — beige set, neutral wardrobe, already in the brand palette */}
      {desktop && (
        <div className="absolute inset-0 overflow-hidden">
          <video src="/video/hero-bg-v4.mp4" poster="/video/poster-hero-bg-v4.jpg" autoPlay muted loop playsInline preload="auto" aria-hidden="true" className="w-full h-full object-cover" style={{ filter: 'blur(0.5px) saturate(0.94)', transform: 'scale(1.02)' }} />
        </div>
      )}
      {/* Bone wash: a quiet field for the type */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none" style={{ background: `linear-gradient(90deg, rgba(${BONE},0.97) 0%, rgba(${BONE},0.9) 30%, rgba(${BONE},0.5) 50%, rgba(${BONE},0.08) 70%, rgba(${BONE},0) 82%)` }} />
      <div className="hidden lg:block absolute inset-x-0 top-0 h-40 pointer-events-none" style={{ background: `linear-gradient(to bottom, rgba(${BONE},0.55), transparent)` }} />

      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-10 pt-6 lg:pt-36 pb-12 lg:pb-40">
        <div className="max-w-[600px]">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }} className="flex items-center gap-3 mb-6 lg:mb-8">
            <span className="w-6 h-px bg-[#0E0E0E]/30" />
            <span className="text-[10px] tracking-[0.32em] uppercase text-[#6E6457]">{t.eyebrow}</span>
          </motion.p>

          <h1 className="font-serif display text-[2.9rem] sm:text-[4.3rem] lg:text-[5.4rem] leading-[1.04] text-[#0E0E0E]">
            {[t.title1, t.title2].map((line, i) => (
              <motion.span key={i} className="block" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.3, ease, delay: 0.1 + i * 0.1 }}>{line}</motion.span>
            ))}
            <motion.span className="block italic font-normal text-[#6E6457]" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.3, ease, delay: 0.32 }}>{t.title3}</motion.span>
          </h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9, delay: 0.5 }} className="mt-8 max-w-[500px] text-[15px] sm:text-[16px] leading-[1.75] text-[#5E5A54]">{t.sub}</motion.p>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.62 }} className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <button onClick={() => navigate('/onboarding')} className="group inline-flex items-center gap-3 rounded-[2px] bg-[#0E0E0E] text-[#FFFFFF] text-[11px] tracking-[0.22em] uppercase font-medium px-9 py-[18px] hover:bg-[#2E2D2A] transition-colors duration-300">
              {t.cta} <ArrowRight size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button onClick={seeIt} className="text-[11px] tracking-[0.22em] uppercase text-[#0E0E0E] border-b border-[#0E0E0E]/40 pb-1 hover:border-[#0E0E0E] transition-colors duration-300">
              {t.how}
            </button>
          </motion.div>

          <WaitlistCounter />
        </div>

      </div>

      {/* the four disciplines — an index strip on bone, hairline-ruled, type only */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.9 }} className="relative z-10 lg:absolute lg:inset-x-0 lg:bottom-0 bg-[#FFFFFF] lg:bg-[#FFFFFF]/90 lg:backdrop-blur-md border-t border-b lg:border-b-0 border-[#0E0E0E]/10">
        <div className="max-w-[1320px] mx-auto px-6 sm:px-10 grid grid-cols-2 lg:grid-cols-4">
          {t.chips.map(({ icon: Icon, label, sub }, i) => (
            <div key={label} className={`py-5 lg:py-6 ${i % 2 ? 'pl-5' : 'pr-5'} lg:px-6 lg:first:pl-0 ${i > 0 ? 'lg:border-l' : ''} ${i % 2 ? 'border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} border-[#0E0E0E]/10`}>
              <div className="flex items-center gap-2.5">
                <Icon size={14} strokeWidth={1.25} className="text-[#6E6457] shrink-0" />
                <p className="text-[10px] sm:text-[10.5px] tracking-[0.2em] uppercase text-[#0E0E0E] leading-tight">{label}</p>
              </div>
              <p className="font-serif italic font-normal text-[15px] text-[#5E5A54] mt-1 ml-[24px]">{sub}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Phone: the Tefi film as its own band, edge to edge, before the edit.
          A lanczos-upscaled cut (1168×672) so it stays crisp on 3× screens. */}
      {!desktop && (
        <div className="relative pt-10 pb-2">
          <div className="relative overflow-hidden bg-[#F8F3EA]" style={{ aspectRatio: '1168 / 672' }}>
            <LazyVideo src="/video/hero-film-m.mp4" poster="/video/poster-hero-film-m.jpg" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(14,14,14,0.42), rgba(14,14,14,0) 52%)' }} />
            <p className="absolute left-6 right-6 bottom-4 font-serif italic font-normal text-[1.45rem] leading-tight text-[#FFFFFF]">{t.line}</p>
          </div>
          <div className="px-6"><Caption n="Fig. 00">{t.film}</Caption></div>
        </div>
      )}
    </section>
  );
}
