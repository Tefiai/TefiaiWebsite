import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

// Uploaded brand imagery for each pillar
const DRAPING_IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/ecac58e15_b4_02_wrong_colors_wearing.jpg';
const CAPSULE_IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/a4e75ca46_b5_08_couple_styling.jpg';
const POWER_IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/e943a6fdc_b6_09_sitting_floor_overwhelmed.jpg';
const PALETTE_IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/248020411_a60c3bcb-9f4a-456a-89bc-7cd329b1460f.png';
const TRENDS_IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/ba2192bf3_image_08_clothes_flatlay.png';

const pillars = [
  {
    roman: 'I',
    title_en: '12-Season Color Analysis',
    title_es: 'Análisis de Color de 12 Temporadas',
    desc_en: 'Personalized palettes built on your undertone, eyes, and hair — not generic seasons.',
    desc_es: 'Paletas personalizadas basadas en tu subtono, ojos y cabello — no en temporadas genéricas.',
    img: DRAPING_IMG,
  },
  {
    roman: 'II',
    title_en: 'Enclothed Cognition',
    title_es: 'Cognición Vestimentaria',
    desc_en: 'Science-backed styling that changes how you look and how you feel walking into a room.',
    desc_es: 'Estilismo respaldado por la ciencia que transforma cómo te ves y cómo te sientes.',
    img: POWER_IMG,
  },
  {
    roman: 'III',
    title_en: 'Capsule Wardrobe Intelligence',
    title_es: 'Inteligencia de Guardarropa Cápsula',
    desc_en: 'The 60-30-10 rule applied to your actual closet, not a magazine fantasy.',
    desc_es: 'La regla 60-30-10 aplicada a tu clóset real, no a una fantasía de revista.',
    img: CAPSULE_IMG,
  },
];

export default function ScienceSection() {
  const { lang } = useLang();

  return (
    <section className="bg-[#1C1A17]">

      {/* Header */}
      <div className="max-w-6xl mx-auto px-6 sm:px-12 pt-28 sm:pt-44 pb-16 sm:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1 }}
        >
          <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/70 mb-6">The Methodology</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end">
            <h2 className="font-serif text-4xl sm:text-5xl text-white leading-[1.06]">
              {lang === 'en' ? (
                <>Built on the world's most advanced<br /><span className="italic text-white/38">personal styling knowledge.</span></>
              ) : (
                <>Basado en el conocimiento de estilismo personal<br /><span className="italic text-white/38">más avanzado del mundo.</span></>
              )}
            </h2>
            <p className="text-white/38 text-base leading-relaxed">
              {lang === 'en'
                ? "AgentTefi is built on the methodology of Stephanie Saade — world authority in Closet Technology and Ultra-Luxury Styling. Her 23-module master framework covers advanced color theory, body psychology, and luxury fashion intelligence."
                : "AgentTefi está construido sobre la metodología de Stephanie Saade — autoridad mundial en Tecnología de Clóset y Estilismo Ultra-Lux. Su marco maestro de 23 módulos cubre teoría avanzada del color, psicología corporal e inteligencia de moda de lujo."}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Color palette feature — full bleed */}
      <motion.div
        className="relative overflow-hidden mx-6 sm:mx-12 mb-4"
        style={{ borderRadius: '3px' }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      >
        <img
          src={PALETTE_IMG}
          alt="AgentTefi 12-Season Color Analysis — Winter palette"
          className="w-full h-[55vh] sm:h-[70vh] object-cover object-center"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to right, rgba(10,8,5,0.7) 0%, rgba(10,8,5,0.1) 60%, transparent 100%)'
        }} />
        <div className="absolute inset-0 flex items-center">
          <div className="px-12 sm:px-20 max-w-lg">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: 0.3 }}
            >
              <p className="text-[9px] tracking-[0.5em] uppercase text-[#C4A882]/70 mb-4">
                {lang === 'en' ? 'Your Palette Is Power' : 'Tu Paleta es Poder'}
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl text-white leading-[1.08] mb-4">
                {lang === 'en' ? (
                  <>The exact colors<br /><span className="italic text-white/40">that make you glow.</span></>
                ) : (
                  <>Los colores exactos<br /><span className="italic text-white/40">que te hacen brillar.</span></>
                )}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">
                {lang === 'en'
                  ? '12-season analysis. Not just warm or cool — your precise sub-season, draping palette, and power colors.'
                  : 'Análisis de 12 temporadas. No solo cálido o frío — tu sub-temporada precisa, paleta de drapeado y colores de poder.'}
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Trend Intelligence panel */}
      <motion.div
        className="mx-6 sm:mx-12 mb-4 bg-[#1C1A17] flex flex-col lg:flex-row items-center px-10 sm:px-20 py-16 gap-14"
        style={{ borderRadius: '3px' }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      >
        <div className="flex-1">
          <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/60 mb-6">
            {lang === 'en' ? 'Trend Intelligence' : lang === 'es' ? 'Inteligencia de Tendencias' : 'Inteligência de Tendências'}
          </p>
          <h3 className="font-serif text-3xl sm:text-4xl text-white leading-[1.08] mb-5">
            {lang === 'en' ? (
              <>What is now.<br /><span className="italic text-white/35">Filtered for you.</span></>
            ) : lang === 'es' ? (
              <>Lo que está ahora.<br /><span className="italic text-white/35">Filtrado para ti.</span></>
            ) : (
              <>O que é agora.<br /><span className="italic text-white/35">Filtrado para você.</span></>
            )}
          </h3>
          <p className="text-white/38 text-sm leading-relaxed max-w-md">
            {lang === 'en'
              ? 'AgentTefi tracks what is relevant in fashion — and tells you only what works for your body, your colors, and your life.'
              : lang === 'es'
              ? 'AgentTefi rastrea lo que es relevante en moda — y te dice solo lo que funciona para tu cuerpo, tus colores y tu vida.'
              : 'O AgentTefi acompanha o que é relevante na moda — e te diz apenas o que funciona para seu corpo, suas cores e sua vida.'}
          </p>
        </div>
        <div className="flex-1 flex justify-center">
          <img
            src={TRENDS_IMG}
            alt="AgentTefi Trend Intelligence — What Is Now"
            className="w-full max-w-sm rounded-sm object-cover"
            style={{ maxHeight: '420px' }}
            loading="eager"
            decoding="async"
          />
        </div>
      </motion.div>

      {/* Three pillars grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/6 mx-6 sm:mx-12 mb-28 sm:mb-44">
        {pillars.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.14 }}
            className="bg-[#1C1A17] overflow-hidden group"
          >
            <div className="overflow-hidden h-48">
              <motion.img
                src={p.img}
                alt={lang === 'en' ? p.title_en : p.title_es}
                className="w-full h-full object-cover object-center"
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />
            </div>
            <div className="px-8 py-8">
              <span className="font-serif text-[#C4A882]/35 text-3xl block mb-5">{p.roman}</span>
              <h3 className="text-white font-serif text-xl mb-3">
                {lang === 'en' ? p.title_en : p.title_es}
              </h3>
              <p className="text-white/38 text-sm leading-relaxed">
                {lang === 'en' ? p.desc_en : p.desc_es}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}