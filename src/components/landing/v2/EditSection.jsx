import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { TextLink } from './ui';

// The Tefi edit — an editorial pause between the hero and the product: real looks,
// quiet captions. HD sources (1000×1250) so every tile stays crisp on retina phones.
const LOOKS = [
  { img: '/ui/edit-mirror.jpg', key: 'work' },
  { img: '/ui/edit-arcade.jpg', key: 'weekend' },
  { img: '/ui/edit-closet.jpg', key: 'everyday' },
];

const copy = {
  en: {
    eyebrow: 'The Tefi edit', title: 'Dressed for the life you actually live.', link: 'Build my profile',
    looks: {
      work: ['Decided in a minute.', 'Workday · silk shirt, wide trouser'],
      weekend: ['Lunch at the Palais-Royal.', 'Weekend · tailored wool coats'],
      everyday: ['A closet that finally makes sense.', 'Every day · built from what you own'],
    },
  },
  es: {
    eyebrow: 'La selección Tefi', title: 'Vestida para la vida que realmente vives.', link: 'Crear mi perfil',
    looks: {
      work: ['Decidido en un minuto.', 'Oficina · camisa de seda, pantalón amplio'],
      weekend: ['Almuerzo en el Palais-Royal.', 'Fin de semana · abrigos de lana a medida'],
      everyday: ['Un clóset que por fin tiene sentido.', 'Cada día · con lo que ya tienes'],
    },
  },
  pt: {
    eyebrow: 'A seleção Tefi', title: 'Vestida para a vida que você realmente vive.', link: 'Criar meu perfil',
    looks: {
      work: ['Decidido em um minuto.', 'Trabalho · camisa de seda, calça ampla'],
      weekend: ['Almoço no Palais-Royal.', 'Fim de semana · casacos de lã sob medida'],
      everyday: ['Um closet que finalmente faz sentido.', 'Todo dia · com o que você já tem'],
    },
  },
};

export default function EditSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;

  return (
    <section id="edit" className="bg-[#F7F3EC] pt-20 sm:pt-28 pb-20 sm:pb-28">
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 flex flex-col sm:flex-row sm:items-end justify-between gap-7">
        <div>
          <p className="flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-[#6E6457]">
            <span className="w-6 h-px bg-[#0E0E0E]/30" />{t.eyebrow}
          </p>
          <h2 className="font-serif text-[2.2rem] sm:text-[3.1rem] leading-[1.06] text-[#0E0E0E] mt-5 max-w-[640px] text-balance">{t.title}</h2>
        </div>
        <TextLink to="/onboarding" className="self-start sm:self-auto shrink-0">{t.link}</TextLink>
      </div>

      {/* desktop: three-up grid · phones: a swipeable rail that peeks the next look */}
      <div className="mt-12 sm:mt-16 max-w-[1320px] mx-auto">
        <div className="flex lg:grid lg:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-px-6 sm:scroll-px-10 px-6 sm:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {LOOKS.map((l, i) => {
            const [title, sub] = t.looks[l.key];
            return (
              <figure key={l.key} className="group shrink-0 w-[80%] sm:w-[46%] lg:w-auto snap-start">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#EFEAE2]">
                  <img src={l.img} alt={title} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]" />
                </div>
                <figcaption className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-serif text-[1.3rem] leading-snug text-[#0E0E0E]">{title}</p>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#807A71] mt-1.5">{sub}</p>
                  </div>
                  <span className="text-[10px] tracking-[0.22em] text-[#0E0E0E]/45 mt-2">0{i + 1}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
