import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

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
    <section className="bg-[#141210] py-32 sm:py-52 overflow-hidden relative">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C4A882]/20 to-transparent" />
      <div className="max-w-5xl mx-auto px-6 sm:px-12">

        {/* Header */}
        <motion.div
          className="mb-20 sm:mb-28"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-5 h-px bg-[#C4A882]/40" />
          </div>
          <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/70 mb-6">
            {labels[lang] ?? labels.en}
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.06]">
            {t.h}<br />
            <span className="italic text-white/25">{t.hi}</span>
          </h2>
        </motion.div>

        {/* App mockup visual */}
        <motion.div
          className="mb-16 sm:mb-24 overflow-hidden rounded-2xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ maxHeight: '320px' }}
        >
          <img
            src="https://media.base44.com/images/public/69f18d47a5c6e730b3218942/bf78f0baf_image_new_04_wardrobe_app_desk.png"
            alt="AgentTefi wardrobe app on desk"
            className="w-full h-full object-cover object-center"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{
            background: 'linear-gradient(to top, rgba(20,18,16,0.7) 0%, transparent 50%)'
          }} />
        </motion.div>

        {/* Steps */}
        <div className="space-y-0">
          {steps.map((step, i) => {
            const isActive = active === i;
            return (
              <motion.div
                key={i}
                className="border-t border-white/6 cursor-pointer group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                onClick={() => setActive(i)}
              >
                {/* Row */}
                <div className="flex items-start gap-6 sm:gap-10 py-8 sm:py-10">

                  {/* Number */}
                  <span
                    className="font-serif text-[11px] tracking-[0.3em] mt-1.5 flex-shrink-0 transition-colors duration-400 w-7"
                    style={{ color: isActive ? '#C4A882' : 'rgba(255,255,255,0.15)' }}
                  >
                    {step.num}
                  </span>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p
                          className="font-serif text-xl sm:text-3xl lg:text-4xl leading-[1.1] transition-colors duration-400"
                          style={{ color: isActive ? '#FAF8F5' : 'rgba(250,248,245,0.35)' }}
                        >
                          {step.title}
                        </p>
                        <p
                          className="text-sm mt-1 transition-colors duration-400 italic"
                          style={{ color: isActive ? '#C4A882' : 'rgba(196,168,130,0.2)' }}
                        >
                          {step.tagline}
                        </p>
                      </div>

                      {/* Plus / close indicator */}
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

                    {/* Expanded body */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pt-6 pb-4 max-w-xl">
                            <p className="text-white/65 text-sm sm:text-[15px] leading-[1.7] mb-5">
                              {step.desc}
                            </p>
                            <p className="text-white/40 text-xs sm:text-sm leading-[1.7] italic border-l-2 border-[#C4A882]/25 pl-5">
                              {step.detail}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Final border */}
          <div className="border-t border-white/8" />
        </div>

        {/* Progress line */}
        <div className="mt-14 flex items-center gap-3">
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