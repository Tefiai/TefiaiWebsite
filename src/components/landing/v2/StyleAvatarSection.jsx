import React, { useState } from 'react';
import { useLang } from '@/lib/LanguageContext';
import { TextLink, Caption } from './ui';
import LazyVideo from './LazyVideo';

// Interactive archetype picker — pick a direction, the description and palette follow.
const ARCHETYPES = [
  { name: 'Minimal Luxury', desc: 'Elevated, refined, timeless staples with quiet modern polish.', palette: ['#F4EEE5', '#C8A98A', '#6F5A45', '#111111'], match: 94 },
  { name: 'Street Chic',    desc: 'Bold, directional, trend-forward with an urban edge.',         palette: ['#111111', '#FFFFFF', '#B08A6A', '#6E6E6E'], match: 88 },
  { name: 'Resort Muse',    desc: 'Relaxed luxury in warm, vacation-ready neutrals.',             palette: ['#FFF7E8', '#D9B88F', '#A8754F', '#6B4E3D'], match: 90 },
];

const copy = {
  en: { eyebrow: 'Style Avatar', title: 'A digital twin of your taste.', sub: 'Pick a direction and watch your profile shift — body, colour, and lifestyle resolved into one living style identity.', cta: 'Build my style avatar', match: 'match', dna: 'Style DNA' },
  es: { eyebrow: 'Avatar de Estilo', title: 'Un gemelo digital de tu gusto.', sub: 'Elige una dirección y mira tu perfil cambiar — cuerpo, color y estilo de vida en una identidad viva.', cta: 'Crear mi avatar', match: 'afinidad', dna: 'ADN de estilo' },
  pt: { eyebrow: 'Avatar de Estilo', title: 'Um gêmeo digital do seu gosto.', sub: 'Escolha uma direção e veja seu perfil mudar — corpo, cor e estilo de vida em uma identidade viva.', cta: 'Criar meu avatar', match: 'afinidade', dna: 'DNA de estilo' },
};

export default function StyleAvatarSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;
  const [i, setI] = useState(0);
  const a = ARCHETYPES[i];

  return (
    <section id="style-avatar" className="bg-[#FFFFFF] py-24 sm:py-32 px-6 sm:px-10 overflow-hidden">
      <div className="max-w-[1320px] mx-auto grid lg:grid-cols-[1fr_560px] gap-14 lg:gap-20 items-center">
        <div>
          <p className="flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-[#6E6457]">
            <span className="text-[#0E0E0E]">04</span><span className="w-6 h-px bg-[#0E0E0E]/30" />{t.eyebrow}
          </p>
          <h2 className="font-serif text-[2.1rem] sm:text-[2.9rem] leading-[1.08] text-[#0E0E0E] mt-6 text-balance">{t.title}</h2>
          <p className="text-[#5E5A54] text-[15px] leading-[1.75] mt-6 max-w-[440px]">{t.sub}</p>

          {/* archetypes — quiet tabs, underline marks the choice */}
          <div className="mt-9 flex flex-wrap gap-x-5 sm:gap-x-7 gap-y-3 border-b border-[#0E0E0E]/10 max-w-[460px]" role="tablist">
            {ARCHETYPES.map((x, idx) => (
              <button key={x.name} role="tab" aria-selected={idx === i} onClick={() => setI(idx)}
                className={`-mb-px pb-3 text-[10px] sm:text-[10.5px] tracking-[0.14em] sm:tracking-[0.2em] uppercase border-b transition-colors duration-300 ${idx === i ? 'text-[#0E0E0E] border-[#0E0E0E]' : 'text-[#807A71] border-transparent hover:text-[#0E0E0E]'}`}>
                {x.name}
              </button>
            ))}
          </div>

          {/* live description + palette for the selected archetype */}
          <div className="max-w-[460px] pt-5">
            <p className="font-serif italic font-normal text-[1.25rem] leading-[1.45] text-[#2E2D2A]">{a.desc}</p>
            <div className="mt-5 flex items-center gap-2.5">
              {a.palette.map((c) => <span key={c} className="w-8 h-8 rounded-full ring-1 ring-[#0E0E0E]/[0.08]" style={{ background: c }} />)}
              <span className="ml-auto text-[10px] tracking-[0.22em] uppercase text-[#6E6457]">{a.match}% {t.match}</span>
            </div>
          </div>

          <div className="mt-10"><TextLink to="/style-avatar">{t.cta}</TextLink></div>
        </div>

        <div>
          <div className="relative rounded-[2px] overflow-hidden bg-[#121211]" style={{ aspectRatio: '864 / 496' }}>
            <LazyVideo src="/video/style-avatar-v4.mp4" poster="/video/poster-style-avatar-v4.jpg" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          <Caption n="Fig. 04">{a.name} · {t.dna} {a.match}%</Caption>
        </div>
      </div>
    </section>
  );
}
