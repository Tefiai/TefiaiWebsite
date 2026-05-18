import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const people = [
  {
    img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/74d88ed9d_img6d_community_woman_morning.jpg',
    role_en: 'The Working Mom', role_es: 'La Mamá Trabajadora', role_pt: 'A Mãe',
    quote_en: '"Mornings should be simple."',
    quote_es: '"Las mañanas deberían ser simples."',
    quote_pt: '"Manhãs deveriam ser simples."',
    tall: true,
  },
  {
    img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/a4e75ca46_b5_08_couple_styling.jpg',
    role_en: 'The Couple', role_es: 'La Pareja', role_pt: 'O Casal',
    quote_en: '"Effortlessly put-together."',
    quote_es: '"Impecables sin esfuerzo."',
    quote_pt: '"Impecáveis sem esforço."',
    tall: false,
  },
  {
    img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/781378af3_b5_05_closet_full_nothing_wear.jpg',
    role_en: 'The Frustrated', role_es: 'La Frustrada', role_pt: 'A Frustrada',
    quote_en: '"Full closet. Empty confidence."',
    quote_es: '"Clóset lleno. Confianza vacía."',
    quote_pt: '"Guarda-roupa cheio. Confiança vazia."',
    tall: false,
  },
  {
    img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/e943a6fdc_b6_09_sitting_floor_overwhelmed.jpg',
    role_en: 'The Overwhelmed', role_es: 'La Agotada', role_pt: 'A Sobrecarregada',
    quote_en: '"Clothes everywhere. Nothing works."',
    quote_es: '"Ropa por todos lados. Nada sirve."',
    quote_pt: '"Roupas em todo lugar. Nada funciona."',
    tall: true,
  },
  {
    img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/ecac58e15_b4_02_wrong_colors_wearing.jpg',
    role_en: 'Style-Seeker', role_es: 'La Buscadora', role_pt: 'Em Busca',
    quote_en: '"I have everything. And nothing."',
    quote_es: '"Tengo todo. Y nada."',
    quote_pt: '"Tenho tudo. E nada."',
    tall: false,
  },
  {
    img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/26e8d18a9_trends_01_quiet_luxury.jpg',
    role_en: 'The Minimalist', role_es: 'La Minimalista', role_pt: 'A Minimalista',
    quote_en: '"Less, but perfect."',
    quote_es: '"Menos, pero perfecto."',
    quote_pt: '"Menos, mas perfeito."',
    tall: false,
  },
];

const headings = {
  en: { label: 'The Community', h: 'Every wardrobe.', hi: 'Every life.' },
  es: { label: 'La Comunidad', h: 'Cada guardarropa.', hi: 'Cada vida.' },
  pt: { label: 'A Comunidade', h: 'Cada guarda-roupa.', hi: 'Cada vida.' },
};

export default function CommunitySection() {
  const { lang } = useLang();
  const t = headings[lang] ?? headings.en;

  return (
    <section className="py-24 sm:py-40 bg-[#0C0A08] overflow-hidden relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C4A882]/25 to-transparent" />
      <div className="max-w-7xl mx-auto px-6 sm:px-12">

        {/* Header */}
        <motion.div
          className="mb-14 sm:mb-20"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        >
          <p className="text-[10px] tracking-[0.45em] uppercase text-[#C4A882]/80 mb-5">{t.label}</p>
          <h2 className="font-serif text-4xl sm:text-5xl text-white leading-[1.04]">
            {t.h}<br /><span className="italic text-white/30">{t.hi}</span>
          </h2>
        </motion.div>

        {/* Mosaic grid — alternating heights */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-2.5 items-end">
          {people.map((p, i) => {
            const role = lang === 'es' ? p.role_es : lang === 'pt' ? p.role_pt : p.role_en;
            const quote = lang === 'es' ? p.quote_es : lang === 'pt' ? p.quote_pt : p.quote_en;
            return (
              <motion.div
                key={i}
                className="group relative overflow-hidden cursor-default"
                style={{ borderRadius: '3px' }}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 1.1, delay: i * 0.07 }}
              >
                <div className={`overflow-hidden ${p.tall ? 'aspect-[2/3.4]' : 'aspect-[2/2.6]'}`}>
                  <motion.img
                    src={p.img}
                    alt={role}
                    className="w-full h-full object-cover object-center"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                </div>

                {/* Gradient overlay */}
                <div className="absolute inset-0 transition-all duration-700" style={{
                  background: 'linear-gradient(to top, rgba(4,3,1,0.97) 0%, rgba(4,3,1,0.52) 38%, rgba(4,3,1,0.12) 62%, transparent 100%)'
                }} />

                {/* Hover gold shimmer */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{ background: 'linear-gradient(145deg, rgba(196,168,130,0.1) 0%, transparent 55%)' }}
                />

                {/* Top edge highlight on hover */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C4A882]/0 to-transparent group-hover:via-[#C4A882]/30 transition-all duration-700" />

                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
                  <p className="text-[#C4A882] text-[7px] sm:text-[8px] tracking-[0.38em] uppercase mb-2 opacity-80 group-hover:opacity-100 transition-opacity duration-500">{role}</p>
                  <p className="font-serif text-[10px] sm:text-[12px] text-white/88 leading-snug italic group-hover:text-white transition-colors duration-500">{quote}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}