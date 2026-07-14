import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Palette, Sparkles, TrendingUp, Shirt, Star, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';
import { IMG, PEOPLE } from '@/lib/v2assets';
import ImageAnalysisOverlay from './ImageAnalysisOverlay';

const copy = {
  en: {
    launch: 'Launching August 2026',
    eyebrow: 'AI Personal Image Consultant',
    title1: 'Personal Image',
    title2: 'Intelligence,',
    title3: 'Powered by AI',
    sub: 'AgentTefi analyzes your face, skin tone, body, style, and goals to deliver personalized image intelligence that transforms how you show up.',
    cta: 'Get Started',
    how: 'See How It Works',
    rated: 'Rated 4.9 by 2,000+ early members',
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
    launch: 'Lanzamiento Agosto 2026',
    eyebrow: 'Consultor de Imagen con IA',
    title1: 'Inteligencia de',
    title2: 'Imagen Personal,',
    title3: 'Impulsada por IA',
    sub: 'AgentTefi analiza tu rostro, tono de piel, cuerpo, estilo y objetivos para darte inteligencia de imagen personalizada que transforma cómo te presentas.',
    cta: 'Comenzar',
    how: 'Cómo Funciona',
    rated: 'Calificada 4.9 por +2,000 miembros',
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
    launch: 'Lançamento Agosto 2026',
    eyebrow: 'Consultor de Imagem com IA',
    title1: 'Inteligência de',
    title2: 'Imagem Pessoal,',
    title3: 'Movida por IA',
    sub: 'A AgentTefi analisa seu rosto, tom de pele, corpo, estilo e objetivos para entregar inteligência de imagem personalizada que transforma como você se apresenta.',
    cta: 'Começar',
    how: 'Como Funciona',
    rated: 'Avaliada 4.9 por +2.000 membros',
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

export default function HeroV2() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;
  const navigate = useNavigate();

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
    <section className="relative bg-[#F4EFE8] overflow-hidden pt-32 sm:pt-36 pb-16 min-h-[86vh] flex items-center">
      {/* Background video — soft-focus + scale reads as cinematic depth, not low-res */}
      <div className="absolute inset-0 overflow-hidden">
        <video src="/video/hero.mp4" poster={IMG.heroPortrait} autoPlay muted loop playsInline
          className="w-full h-full object-cover scale-[1.08]"
          style={{ filter: 'blur(2.2px) saturate(1.06) contrast(1.02)' }} />
      </div>
      {/* Readability scrim — strong behind the text, clears right so the video shows */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(244,239,232,0.9) 0%, rgba(244,239,232,0.62) 32%, rgba(244,239,232,0.22) 58%, rgba(244,239,232,0.05) 82%)' }} />
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#F4EFE8] to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F4EFE8] to-transparent pointer-events-none" />
      {/* cinematic vignette + fine film grain */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 95% 88% at 55% 45%, transparent 55%, rgba(23,20,15,0.16) 100%)' }} />
      <div className="absolute inset-0 pointer-events-none opacity-[0.05] mix-blend-overlay" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", backgroundSize: '220px 220px' }} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 55% 45% at 82% 18%, rgba(168,135,74,0.10), transparent 70%)' }} />

      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 sm:px-10">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_640px] gap-10 lg:gap-12 items-center">
          {/* HEADLINE */}
          <div>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="mb-5">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#A8874A]/35 bg-[#A8874A]/[0.08] px-4 py-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A8874A] animate-pulse-dot" />
                <span className="text-[10px] tracking-[0.3em] uppercase text-[#8C6D35] font-medium">{t.launch}</span>
              </span>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease, delay: 0.08 }} className="inline-flex items-center gap-2 mb-7">
              <span className="w-6 h-px bg-[#A8874A]" />
              <span className="text-[11px] tracking-[0.28em] uppercase text-[#A8874A] font-medium">{t.eyebrow}</span>
            </motion.div>

            <h1 className="font-serif display text-[3rem] sm:text-[3.9rem] lg:text-[4.7rem] leading-[1.0] text-[#211C18]">
              {[t.title1, t.title2].map((line, i) => (
                <motion.span key={i} className="block" initial={{ opacity: 0, y: 28, letterSpacing: '0.08em' }} animate={{ opacity: 1, y: 0, letterSpacing: '-0.028em' }} transition={{ duration: 0.9, ease, delay: 0.1 + i * 0.1 }}>{line}</motion.span>
              ))}
              <motion.span className="block italic text-gold-sweep" initial={{ opacity: 0, y: 28, letterSpacing: '0.08em' }} animate={{ opacity: 1, y: 0, letterSpacing: '-0.028em' }} transition={{ duration: 0.9, ease, delay: 0.32 }}>{t.title3}</motion.span>
            </h1>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }} className="mt-7 max-w-[470px] text-[15px] sm:text-[16px] leading-[1.75] text-[#5A5249]">{t.sub}</motion.p>

            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.62 }} className="mt-9 flex flex-wrap items-center gap-4">
              <button onClick={() => navigate('/onboarding')} className="inline-flex items-center gap-2 rounded-full bg-[#211C18] text-white text-[12px] tracking-[0.14em] uppercase font-medium px-8 py-4 hover:bg-[#3a322a] hover:-translate-y-0.5 transition-all duration-200">
                {t.cta} <ArrowRight size={15} />
              </button>
              <button onClick={seeHow} className="inline-flex items-center rounded-full border border-[#211C18]/30 text-[#211C18] text-[12px] tracking-[0.14em] uppercase font-medium px-7 py-4 hover:bg-[#211C18] hover:text-white transition-all duration-200">
                {t.how}
              </button>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.8 }} className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-3">
                {AVATARS.map((src, i) => <img key={i} src={src} alt="" className="w-9 h-9 rounded-full object-cover object-top border-2 border-[#F4EFE8]" />)}
              </div>
              <div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={13} className="text-[#A8874A]" fill="currentColor" />)}
                </div>
                <p className="text-[11px] text-[#5A5249] mt-1">{t.rated}</p>
              </div>
            </motion.div>
          </div>

          {/* right column intentionally open — the video lives in the background; floating analysis chips give it the AI moment */}
          <div className="relative hidden lg:block h-[380px] pointer-events-none">
            <ImageAnalysisOverlay labels={t.labels} />
          </div>
        </div>

        {/* trust bar */}
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.0 }} className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {t.chips.map(({ icon: Icon, label, sub }) => (
            <div key={label} className="flex items-center gap-3.5 rounded-2xl bg-white/55 border border-[#2A2420]/6 px-5 py-4 backdrop-blur-sm">
              <span className="flex items-center justify-center w-11 h-11 rounded-full bg-[#211C18] text-[#E7D3CB] flex-shrink-0"><Icon size={18} /></span>
              <div className="min-w-0">
                <p className="text-[13px] font-medium text-[#211C18] leading-tight">{label}</p>
                <p className="text-[11px] text-[#8C7B6B] leading-tight mt-0.5">{sub}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
