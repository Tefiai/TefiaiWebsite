import React, { useState } from 'react';
import { useLang } from '@/lib/LanguageContext';
import { Btn } from './ui';

// Interactive archetype picker. Portraits are non-repeating (look-2/3/5;
// Try-On uses look-1/4/6), so nothing doubles up on the page.
const ARCHETYPES = [
  { name: 'Minimal Luxury', desc: 'Elevated, refined, timeless staples with quiet modern polish.', img: '/ui/look-2.jpg', palette: ['#F4EEE5', '#C8A98A', '#6F5A45', '#111111'], match: 94 },
  { name: 'Street Chic',    desc: 'Bold, directional, trend-forward with an urban edge.',         img: '/ui/look-3.jpg', palette: ['#111111', '#FFFFFF', '#B08A6A', '#6E6E6E'], match: 88 },
  { name: 'Resort Muse',    desc: 'Relaxed luxury in warm, vacation-ready neutrals.',             img: '/ui/look-5.jpg', palette: ['#FFF7E8', '#D9B88F', '#A8754F', '#6B4E3D'], match: 90 },
];

const copy = {
  en: { eyebrow: 'Style Avatar', title: 'A Digital Twin of Your Taste', sub: 'Pick a direction and watch your profile shift — body, colour, and lifestyle resolved into one living style identity.', cta: 'Build My Style Avatar', match: 'match' },
  es: { eyebrow: 'Avatar de Estilo', title: 'Un Gemelo Digital de Tu Gusto', sub: 'Elige una dirección y mira tu perfil cambiar — cuerpo, color y estilo de vida en una identidad viva.', cta: 'Crear Mi Avatar', match: 'afinidad' },
  pt: { eyebrow: 'Avatar de Estilo', title: 'Um Gêmeo Digital do Seu Gosto', sub: 'Escolha uma direção e veja seu perfil mudar — corpo, cor e estilo de vida em uma identidade viva.', cta: 'Criar Meu Avatar', match: 'afinidade' },
};

export default function StyleAvatarSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;
  const [i, setI] = useState(0);
  const a = ARCHETYPES[i];

  return (
    <section id="style-avatar" className="bg-[#F7F3EC] py-20 sm:py-28 px-6 sm:px-10 overflow-hidden">
      <div className="max-w-[1320px] mx-auto grid lg:grid-cols-[1fr_520px] gap-12 lg:gap-16 items-center">
        <div>
          <span className="inline-flex items-center gap-2.5 text-[11px] tracking-[0.3em] uppercase text-[#6E6457]"><span className="w-6 h-px bg-[#6E6457]" />{t.eyebrow}</span>
          <h2 className="font-serif text-[2rem] sm:text-[2.7rem] leading-[1.1] text-[#0E0E0E] mt-4">{t.title}</h2>
          <p className="text-[#5E5A54] text-[15px] leading-[1.7] mt-5 max-w-[440px]">{t.sub}</p>

          {/* clickable archetypes */}
          <div className="mt-7 flex flex-wrap gap-2.5">
            {ARCHETYPES.map((x, idx) => (
              <button key={x.name} onClick={() => setI(idx)}
                className={`text-[11px] tracking-[0.12em] uppercase px-4 py-2.5 rounded-[2px] border transition-colors duration-300 ${idx === i ? 'bg-[#0E0E0E] text-white border-[#0E0E0E]' : 'border-[#1A1918]/15 text-[#5E5A54] hover:border-[#0E0E0E]/40'}`}>
                {x.name}
              </button>
            ))}
          </div>

          {/* live description + palette for the selected archetype */}
          <div className="mt-6 rounded-[4px] bg-white border border-[#1A1918]/8 p-5 max-w-[440px] shadow-[0_20px_44px_-28px_rgba(14,14,14,0.35)]">
            <p className="text-[14px] text-[#2E2D2A] leading-[1.6]">{a.desc}</p>
            <div className="mt-4 flex items-center gap-1.5">
              {a.palette.map((c) => <span key={c} className="w-7 h-7 rounded-full ring-1 ring-black/5" style={{ background: c }} />)}
              <span className="ml-auto text-[11px] font-semibold text-[#6E6457]">{a.match}% {t.match}</span>
            </div>
          </div>

          <div className="mt-8"><Btn to="/style-avatar">{t.cta}</Btn></div>
        </div>

        <div className="relative">
          <div className="relative rounded-[6px] overflow-hidden bg-[#121211] ring-1 ring-[#0E0E0E]/10 border border-white/50 shadow-[0_28px_56px_-38px_rgba(14,14,14,0.28)]" style={{ aspectRatio: '864 / 496' }}>
            <video src="/video/style-avatar-v3.mp4" autoPlay muted loop playsInline preload="none" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(18,18,17,0.3), transparent 55%)' }} />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <span className="font-serif text-[1.15rem] text-white">{a.name}</span>
              <span className="flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-sm px-3 py-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A89784]" />
                <span className="text-[10px] tracking-[0.14em] uppercase text-[#2E2D2A] font-medium">Style DNA · {a.match}%</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
