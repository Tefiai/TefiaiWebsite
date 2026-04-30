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
      img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/781378af3_b5_05_closet_full_nothing_wear.jpg',
    },
    {
      num: '02',
      title: 'Tell it your life',
      tagline: 'It learns what you need.',
      desc: 'Your calendar, your climate, your body, your preferences. AgentTefi builds a living profile that understands you — not just your clothes.',
      detail: 'The more you use it, the sharper it gets. It remembers what you loved, what flopped, and what you\'ve never actually worn.',
      img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/af46c2513_b2_01_virtual_tryon_v3.jpg',
    },
    {
      num: '03',
      title: 'Get dressed with certainty',
      tagline: 'Every day. Every occasion.',
      desc: 'Wake up to a ready outfit. Meeting, trip, date night — AgentTefi picks the perfect look before you even open your closet.',
      detail: 'No more standing there. No more "I have nothing to wear." Just clarity — every single morning.',
      img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/9cf246b79_b3_10_first_impression_power.jpg',
    },
  ],
  es: [
    {
      num: '01',
      title: 'Fotografía tu clóset',
      tagline: 'Tu guardarropa, digitalizado.',
      desc: 'Fotografía todo lo que tienes. AgentTefi usa IA para catalogar cada prenda — por color, tela, ocasión y temporada — en minutos.',
      detail: 'Sin etiquetas manuales. Sin hojas de cálculo. Solo apunta, toma la foto y tu clóset se vuelve completamente buscable.',
      img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/781378af3_b5_05_closet_full_nothing_wear.jpg',
    },
    {
      num: '02',
      title: 'Cuéntale tu vida',
      tagline: 'Aprende lo que necesitas.',
      desc: 'Tu agenda, tu clima, tu cuerpo, tus preferencias. AgentTefi construye un perfil vivo que te entiende a ti, no solo a tu ropa.',
      detail: 'Cuanto más lo usas, más inteligente se vuelve. Recuerda lo que amaste, lo que falló y lo que nunca has usado.',
      img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/af46c2513_b2_01_virtual_tryon_v3.jpg',
    },
    {
      num: '03',
      title: 'Vístete con certeza',
      tagline: 'Cada día. Cada ocasión.',
      desc: 'Despierta con un look listo. Reunión, viaje, cena — AgentTefi elige el outfit perfecto antes de que abras el clóset.',
      detail: 'Sin quedarte parado. Sin "no tengo nada que ponerme". Solo claridad, cada mañana.',
      img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/9cf246b79_b3_10_first_impression_power.jpg',
    },
  ],
  pt: [
    {
      num: '01',
      title: 'Fotografe seu guarda-roupa',
      tagline: 'Seu armário, digitalizado.',
      desc: 'Fotografe tudo o que você tem. AgentTefi usa IA para catalogar cada peça — por cor, tecido, ocasião e estação — em minutos.',
      detail: 'Sem marcação manual. Sem planilhas. Apenas aponte, fotografe e seu guarda-roupa se torna totalmente pesquisável.',
      img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/781378af3_b5_05_closet_full_nothing_wear.jpg',
    },
    {
      num: '02',
      title: 'Conte sua vida',
      tagline: 'Aprende o que você precisa.',
      desc: 'Sua agenda, clima, corpo e preferências. O AgentTefi constrói um perfil vivo que entende você — não só suas roupas.',
      detail: 'Quanto mais você usa, mais inteligente fica. Lembra o que você amou, o que falhou e o que nunca usou.',
      img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/af46c2513_b2_01_virtual_tryon_v3.jpg',
    },
    {
      num: '03',
      title: 'Vista-se com certeza',
      tagline: 'Todo dia. Toda ocasião.',
      desc: 'Acorde com um look pronto. Reunião, viagem, jantar — AgentTefi escolhe o look perfeito antes de você abrir o armário.',
      detail: 'Sem ficar parado. Sem "não tenho nada para vestir". Só clareza, toda manhã.',
      img: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/9cf246b79_b3_10_first_impression_power.jpg',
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
    <section className="bg-[#FAF8F5] py-24 sm:py-40 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 sm:px-12">

        {/* Header */}
        <motion.div
          className="mb-16 sm:mb-20"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882] mb-5">
            {labels[lang] ?? labels.en}
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1C1A17] leading-[1.06]">
            {t.h}<br /><span className="italic text-[#8B6F5E]">{t.hi}</span>
          </h2>
        </motion.div>

        {/* Desktop: side-by-side */}
        <div className="hidden lg:grid grid-cols-2 gap-16 items-start">

          {/* Steps list */}
          <div className="space-y-0">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                className={`group border-t cursor-pointer transition-all duration-500 ${active === i ? 'border-[#C4A882]' : 'border-[#E8E0D4]'}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                onClick={() => setActive(i)}
              >
                <div className="py-8 pr-4">
                  <div className="flex items-start justify-between gap-4 mb-0">
                    <div className="flex items-start gap-5 flex-1">
                      <span className={`font-serif text-xs tracking-widest mt-1 transition-colors duration-300 ${active === i ? 'text-[#C4A882]' : 'text-[#1C1A17]/20'}`}>
                        {step.num}
                      </span>
                      <div className="flex-1">
                        <p className={`text-base font-medium mb-1 transition-colors duration-300 ${active === i ? 'text-[#1C1A17]' : 'text-[#1C1A17]/50'}`}>
                          {step.title}
                        </p>
                        <p className={`text-sm italic transition-colors duration-300 ${active === i ? 'text-[#8B6F5E]' : 'text-[#1C1A17]/25'}`}>
                          {step.tagline}
                        </p>
                      </div>
                    </div>
                    <motion.span
                      animate={{ rotate: active === i ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className={`text-xl mt-0.5 flex-shrink-0 leading-none transition-colors duration-300 ${active === i ? 'text-[#C4A882]' : 'text-[#1C1A17]/20'}`}
                    >
                      +
                    </motion.span>
                  </div>

                  <AnimatePresence>
                    {active === i && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pl-10 pt-4 pb-2">
                          <p className="text-[#1C1A17]/70 text-sm leading-relaxed mb-3">{step.desc}</p>
                          <p className="text-[#8B6F5E]/70 text-xs leading-relaxed italic">{step.detail}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Image panel */}
          <div className="sticky top-28">
            <div className="relative overflow-hidden aspect-[3/4]" style={{ borderRadius: '4px' }}>
              <AnimatePresence mode="wait">
                <motion.img
                  key={active}
                  src={steps[active].img}
                  alt={steps[active].title}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  loading="eager"
                  decoding="async"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              {/* Step indicator dots */}
              <div className="absolute bottom-6 left-6 flex gap-2">
                {steps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`transition-all duration-300 rounded-full ${active === i ? 'w-6 h-1.5 bg-[#C4A882]' : 'w-1.5 h-1.5 bg-white/40 hover:bg-white/70'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile: stacked cards */}
        <div className="lg:hidden space-y-6">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className="overflow-hidden"
              style={{ borderRadius: '4px' }}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={step.img}
                  alt={step.title}
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <span className="text-[#C4A882] text-[8px] tracking-[0.4em] uppercase">{step.num}</span>
                  <p className="font-serif text-xl text-white mt-1">{step.title}</p>
                  <p className="text-white/50 text-xs italic mt-0.5">{step.tagline}</p>
                </div>
              </div>
              <div className="bg-[#F0EBE2] px-6 py-6">
                <p className="text-[#1C1A17]/75 text-sm leading-relaxed mb-3">{step.desc}</p>
                <p className="text-[#8B6F5E]/70 text-xs leading-relaxed italic">{step.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}