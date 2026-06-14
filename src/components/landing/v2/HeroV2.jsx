import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Sparkles, TrendingUp, Shirt, Star, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';
import { IMG, PEOPLE } from '@/lib/v2assets';
import ImageAnalysisOverlay from './ImageAnalysisOverlay';

const copy = {
  en: {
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

  return (
    <section className="relative bg-[#F4EFE8] overflow-hidden pt-28 sm:pt-32 pb-12">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 50% 40% at 80% 20%, rgba(168,135,74,0.10), transparent 70%)' }} />

      <div className="relative max-w-[1320px] mx-auto px-6 sm:px-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* LEFT */}
          <div>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }} className="inline-flex items-center gap-2 mb-7">
              <span className="w-6 h-px bg-[#A8874A]" />
              <span className="text-[11px] tracking-[0.28em] uppercase text-[#A8874A] font-medium">{t.eyebrow}</span>
            </motion.div>

            <h1 className="font-serif text-[2.7rem] sm:text-[3.6rem] lg:text-[4.4rem] leading-[1.02] text-[#211C18]">
              {[t.title1, t.title2].map((line, i) => (
                <motion.span key={i} className="block" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.1 + i * 0.1 }}>{line}</motion.span>
              ))}
              <motion.span className="block italic text-[#A8874A]" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.32 }}>{t.title3}</motion.span>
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

          {/* RIGHT — portrait with analysis overlay */}
          <motion.div initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, ease }} className="relative">
            <div className="relative rounded-[28px] overflow-hidden aspect-[4/5] max-w-[480px] mx-auto lg:ml-auto shadow-[0_40px_80px_-30px_rgba(33,28,24,0.4)]">
              <img src={IMG.heroPortrait} alt="AgentTefi image intelligence" className="w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(23,20,15,0.18), transparent 50%)' }} />
              <ImageAnalysisOverlay labels={t.labels} />
            </div>
          </motion.div>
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
