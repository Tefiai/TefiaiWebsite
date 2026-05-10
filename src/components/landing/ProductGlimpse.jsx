import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const PHONE_IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/af46c2513_b2_01_virtual_tryon_v3.jpg';

const copy = {
  en: {
    label: 'The Product',
    heading: 'It already knows\nwhat works for you.',
    sub: 'Your AI stylist learns your body, your schedule, your aesthetic — and makes getting dressed feel effortless. From your closet, to travel, to events, to everyday confidence.',
    features: ['Color & body analysis', 'Calendar-aware outfit picks', 'Virtual try-on', 'Smart wardrobe gap detection', 'Trip & event planning'],
  },
  es: {
    label: 'El Producto',
    heading: 'Ya sabe\nlo que te funciona.',
    sub: 'Tu estilista de IA aprende tu cuerpo, tu agenda y tu estética — y hace que vestirte sea sin esfuerzo. De tu clóset al viaje, al evento, a la confianza de cada día.',
    features: ['Análisis de color y cuerpo', 'Outfits según tu agenda', 'Prueba virtual', 'Detección de vacíos en el clóset', 'Planificación de viajes y eventos'],
  },
  pt: {
    label: 'O Produto',
    heading: 'Já sabe\no que funciona para você.',
    sub: 'Seu estilista de IA aprende seu corpo, sua agenda e sua estética — e torna se vestir algo sem esforço. Do seu guarda-roupa à viagem, ao evento, à confiança do dia a dia.',
    features: ['Análise de cor e corpo', 'Looks conforme sua agenda', 'Experimentação virtual', 'Detecção de lacunas no armário', 'Planejamento de viagens e eventos'],
  },
};

export default function ProductGlimpse() {
  const { lang } = useLang();
  const t = copy[lang] ?? copy.en;

  return (
    <section className="bg-[#1C1A17] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[85vh]">

        {/* Image */}
        <motion.div
          className="relative overflow-hidden min-h-[65vw] lg:min-h-full order-1"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
        >
          <motion.img
            src={PHONE_IMG}
            alt="AgentTefi — outfit recommendation in action"
            className="absolute inset-0 w-full h-full object-cover object-center"
            loading="eager"
            decoding="async"
            initial={{ scale: 1.06 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.6, ease: 'easeOut' }}
          />
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to right, rgba(28,26,23,0.1) 0%, rgba(28,26,23,0.6) 100%)'
          }} />
        </motion.div>

        {/* Text */}
        <motion.div
          className="flex items-center px-10 sm:px-16 lg:px-20 py-24 sm:py-32 order-2"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="max-w-md">
            <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/60 mb-8">{t.label}</p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.08] whitespace-pre-line mb-8">
              {t.heading}
            </h2>
            <p className="text-white/55 text-sm sm:text-[15px] leading-[1.8] mb-10">{t.sub}</p>

            {/* Feature list */}
            <div className="space-y-3">
              {t.features.map((f, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.08 }}
                >
                  <span className="w-1 h-1 rounded-full bg-[#C4A882] flex-shrink-0" />
                  <span className="text-white/65 text-xs tracking-wide">{f}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}