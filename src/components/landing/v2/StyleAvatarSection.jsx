import React from 'react';
import { Check } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { Btn } from './ui';

const DIRECTIONS = ['Minimal Luxury', 'Old Money', 'Soft Feminine', 'Street Chic', 'Corporate Elegant', 'Resort Muse'];
const DNA = ['#F4EEE5', '#C8A98A', '#5A4636', '#211C18'];

const copy = {
  en: {
    eyebrow: 'Style Avatar',
    title: 'A Digital Twin of Your Taste',
    sub: 'Body, lifestyle, colour, and intent — resolved into one living style profile. Every recommendation across AgentTefi flows from it.',
    steps: ['Body & fit mapped', 'Lifestyle & calendar', 'Colour season locked', 'Style DNA generated'],
    dna: 'Your Style DNA', primary: 'Primary', secondary: 'Secondary', conf: 'Confidence',
    cta: 'Build My Style Avatar',
  },
  es: {
    eyebrow: 'Avatar de Estilo',
    title: 'Un Gemelo Digital de Tu Gusto',
    sub: 'Cuerpo, estilo de vida, color e intención — resueltos en un perfil de estilo vivo. Cada recomendación de AgentTefi nace de él.',
    steps: ['Cuerpo y talla mapeados', 'Estilo de vida y agenda', 'Estación de color fijada', 'ADN de estilo generado'],
    dna: 'Tu ADN de Estilo', primary: 'Primario', secondary: 'Secundario', conf: 'Confianza',
    cta: 'Crear Mi Avatar',
  },
  pt: {
    eyebrow: 'Avatar de Estilo',
    title: 'Um Gêmeo Digital do Seu Gosto',
    sub: 'Corpo, estilo de vida, cor e intenção — resolvidos em um perfil de estilo vivo. Cada recomendação da AgentTefi nasce dele.',
    steps: ['Corpo e caimento mapeados', 'Estilo de vida e agenda', 'Estação de cor definida', 'DNA de estilo gerado'],
    dna: 'Seu DNA de Estilo', primary: 'Primário', secondary: 'Secundário', conf: 'Confiança',
    cta: 'Criar Meu Avatar',
  },
};

export default function StyleAvatarSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;

  return (
    <section id="style-avatar" className="bg-[#F4EFE8] py-20 sm:py-28 px-6 sm:px-10 overflow-hidden">
      <div className="max-w-[1320px] mx-auto grid lg:grid-cols-[1fr_560px] gap-12 lg:gap-16 items-center">
        {/* Left — copy + build steps + DNA card */}
        <div>
          <span className="text-[11px] tracking-[0.3em] uppercase text-[#A8874A]">{t.eyebrow}</span>
          <h2 className="font-serif text-[2.1rem] sm:text-[3rem] leading-[1.08] text-[#211C18] mt-4">{t.title}</h2>
          <p className="text-[#5A5249] text-[15px] leading-[1.7] mt-5 max-w-[520px]">{t.sub}</p>

          <div className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-3.5 max-w-[520px]">
            {t.steps.map((s) => (
              <div key={s} className="flex items-center gap-3">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#211C18] text-[#E8D4A8] flex-shrink-0"><Check size={12} /></span>
                <span className="text-[13.5px] text-[#3a322a]">{s}</span>
              </div>
            ))}
          </div>

          {/* Style DNA card */}
          <div className="mt-9 rounded-2xl bg-white border border-[#2A2420]/8 p-6 shadow-[0_24px_50px_-30px_rgba(33,28,24,0.35)] max-w-[520px]">
            <div className="flex items-center justify-between">
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#8C7B6B]">{t.dna}</p>
              <span className="text-[11px] font-semibold text-[#A8874A]">92% {t.conf}</span>
            </div>
            <div className="mt-4 flex items-end justify-between gap-6">
              <div>
                <p className="font-serif text-[1.5rem] text-[#211C18] leading-none">Minimal Luxury</p>
                <p className="text-[12px] text-[#8C7B6B] mt-1.5">{t.primary} · <span className="text-[#5A5249]">Modern Classic</span> {t.secondary.toLowerCase()}</p>
              </div>
              <div className="flex gap-1.5">
                {DNA.map((c) => <span key={c} className="w-7 h-7 rounded-full ring-1 ring-black/5" style={{ background: c }} />)}
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {DIRECTIONS.map((d, i) => (
                <span key={d} className={`text-[11px] px-3 py-1.5 rounded-full border ${i === 0 ? 'bg-[#211C18] text-white border-[#211C18]' : 'border-[#2A2420]/12 text-[#5A5249]'}`}>{d}</span>
              ))}
            </div>
          </div>

          <div className="mt-9"><Btn to="/style-avatar">{t.cta}</Btn></div>
        </div>

        {/* Right — HD portrait in the house frame */}
        <div className="relative">
          <div className="absolute -inset-6 rounded-[40px] pointer-events-none" style={{ background: 'radial-gradient(ellipse 65% 65% at 55% 40%, rgba(168,135,74,0.2), transparent 72%)', filter: 'blur(26px)' }} />
          <div className="relative rounded-[26px] overflow-hidden ring-1 ring-[#211C18]/10 border border-white/50 shadow-[0_50px_100px_-32px_rgba(33,28,24,0.5)]">
            <img src="/ui/look-1.jpg" alt="Style Avatar portrait — Minimal Luxury direction" className="w-full h-auto" loading="lazy" />
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(23,20,15,0.28), transparent 55%)' }} />
          </div>
          <div className="absolute -bottom-4 left-5 flex items-center gap-2 rounded-full bg-white/92 backdrop-blur-sm border border-[#211C18]/8 px-4 py-2 shadow-[0_14px_30px_-12px_rgba(33,28,24,0.4)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A8874A] animate-pulse-dot" />
            <span className="text-[10.5px] tracking-[0.16em] uppercase text-[#3a322a] font-medium">Style DNA · 92%</span>
          </div>
        </div>
      </div>
    </section>
  );
}
