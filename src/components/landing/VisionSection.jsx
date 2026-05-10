import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const copy = {
  en: {
    label: 'The Vision',
    dim: 'You have a closet full of clothes.\nSo why does getting dressed still feel impossible?',
    bright: 'AgentTefi is the AI styling intelligence built to help people look better, feel better, and make smarter fashion decisions every day. It understands your wardrobe, your lifestyle, your body, your schedule — and the version of yourself you want the world to see.',
    lines: [
      'From work mornings to dinner nights.',
      'From airports to weekends away.',
      'From confidence boosts to last-minute plans.',
    ],
    sub: 'Because personal style shouldn\'t be stressful.\nIt should make you feel like your best self, everywhere life takes you.',
    tag: 'Style intelligence that moves with you.',
  },
  es: {
    label: 'La Visión',
    dim: 'Tienes el clóset lleno de ropa.\n¿Por qué vestirte sigue sintiéndose imposible?',
    bright: 'AgentTefi es la inteligencia de estilo creada para ayudar a las personas a verse mejor, sentirse mejor y tomar decisiones de moda más inteligentes cada día.',
    tag: 'Inteligencia de estilo que se mueve contigo.',
    lines: [
      'Del trabajo a la cena.',
      'Del aeropuerto al fin de semana.',
      'De la confianza a los planes de último minuto.',
    ],
    sub: 'Porque el estilo personal no debería ser estresante.\nDebería hacerte sentir tu mejor versión, en todo lugar.',
  },
  pt: {
    label: 'A Visão',
    dim: 'Você tem um guarda-roupa cheio de roupas.\nEntão por que se vestir ainda parece impossível?',
    bright: 'AgentTefi é a inteligência de estilo criada para ajudar pessoas a se vestir melhor, se sentir melhor e tomar decisões de moda mais inteligentes todos os dias.',
    tag: 'Inteligência de estilo que acompanha você.',
    lines: [
      'Das manhãs de trabalho às noites de jantar.',
      'Dos aeroportos aos finais de semana.',
      'Da confiança aos planos de última hora.',
    ],
    sub: 'Porque o estilo pessoal não deveria ser estressante.\nDeveria fazer você se sentir sua melhor versão, onde quer que a vida te leve.',
  },
};

export default function VisionSection() {
  const { lang } = useLang();
  const t = copy[lang] ?? copy.en;

  return (
    <section className="py-40 sm:py-60 bg-[#080705] overflow-hidden relative">
      {/* Ambient glows */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 75% 60% at 50% 70%, rgba(196,164,110,0.09) 0%, transparent 72%)'
      }} />
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 45% 35% at 8% 82%, rgba(196,164,110,0.06) 0%, transparent 62%)'
      }} />
      {/* Top separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C4A882]/15 to-transparent" />

      {/* Ambient phone mockup — right side, desktop only */}
      <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-72 xl:w-80 overflow-hidden pointer-events-none" style={{ opacity: 0.18 }}>
        <img
          src="https://media.base44.com/images/public/69f18d47a5c6e730b3218942/95be0de57_image_02_phone_mockup.png"
          alt=""
          className="w-full h-full object-cover object-center"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="max-w-4xl mx-auto px-8 sm:px-14 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-3 mb-12">
            <div className="w-6 h-px bg-[#C4A882]/45" />
            <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/50">{t.label}</p>
          </div>

          <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white/18 leading-[1.18] whitespace-pre-line mb-10 italic">
            {t.dim}
          </p>

          <p className="text-white/72 text-[15px] sm:text-[16px] leading-[1.8] max-w-xl mb-12">
            {t.bright}
          </p>

          {/* Life moments list */}
          <div className="flex flex-col gap-3 mb-12">
            {t.lines.map((line, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-4"
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 + i * 0.12 }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#C4A882]/50 flex-shrink-0" />
                <p className="text-white/55 text-sm tracking-wide leading-relaxed">{line}</p>
              </motion.div>
            ))}
          </div>

          {/* Divider */}
          <motion.div
            className="w-14 h-px bg-[#C4A882]/35 mb-12"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.6 }}
            style={{ transformOrigin: 'left' }}
          />

          <p className="text-white/52 text-sm sm:text-[15px] leading-[1.85] max-w-sm italic font-light whitespace-pre-line mb-8">
            {t.sub}
          </p>
          {t.tag && (
            <p className="text-[9px] tracking-[0.45em] uppercase text-[#C4A882]/50">{t.tag}</p>
          )}
        </motion.div>
      </div>
    </section>
  );
}