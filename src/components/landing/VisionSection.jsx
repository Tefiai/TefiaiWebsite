import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const copy = {
  en: {
    label: 'The Vision',
    dim: 'You have a closet full of clothes.\nSo why does getting dressed still feel impossible?',
    bright: 'AgentTefi is the AI styling intelligence that understands your wardrobe, your lifestyle, your body, your schedule — and the version of yourself you want the world to see.',
    lines: [
      'From work mornings to dinner nights.',
      'From airports to weekends away.',
      'From confidence boosts to last-minute plans.',
    ],
    sub: 'Because personal style shouldn\'t be stressful.\nIt should make you feel like your best self, everywhere life takes you.',
  },
  es: {
    label: 'La Visión',
    dim: 'Tienes el clóset lleno de ropa.\n¿Por qué vestirte sigue sintiéndose imposible?',
    bright: 'AgentTefi es la inteligencia de estilo que entiende tu guardarropa, tu estilo de vida, tu cuerpo, tu agenda — y la versión de ti que quieres mostrar al mundo.',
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
    bright: 'AgentTefi é a inteligência de estilo que entende seu guarda-roupa, seu estilo de vida, seu corpo, sua agenda — e a versão de você que quer mostrar ao mundo.',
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
    <section className="py-40 sm:py-60 bg-[#0A0907] overflow-hidden relative">
      {/* Ambient glows */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 70% 55% at 50% 65%, rgba(196,168,130,0.07) 0%, transparent 70%)'
      }} />
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 40% 30% at 10% 80%, rgba(196,168,130,0.04) 0%, transparent 60%)'
      }} />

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

          <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white/20 leading-[1.18] whitespace-pre-line mb-10 italic">
            {t.dim}
          </p>

          <p className="text-white/65 text-[15px] sm:text-base leading-[1.75] max-w-xl mb-12">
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
                <p className="text-white/45 text-sm tracking-wide">{line}</p>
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

          <p className="text-white/45 text-sm sm:text-base leading-[1.8] max-w-sm italic font-light whitespace-pre-line">
            {t.sub}
          </p>
        </motion.div>
      </div>
    </section>
  );
}