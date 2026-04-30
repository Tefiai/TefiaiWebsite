import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';
import Navbar from '../components/landing/Navbar';
import Footer from '../components/landing/Footer';
import { Link } from 'react-router-dom';

const steps = [
  {
    num: '01',
    img: 'https://images.unsplash.com/photo-1732992132965-9435621795e8?w=1200&q=88&auto=format&fit=crop&crop=left',
    en_title: 'Scan Your Closet',
    es_title: 'Escanea tu clóset',
    en_desc: 'Photograph your wardrobe. AgentTefi catalogs every piece — by color, fabric, occasion, and season. You\'ll see your entire closet, organized, for the first time.',
    es_desc: 'Fotografía tu guardarropa. AgentTefi cataloga cada prenda — por color, tela, ocasión y temporada. Verás tu clóset entero, organizado, por primera vez.',
    en_hint: 'Takes about 10 minutes.',
    es_hint: 'Toma unos 10 minutos.',
  },
  {
    num: '02',
    img: 'https://images.unsplash.com/photo-1714386450251-54d9276d10dd?w=1200&q=88&auto=format&fit=crop&crop=right',
    en_title: 'Tell It Your Life',
    es_title: 'Cuéntale tu vida',
    en_desc: 'Connect your calendar. Set your style preferences. Share your goals. AgentTefi learns what every occasion means for you — and how you want to feel showing up to it.',
    es_desc: 'Conecta tu calendario. Define tus preferencias de estilo. Comparte tus metas. AgentTefi aprende qué significa cada ocasión para ti — y cómo quieres sentirte.',
    en_hint: 'One-time setup. Learns as you go.',
    es_hint: 'Configuración única. Aprende contigo.',
  },
  {
    num: '03',
    img: 'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=1200&q=88&auto=format&fit=crop&crop=center',
    en_title: 'It Decides For You',
    es_title: 'Decide por ti',
    en_desc: 'Every morning, AgentTefi tells you exactly what to wear. Board meeting, date night, weekend getaway — it knows the difference. You just open the app and get dressed.',
    es_desc: 'Cada mañana, AgentTefi te dice exactamente qué ponerte. Reunión de directivos, cita nocturna, fin de semana — sabe la diferencia. Solo abres la app y te vistes.',
    en_hint: 'Takes 30 seconds. Every morning.',
    es_hint: '30 segundos. Cada mañana.',
  },
];

export default function HowItWorks() {
  const { lang } = useLang();

  return (
    <div className="min-h-screen bg-[#FAF8F5] font-sans">
      <Navbar />

      {/* Header */}
      <section className="pt-36 sm:pt-44 pb-16 sm:pb-20 bg-[#FAF8F5] px-6 sm:px-12">
        <div className="max-w-5xl mx-auto">
          <motion.p
            className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882] mb-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
          >
            {lang === 'en' ? 'How It Works' : 'Cómo Funciona'}
          </motion.p>
          <motion.h1
            className="font-serif text-5xl sm:text-6xl lg:text-7xl text-[#1C1A17] leading-[1.04] max-w-2xl"
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {lang === 'en' ? (
              <>Three steps.<br /><span className="italic text-[#8B6F5E]">One transformation.</span></>
            ) : (
              <>Tres pasos.<br /><span className="italic text-[#8B6F5E]">Una transformación.</span></>
            )}
          </motion.h1>
        </div>
      </section>

      {/* Steps */}
      <div className="max-w-6xl mx-auto px-6 sm:px-12 pb-28 sm:pb-44 space-y-28 sm:space-y-36">
        {steps.map((s, i) => (
          <motion.div
            key={i}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
              <p className="font-serif text-[6rem] text-[#E8E0D4] leading-none mb-2 select-none -ml-1">{s.num}</p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1A17] mb-5">
                {lang === 'en' ? s.en_title : s.es_title}
              </h2>
              <p className="text-[#8B6F5E] text-base leading-relaxed mb-6 max-w-sm">
                {lang === 'en' ? s.en_desc : s.es_desc}
              </p>
              <p className="text-[9px] tracking-[0.35em] uppercase text-[#C4A882]">
                {lang === 'en' ? s.en_hint : s.es_hint}
              </p>
            </div>

            <div className={`overflow-hidden ${i % 2 === 1 ? 'lg:order-1' : ''}`} style={{ borderRadius: '3px' }}>
              <motion.img
                src={s.img}
                alt={lang === 'en' ? s.en_title : s.es_title}
                className="w-full aspect-[4/3] object-cover"
                initial={{ scale: 1.05 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: 'easeOut' }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <section className="py-24 bg-[#1C1A17] text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1 }}
        >
          <p className="font-serif text-3xl sm:text-4xl text-white mb-8 leading-[1.06]">
            {lang === 'en' ? (
              <>Simple.<br /><span className="italic text-white/35">But nothing like this exists.</span></>
            ) : (
              <>Simple.<br /><span className="italic text-white/35">Pero nada como esto existe.</span></>
            )}
          </p>
          <Link
            to="/early-access"
            className="inline-flex items-center text-[10px] tracking-[0.25em] uppercase font-medium px-10 py-4 text-white transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, #B8934A 0%, #7A5030 100%)', borderRadius: '2px' }}
          >
            {lang === 'en' ? 'Secure My Spot' : 'Reservar mi lugar'}
          </Link>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}