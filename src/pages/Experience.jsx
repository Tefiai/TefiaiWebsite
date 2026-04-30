import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';
import Navbar from '../components/landing/Navbar';
import Footer from '../components/landing/Footer';
import { Link } from 'react-router-dom';

const chapters = [
  {
    img: 'https://images.unsplash.com/photo-1732992132965-9435621795e8?w=2200&q=90&auto=format&fit=crop&crop=entropy',
    num: '01',
    en_label: 'The Morning',
    es_label: 'La Mañana',
    en_h: 'The closet is open.\nThe mind is blank.',
    es_h: 'El clóset está abierto.\nLa mente en blanco.',
    en_p: 'You stand there. Options everywhere. None of them feel like you — at least not today. Minutes pass. Confidence fades.',
    es_p: 'Estás ahí. Opciones por todos lados. Ninguna se siente como tú — al menos no hoy. Pasan los minutos. La confianza se desvanece.',
    side: 'left',
  },
  {
    img: 'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=2200&q=90&auto=format&fit=crop&crop=center',
    num: '02',
    en_label: 'The Trip',
    es_label: 'El Viaje',
    en_h: 'You\'re going somewhere.\nYou\'re not sure what to bring.',
    es_h: 'Vas a algún lado.\nNo sabes qué llevar.',
    en_p: 'One bag. Five days. Twelve maybes. You\'ve done this before. You\'ll overpack again. Something will be left behind.',
    es_p: 'Una maleta. Cinco días. Doce quizás. Ya lo has hecho antes. Volverás a empacar de más. Algo quedará atrás.',
    side: 'right',
  },
  {
    img: 'https://images.unsplash.com/photo-1714386450251-54d9276d10dd?w=2200&q=90&auto=format&fit=crop&crop=right',
    num: '03',
    en_label: 'The Clarity',
    es_label: 'La Claridad',
    en_h: 'You open the app.\nYou know in seconds.',
    es_h: 'Abres la app.\nEn segundos, lo sabes.',
    en_p: 'AgentTefi has already thought about it. The weather, the occasion, your colors. The perfect choice — from your own closet.',
    es_p: 'AgentTefi ya lo pensó. El clima, la ocasión, tus colores. La elección perfecta — de tu propio clóset.',
    side: 'left',
  },
];

export default function Experience() {
  const { lang } = useLang();

  return (
    <div className="min-h-screen bg-[#FAF8F5] font-sans">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[65vh] sm:h-[75vh] overflow-hidden bg-[#1C1A17] flex items-end">
        <motion.img
          src="https://images.unsplash.com/photo-1732992132965-9435621795e8?w=2400&q=90&auto=format&fit=crop"
          alt="Luxury closet experience"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: 'easeOut' }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,8,5,0.92) 0%, rgba(10,8,5,0.3) 60%, transparent 100%)' }} />
        <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-12 pb-16 sm:pb-24 w-full">
          <motion.p
            className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/60 mb-5"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 1 }}
          >
            {lang === 'en' ? 'The Experience' : 'La Experiencia'}
          </motion.p>
          <motion.h1
            className="font-serif text-4xl sm:text-6xl lg:text-7xl text-white leading-[1.04]"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {lang === 'en' ? (
              <>Life doesn't wait<br /><span className="italic text-white/38">for you to decide.</span></>
            ) : (
              <>La vida no espera<br /><span className="italic text-white/38">a que decidas.</span></>
            )}
          </motion.h1>
        </div>
      </section>

      {/* Story chapters */}
      {chapters.map((c, i) => (
        <section key={i} className="min-h-[85vh] grid grid-cols-1 lg:grid-cols-2">
          <motion.div
            className={`relative overflow-hidden min-h-[50vh] lg:min-h-full ${c.side === 'right' ? 'lg:order-2' : ''}`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4 }}
          >
            <motion.img
              src={c.img}
              alt={lang === 'en' ? c.en_label : c.es_label}
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ scale: 1.06 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2.2, ease: 'easeOut' }}
            />
            <div className="absolute inset-0 bg-black/20" />
          </motion.div>

          <motion.div
            className={`flex items-center bg-[#FAF8F5] px-10 sm:px-16 py-16 sm:py-20 ${c.side === 'right' ? 'lg:order-1' : ''}`}
            initial={{ opacity: 0, x: c.side === 'left' ? 24 : -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="max-w-md">
              <p className="font-serif text-[4rem] text-[#E8E0D4] leading-none mb-4 -ml-1 select-none">{c.num}</p>
              <p className="text-[9px] tracking-[0.5em] uppercase text-[#C4A882] mb-6">
                {lang === 'en' ? c.en_label : c.es_label}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1A17] leading-[1.08] mb-6 whitespace-pre-line">
                {lang === 'en' ? c.en_h : c.es_h}
              </h2>
              <p className="text-[#8B6F5E] text-base leading-relaxed">
                {lang === 'en' ? c.en_p : c.es_p}
              </p>
            </div>
          </motion.div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-28 sm:py-36 bg-[#1C1A17] text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        >
          <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/60 mb-7">
            {lang === 'en' ? 'Ready?' : '¿Lista?'}
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-white mb-10 leading-[1.06]">
            {lang === 'en' ? (
              <>Start your closet<br /><span className="italic text-white/35">intelligence journey.</span></>
            ) : (
              <>Comienza tu viaje<br /><span className="italic text-white/35">de inteligencia de clóset.</span></>
            )}
          </h2>
          <Link
            to="/early-access"
            className="inline-flex items-center text-[10px] tracking-[0.25em] uppercase font-medium px-10 py-4 text-white transition-all duration-300 hover:opacity-80"
            style={{ background: 'linear-gradient(135deg, #B8934A 0%, #7A5030 100%)', borderRadius: '2px' }}
          >
            {lang === 'en' ? 'Join Early Access' : 'Acceso Anticipado'}
          </Link>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}