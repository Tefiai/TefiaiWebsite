import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

// Step-specific images — each tells the story of that step
const STEP_IMAGES = [
  {
    src: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/2006227e4_image_scanner_ui.png',
    alt: 'Woman scanning closet with AgentTefi AI',
    pos: 'object-center',
  },
  {
    src: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/cb1428ea8_image_new_02_coffee_outfit.png',
    alt: 'Morning routine with AgentTefi outfit suggestions',
    pos: 'object-top',
  },
  {
    src: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/349889e98_image_b2_09.png',
    alt: 'AgentTefi weekly outfits planner',
    pos: 'object-center',
  },
];

const STEPS = {
  en: [
    {
      num: '01',
      title: 'Photograph your closet',
      tagline: 'Your wardrobe, digitized.',
      desc: 'Take photos of everything you own. AgentTefi uses AI to catalog every piece — by color, fabric, occasion, and season — in minutes.',
      detail: 'No manual tagging. No spreadsheets. Just point, shoot, and your entire wardrobe becomes searchable.',
    },
    {
      num: '02',
      title: 'Tell it your life',
      tagline: 'It learns what you need.',
      desc: 'Your calendar, your climate, your body, your preferences. AgentTefi builds a living profile that understands you — not just your clothes.',
      detail: "The more you use it, the sharper it gets. It remembers what you loved, what flopped, and what you've never actually worn.",
    },
    {
      num: '03',
      title: 'Get dressed with certainty',
      tagline: 'Every day. Every occasion.',
      desc: 'Wake up to a ready outfit. Meeting, trip, date night — AgentTefi picks the perfect look before you even open your closet.',
      detail: 'No more standing there. No more "I have nothing to wear." Just clarity — every single morning.',
    },
  ],
  es: [
    {
      num: '01',
      title: 'Fotografía tu clóset',
      tagline: 'Tu guardarropa, digitalizado.',
      desc: 'Fotografía todo lo que tienes. AgentTefi usa IA para catalogar cada prenda — por color, tela, ocasión y temporada — en minutos.',
      detail: 'Sin etiquetas manuales. Sin hojas de cálculo. Solo apunta, toma la foto y tu clóset se vuelve completamente buscable.',
    },
    {
      num: '02',
      title: 'Cuéntale tu vida',
      tagline: 'Aprende lo que necesitas.',
      desc: 'Tu agenda, tu clima, tu cuerpo, tus preferencias. AgentTefi construye un perfil vivo que te entiende a ti, no solo a tu ropa.',
      detail: 'Cuanto más lo usas, más inteligente se vuelve. Recuerda lo que amaste, lo que falló y lo que nunca has usado.',
    },
    {
      num: '03',
      title: 'Vístete con certeza',
      tagline: 'Cada día. Cada ocasión.',
      desc: 'Despierta con un look listo. Reunión, viaje, cena — AgentTefi elige el outfit perfecto antes de que abras el clóset.',
      detail: 'Sin quedarte parado. Sin "no tengo nada que ponerme". Solo claridad, cada mañana.',
    },
  ],
  pt: [
    {
      num: '01',
      title: 'Fotografe seu guarda-roupa',
      tagline: 'Seu armário, digitalizado.',
      desc: 'Fotografe tudo o que você tem. AgentTefi usa IA para catalogar cada peça — por cor, tecido, ocasião e estação — em minutos.',
      detail: 'Sem marcação manual. Sem planilhas. Apenas aponte, fotografe e seu guarda-roupa se torna totalmente pesquisável.',
    },
    {
      num: '02',
      title: 'Conte sua vida',
      tagline: 'Aprende o que você precisa.',
      desc: 'Sua agenda, clima, corpo e preferências. O AgentTefi constrói um perfil vivo que entende você — não só suas roupas.',
      detail: 'Quanto mais você usa, mais inteligente fica. Lembra o que você amou, o que falhou e o que nunca usou.',
    },
    {
      num: '03',
      title: 'Vista-se com certeza',
      tagline: 'Todo dia. Toda ocasião.',
      desc: 'Acorde com um look pronto. Reunião, viagem, jantar — AgentTefi escolhe o look perfeito antes de você abrir o armário.',
      detail: 'Sem ficar parado. Sem "não tenho nada para vestir". Só clareza, toda manhã.',
    },
  ],
};

const labels = { en: 'How It Works', es: 'Cómo Funciona', pt: 'Como Funciona' };
const headings = {
  en: { h: 'Three steps.', hi: 'Zero decision fatigue.' },
  es: { h: 'Tres pasos.', hi: 'Cero fatiga de decisión.' },
  pt: { h: 'Três passos.', hi: 'Zero fadiga de decisão.' },
};

export default function FeaturesSection() {
  const { lang } = useLang();
  const steps = STEPS[lang] ?? STEPS.en;
  const t = headings[lang] ?? headings.en;
  const [active, setActive] = useState(0);

  return (
    <section className="bg-[#111009] py-24 sm:py-40 overflow-hidden relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C4A882]/22 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 60% 40% at 85% 15%, rgba(196,164,110,0.04) 0%, transparent 65%)'
      }} />

      <div className="max-w-6xl mx-auto px-6 sm:px-12">

        {/* Header */}
        <motion.div
          className="mb-16 sm:mb-24"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="text-[10px] sm:text-[11px] md:text-[12px] tracking-[0.4em] uppercase text-[#C4A882] mb-6">
            {labels[lang] ?? labels.en}
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.06]">
            {t.h}<br />
            <span className="italic text-white/25">{t.hi}</span>
          </h2>
        </motion.div>

        {/* Steps — each with its own full image */}
        <div className="space-y-6 sm:space-y-8">
          {steps.map((step, i) => {
            const isActive = active === i;
            const img = STEP_IMAGES[i];
            return (
              <motion.div
                key={i}
                className="cursor-pointer group border border-white/6 overflow-hidden"
                style={{ borderRadius: '4px' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                onClick={() => setActive(i)}
              >
                {/* Step header row */}
                <div
                  className="flex items-start gap-5 sm:gap-8 px-6 sm:px-10 py-7 sm:py-8 transition-colors duration-300"
                  style={{ background: isActive ? 'rgba(196,168,130,0.06)' : 'transparent' }}
                >
                  <span
                    className="font-serif text-[11px] tracking-[0.3em] mt-1.5 flex-shrink-0 transition-colors duration-400 w-7"
                    style={{ color: isActive ? '#C4A882' : 'rgba(255,255,255,0.2)' }}
                  >
                    {step.num}
                  </span>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p
                          className="font-serif text-xl sm:text-3xl lg:text-[2rem] leading-[1.1] transition-colors duration-400"
                          style={{ color: isActive ? '#FAF8F5' : 'rgba(250,248,245,0.45)' }}
                        >
                          {step.title}
                        </p>
                        <p
                          className="text-sm mt-1 transition-colors duration-400 italic"
                          style={{ color: isActive ? '#C4A882' : 'rgba(196,168,130,0.25)' }}
                        >
                          {step.tagline}
                        </p>
                      </div>
                      <motion.div
                        animate={{ rotate: isActive ? 45 : 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="flex-shrink-0 mt-1"
                        style={{ color: isActive ? '#C4A882' : 'rgba(255,255,255,0.2)' }}
                      >
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                          <line x1="10" y1="2" x2="10" y2="18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                          <line x1="2" y1="10" x2="18" y2="10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                        </svg>
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Expanded: image + body text */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      {/* Full image — fully visible, no crop */}
                      <div className="relative w-full">
                        <img
                          src={img.src}
                          alt={img.alt}
                          className={`w-full object-contain ${img.pos}`}
                          style={{ maxHeight: '520px', background: '#0A0907' }}
                          loading="lazy"
                          decoding="async"
                        />
                        {/* Light bottom fade into section bg */}
                        <div
                          className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
                          style={{ background: 'linear-gradient(to top, #141210 0%, transparent 100%)' }}
                        />
                      </div>

                      {/* Body text */}
                      <div className="px-6 sm:px-10 pb-8 pt-6 max-w-2xl">
                        <p className="text-white/70 text-sm sm:text-[15px] leading-[1.75] mb-5">
                          {step.desc}
                        </p>
                        <p className="text-white/40 text-xs sm:text-sm leading-[1.75] italic border-l-2 border-[#C4A882]/25 pl-5">
                          {step.detail}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Progress dots */}
        <div className="mt-12 flex items-center gap-3">
          {steps.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="transition-all duration-400 h-[1px] rounded-full"
              style={{
                width: active === i ? '48px' : '20px',
                background: active === i ? '#C4A882' : 'rgba(255,255,255,0.15)',
              }}
            />
          ))}
        </div>

      </div>
    </section>
  );
}