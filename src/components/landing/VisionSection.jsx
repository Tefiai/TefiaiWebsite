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
    <section className="py-36 sm:py-56 bg-[#0E0D0B] overflow-hidden relative">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 60% 50% at 50% 60%, rgba(196,168,130,0.06) 0%, transparent 70%)'
      }} />

      <div className="max-w-4xl mx-auto px-8 sm:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-3 mb-10">
            <div className="w-6 h-px bg-[#C4A882]/40" />
            <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/40">{t.label}</p>
          </div>

          <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white/25 leading-[1.18] whitespace-pre-line mb-8 italic">
            {t.dim}
          </p>

          <p className="text-white/55 text-sm sm:text-base leading-relaxed max-w-xl mb-10">
            {t.bright}
          </p>

          {/* Life moments list */}
          <div className="flex flex-col gap-2 mb-10">
            {t.lines.map((line, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.5 + i * 0.1 }}
              >
                <span className="w-1 h-1 rounded-full bg-[#C4A882]/60 flex-shrink-0" />
                <p className="text-white/35 text-sm">{line}</p>
              </motion.div>
            ))}
          </div>

          {/* Divider */}
          <motion.div
            className="w-12 h-px bg-[#C4A882]/40 mb-10"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
            style={{ transformOrigin: 'left' }}
          />

          <p className="text-white/40 text-sm sm:text-base leading-relaxed max-w-sm italic font-light whitespace-pre-line">
            {t.sub}
          </p>
        </motion.div>
      </div>
    </section>
  );
}