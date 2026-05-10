import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';
import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/landing/Footer';
import { Link } from 'react-router-dom';

const copy = {
  en: {
    label: 'The Vision',
    overline: 'Why AgentTefi exists',
    dim: 'You have a closet full of clothes.\nSo why does getting dressed still feel impossible?',
    bright: 'AgentTefi is the AI styling intelligence built to help people look better, feel better, and make smarter fashion decisions every day. It understands your wardrobe, your lifestyle, your body, your schedule — and the version of yourself you want the world to see.',
    lines: [
      'From work mornings to dinner nights.',
      'From airports to weekends away.',
      'From confidence boosts to last-minute plans.',
    ],
    sub: 'Because personal style shouldn\'t be stressful.\nIt should make you feel like your best self, everywhere life takes you.',
    tag: 'Style intelligence that moves with you.',
    pillars: [
      {
        num: '01',
        title: 'Wardrobe Intelligence',
        desc: 'Every piece you own, catalogued, understood, and ready to wear. AI that knows your clothes better than you do.',
      },
      {
        num: '02',
        title: 'Life Awareness',
        desc: 'Your calendar, your climate, your commitments. AgentTefi adapts your style to your real, changing life.',
      },
      {
        num: '03',
        title: 'Body & Color Science',
        desc: 'Color season analysis, body proportions, and enclothed cognition — so every outfit is designed for you, not just any person.',
      },
    ],
    cta: 'Join the Waitlist',
    ctaSub: 'Be among the first inside.',
  },
  es: {
    label: 'La Visión',
    overline: 'Por qué existe AgentTefi',
    dim: 'Tienes el clóset lleno de ropa.\n¿Por qué vestirte sigue sintiéndose imposible?',
    bright: 'AgentTefi es la inteligencia de estilo creada para ayudar a las personas a verse mejor, sentirse mejor y tomar decisiones de moda más inteligentes cada día. Entiende tu guardarropa, tu estilo de vida, tu cuerpo, tu agenda — y la versión de ti mismo que quieres mostrar al mundo.',
    lines: [
      'Del trabajo a la cena.',
      'Del aeropuerto al fin de semana.',
      'De la confianza a los planes de último minuto.',
    ],
    sub: 'Porque el estilo personal no debería ser estresante.\nDebería hacerte sentir tu mejor versión, en todo lugar.',
    tag: 'Inteligencia de estilo que se mueve contigo.',
    pillars: [
      { num: '01', title: 'Inteligencia de Clóset', desc: 'Cada prenda catalogada, comprendida y lista para usar. IA que conoce tu ropa mejor que tú.' },
      { num: '02', title: 'Conciencia de Vida', desc: 'Tu agenda, tu clima, tus compromisos. AgentTefi adapta tu estilo a tu vida real y cambiante.' },
      { num: '03', title: 'Ciencia de Cuerpo y Color', desc: 'Análisis de temporada de color, proporciones corporales — para que cada outfit sea diseñado para ti.' },
    ],
    cta: 'Unirse a la Lista de Espera',
    ctaSub: 'Sé de los primeros en entrar.',
  },
  pt: {
    label: 'A Visão',
    overline: 'Por que o AgentTefi existe',
    dim: 'Você tem um guarda-roupa cheio de roupas.\nEntão por que se vestir ainda parece impossível?',
    bright: 'AgentTefi é a inteligência de estilo criada para ajudar pessoas a se vestir melhor, se sentir melhor e tomar decisões de moda mais inteligentes todos os dias.',
    lines: [
      'Das manhãs de trabalho às noites de jantar.',
      'Dos aeroportos aos finais de semana.',
      'Da confiança aos planos de última hora.',
    ],
    sub: 'Porque o estilo pessoal não deveria ser estressante.\nDeveria fazer você se sentir sua melhor versão, onde quer que a vida te leve.',
    tag: 'Inteligência de estilo que acompanha você.',
    pillars: [
      { num: '01', title: 'Inteligência de Guarda-Roupa', desc: 'Cada peça catalogada, compreendida e pronta para usar.' },
      { num: '02', title: 'Consciência de Vida', desc: 'Sua agenda, clima, compromissos. AgentTefi adapta seu estilo à sua vida real.' },
      { num: '03', title: 'Ciência de Corpo e Cor', desc: 'Análise de estação de cor e proporções corporais — para que cada look seja desenhado para você.' },
    ],
    cta: 'Entrar na Lista de Espera',
    ctaSub: 'Seja um dos primeiros.',
  },
};

const UI_IMAGE = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/876748891_generated_image.png';
const MORNING_IMAGE = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/cb1428ea8_image_new_02_coffee_outfit.png';

export default function Vision() {
  const { lang } = useLang();
  const t = copy[lang] ?? copy.en;

  return (
    <div className="bg-[#080705] min-h-screen">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-end overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src={MORNING_IMAGE}
            alt="AgentTefi vision"
            className="w-full h-full object-cover object-top"
            loading="eager"
          />
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to bottom, rgba(8,7,5,0.3) 0%, rgba(8,7,5,0.55) 40%, rgba(8,7,5,0.96) 78%, #080705 100%)'
          }} />
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to right, rgba(8,7,5,0.75) 0%, transparent 65%)'
          }} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-8 sm:px-14 pb-24 sm:pb-36 pt-40">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-6 h-px bg-[#C4A882]/55" />
              <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/70">{t.label}</p>
            </div>

            <p className="font-serif text-[2rem] sm:text-[3.2rem] lg:text-[4rem] text-white/22 leading-[1.15] whitespace-pre-line mb-6 italic">
              {t.dim}
            </p>

            <p className="text-white/80 text-[15px] sm:text-[17px] leading-[1.85] max-w-xl">
              {t.bright}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── LIFE MOMENTS ── */}
      <section className="bg-[#080705] py-24 sm:py-36 relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C4A882]/15 to-transparent" />
        <div className="max-w-5xl mx-auto px-8 sm:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[9px] tracking-[0.5em] uppercase text-[#C4A882]/60 mb-8">{t.overline}</p>

              <div className="flex flex-col gap-5 mb-12">
                {t.lines.map((line, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center gap-4"
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 + i * 0.12 }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C4A882]/60 flex-shrink-0" />
                    <p className="text-white/75 text-base sm:text-lg tracking-wide leading-relaxed">{line}</p>
                  </motion.div>
                ))}
              </div>

              <div className="w-12 h-px bg-[#C4A882]/35 mb-10" />

              <p className="text-white/60 text-sm sm:text-[15px] leading-[1.9] italic font-light whitespace-pre-line mb-6">
                {t.sub}
              </p>
              <p className="text-[9px] tracking-[0.45em] uppercase text-[#C4A882]/55">{t.tag}</p>
            </motion.div>

            {/* UI Image */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-2xl border border-white/8">
                <img
                  src={UI_IMAGE}
                  alt="AgentTefi AI scanning wardrobe"
                  className="w-full object-contain"
                  style={{ background: '#0A0907' }}
                  loading="lazy"
                />
                <div className="absolute inset-0 pointer-events-none rounded-2xl" style={{
                  background: 'linear-gradient(to top, rgba(8,7,5,0.5) 0%, transparent 40%)'
                }} />
              </div>
              {/* Gold caption */}
              <p className="mt-4 text-[10px] tracking-[0.35em] uppercase text-[#C4A882]/50 text-center">
                AI Wardrobe Intelligence
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PILLARS ── */}
      <section className="bg-[#0A0907] py-24 sm:py-36 relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C4A882]/10 to-transparent" />
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(ellipse 70% 55% at 50% 80%, rgba(196,164,110,0.07) 0%, transparent 70%)'
        }} />

        <div className="max-w-5xl mx-auto px-8 sm:px-14">
          <motion.p
            className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/60 mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            Built on three principles
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/5">
            {t.pillars.map((p, i) => (
              <motion.div
                key={i}
                className="bg-[#0A0907] px-8 py-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.12 }}
              >
                <p className="font-serif text-4xl text-white/15 mb-5 tracking-tight">{p.num}</p>
                <div className="w-8 h-px bg-[#C4A882]/40 mb-5" />
                <p className="font-serif text-lg sm:text-xl text-white mb-4 leading-snug">{p.title}</p>
                <p className="text-white/55 text-sm leading-[1.75]">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[#080705] py-24 sm:py-32 relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C4A882]/10 to-transparent" />
        <div className="max-w-3xl mx-auto px-8 sm:px-14 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.15] mb-6">
              Ready to meet your AI stylist?
            </p>
            <p className="text-white/45 text-sm mb-10">{t.ctaSub}</p>
            <Link
              to="/#waitlist"
              className="inline-block px-10 py-4 text-[10px] tracking-[0.25em] uppercase font-semibold text-white transition-all duration-300 hover:-translate-y-1"
              style={{ background: 'linear-gradient(135deg, #B8934A 0%, #7A5030 100%)', borderRadius: '12px' }}
            >
              {t.cta}
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}