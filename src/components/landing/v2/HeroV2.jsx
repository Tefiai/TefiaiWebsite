import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Palette, Sparkles, TrendingUp, Shirt, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';
import { PEOPLE } from '@/lib/v2assets';
import ImageAnalysisOverlay from './ImageAnalysisOverlay';
import WaitlistCounter from './WaitlistCounter';

const copy = {
  en: {
    launch: 'Early access is open',
    eyebrow: 'AI Personal Image Consultant',
    title1: 'Personal Image',
    title2: 'Intelligence,',
    title3: 'Powered by AI',
    sub: 'AgentTefi analyzes your face, skin tone, body, style, and goals to deliver personalized image intelligence that transforms how you show up.',
    cta: 'Get Started',
    how: 'See How It Works',
    rated: 'Early access is limited — reserve your place',
    labels: [
      { k: 'Skin Tone', v: 'Warm Neutral', pos: 'top-[14%] -left-3 sm:left-3' },
      { k: 'Undertone', v: 'Golden', pos: 'top-[40%] -right-3 sm:right-2' },
      { k: 'Contrast', v: 'Medium', pos: 'bottom-[34%] -left-3 sm:left-2' },
      { k: 'Season', v: 'Soft Autumn', pos: 'bottom-[14%] right-4 sm:right-6' },
    ],
    chips: [
      { icon: Palette, label: 'Color Science', sub: 'Precision' },
      { icon: Sparkles, label: 'Style Intelligence', sub: 'Personalized' },
      { icon: TrendingUp, label: 'Trend Forecasting', sub: 'Real-Time' },
      { icon: Shirt, label: 'Virtual Try-On', sub: 'Realistic' },
    ],
  },
  es: {
    launch: 'Acceso anticipado abierto',
    eyebrow: 'Consultor de Imagen con IA',
    title1: 'Inteligencia de',
    title2: 'Imagen Personal,',
    title3: 'Impulsada por IA',
    sub: 'AgentTefi analiza tu rostro, tono de piel, cuerpo, estilo y objetivos para darte inteligencia de imagen personalizada que transforma cómo te presentas.',
    cta: 'Comenzar',
    how: 'Cómo Funciona',
    rated: 'El acceso anticipado es limitado — reserva tu lugar',
    labels: [
      { k: 'Tono', v: 'Neutro Cálido', pos: 'top-[14%] -left-3 sm:left-3' },
      { k: 'Subtono', v: 'Dorado', pos: 'top-[40%] -right-3 sm:right-2' },
      { k: 'Contraste', v: 'Medio', pos: 'bottom-[34%] -left-3 sm:left-2' },
      { k: 'Estación', v: 'Otoño Suave', pos: 'bottom-[14%] right-4 sm:right-6' },
    ],
    chips: [
      { icon: Palette, label: 'Ciencia del Color', sub: 'Precisión' },
      { icon: Sparkles, label: 'Inteligencia de Estilo', sub: 'Personalizada' },
      { icon: TrendingUp, label: 'Pronóstico de Tendencias', sub: 'En Tiempo Real' },
      { icon: Shirt, label: 'Prueba Virtual', sub: 'Realista' },
    ],
  },
  pt: {
    launch: 'Acesso antecipado aberto',
    eyebrow: 'Consultor de Imagem com IA',
    title1: 'Inteligência de',
    title2: 'Imagem Pessoal,',
    title3: 'Movida por IA',
    sub: 'A AgentTefi analisa seu rosto, tom de pele, corpo, estilo e objetivos para entregar inteligência de imagem personalizada que transforma como você se apresenta.',
    cta: 'Começar',
    how: 'Como Funciona',
    rated: 'O acesso antecipado é limitado — reserve seu lugar',
    labels: [
      { k: 'Tom', v: 'Neutro Quente', pos: 'top-[14%] -left-3 sm:left-3' },
      { k: 'Subtom', v: 'Dourado', pos: 'top-[40%] -right-3 sm:right-2' },
      { k: 'Contraste', v: 'Médio', pos: 'bottom-[34%] -left-3 sm:left-2' },
      { k: 'Estação', v: 'Outono Suave', pos: 'bottom-[14%] right-4 sm:right-6' },
    ],
    chips: [
      { icon: Palette, label: 'Ciência da Cor', sub: 'Precisão' },
      { icon: Sparkles, label: 'Inteligência de Estilo', sub: 'Personalizada' },
      { icon: TrendingUp, label: 'Previsão de Tendências', sub: 'Tempo Real' },
      { icon: Shirt, label: 'Prova Virtual', sub: 'Realista' },
    ],
  },
};

const AVATARS = [PEOPLE.beautyHeadshot, PEOPLE.heroWhiteBlazer, PEOPLE.beigeBlazer, PEOPLE.blackBlazerShades];
const ease = [0.16, 1, 0.3, 1];

// The framed side video only exists at lg and up; below that it was display:none
// but still downloaded (~0.8 MB) on every phone. Mount it only when it can show.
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

  const seeHow = () => document.getElementById('advantage')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  // Portrait follows the cursor — subtle 3D life on desktop, inert on touch.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 120, damping: 18 });
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 120, damping: 18 });
  const portraitRef = useRef(null);
  const onPortraitMove = (e) => {
    const r = portraitRef.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onPortraitLeave = () => { mx.set(0); my.set(0); };

  return (
    <section className="relative overflow-hidden min-h-[94vh] flex items-center bg-[#17140F]">
      {/* Background video — the cinematic full-bleed moment (no poster: avoids a still-image flash).
          The source is 864×496 and covers up to ~1900px wide, so a whisper of blur + scale hides the
          upscaling instead of showing it; the framed video on the right stays sharp at native size. */}
      <div className="absolute inset-0 bg-[#17140F] overflow-hidden">
        <video src="/video/hero-bg.mp4" autoPlay muted loop playsInline preload="auto" aria-hidden="true" className="w-full h-full object-cover" style={{ filter: 'blur(1.4px) saturate(1.05)', transform: 'scale(1.04)' }} />
      </div>
      {/* Scrims: darken left for the headline, warm the depth, blend into the cream body below */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(15,12,9,0.86) 0%, rgba(15,12,9,0.6) 42%, rgba(15,12,9,0.24) 78%, rgba(15,12,9,0.12) 100%)' }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(15,12,9,0.7), transparent 42%)' }} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 50% at 78% 28%, rgba(168,135,74,0.18), transparent 70%)' }} />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#F4EFE8] to-transparent pointer-events-none" />
      {/* fine film grain */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.05] mix-blend-overlay" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", backgroundSize: '220px 220px' }} />

      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-10 pt-32 pb-28">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_600px] gap-10 lg:gap-14 items-center">
          <div className="max-w-[620px]">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="mb-6">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-[#C9A76A]/40 bg-white/[0.06] backdrop-blur-sm px-4 py-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D9B978] animate-pulse-dot" />
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#E8D4A8] font-medium">{t.launch}</span>
            </span>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.08 }} className="inline-flex items-center gap-2 mb-7">
            <span className="w-6 h-px bg-[#C9A76A]" />
            <span className="text-[11px] tracking-[0.28em] uppercase text-[#C9A76A] font-medium">{t.eyebrow}</span>
          </motion.div>

          <h1 className="font-serif display text-[3.1rem] sm:text-[4.2rem] lg:text-[5rem] leading-[0.98] text-white">
            {[t.title1, t.title2].map((line, i) => (
              <motion.span key={i} className="block" initial={{ opacity: 0, y: 28, letterSpacing: '0.08em' }} animate={{ opacity: 1, y: 0, letterSpacing: '-0.028em' }} transition={{ duration: 0.9, ease, delay: 0.1 + i * 0.1 }}>{line}</motion.span>
            ))}
            <motion.span className="block italic text-[#E8D4A8]" initial={{ opacity: 0, y: 28, letterSpacing: '0.08em' }} animate={{ opacity: 1, y: 0, letterSpacing: '-0.028em' }} transition={{ duration: 0.9, ease, delay: 0.32 }}>{t.title3}</motion.span>
          </h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }} className="mt-7 max-w-[520px] text-[15px] sm:text-[16.5px] leading-[1.75] text-white/70">{t.sub}</motion.p>

          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.62 }} className="mt-9 flex flex-wrap items-center gap-4">
            <button onClick={() => navigate('/onboarding')} className="inline-flex items-center gap-2 rounded-full bg-white text-[#211C18] text-[12px] tracking-[0.14em] uppercase font-semibold px-8 py-4 hover:bg-[#E8D4A8] hover:-translate-y-0.5 transition-all duration-200">
              {t.cta} <ArrowRight size={15} />
            </button>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.8 }} className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              {AVATARS.map((src, i) => <img key={i} src={src} alt="" className="w-9 h-9 rounded-full object-cover object-top border-2 border-[#17140F]" />)}
            </div>
            <p className="text-[11.5px] text-white/70 max-w-[220px] leading-snug">{t.rated}</p>
          </motion.div>

          <WaitlistCounter />
          </div>

          {/* right — the original side video, framed over the background (desktop only, see useDesktop) */}
          {desktop && <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1, ease, delay: 0.25 }} className="relative">
            <div className="absolute -inset-8 rounded-[40px] pointer-events-none" style={{ background: 'radial-gradient(ellipse 65% 65% at 55% 45%, rgba(168,135,74,0.28), transparent 72%)', filter: 'blur(28px)' }} />
            <div className="relative rounded-[24px] overflow-hidden bg-[#211C18] ring-1 ring-white/20 border border-white/25 shadow-[0_50px_100px_-30px_rgba(0,0,0,0.7)]" style={{ aspectRatio: '864 / 496' }}>
              <video src="/video/hero.mp4" autoPlay muted loop playsInline preload="metadata" className="w-full h-full object-cover" />
              <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(23,20,15,0.22), transparent 52%)' }} />
              <ImageAnalysisOverlay labels={t.labels} />
            </div>
            <div className="absolute -bottom-4 right-5 flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-sm border border-[#211C18]/8 px-4 py-2 shadow-[0_14px_30px_-12px_rgba(0,0,0,0.5)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1F9E6B] animate-pulse-dot" />
              <span className="text-[10.5px] tracking-[0.16em] uppercase text-[#3a322a] font-medium">Live analysis</span>
            </div>
          </motion.div>}
        </div>

        {/* trust bar — glassy on the dark hero */}
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.0 }} className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-[1000px]">
          {t.chips.map(({ icon: Icon, label, sub }) => (
            <div key={label} className="flex items-center gap-3.5 rounded-2xl bg-white/[0.07] border border-white/10 px-5 py-4 backdrop-blur-md">
              <span className="flex items-center justify-center w-11 h-11 rounded-full bg-[#E8D4A8] text-[#211C18] flex-shrink-0"><Icon size={18} /></span>
              <div className="min-w-0">
                <p className="text-[13px] font-medium text-white leading-tight">{label}</p>
                <p className="text-[11px] text-white/55 leading-tight mt-0.5">{sub}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
