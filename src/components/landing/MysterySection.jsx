import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

// Real AgentTefi AI imagery
const APP_IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/fa5c64d31_image_04_suitcase_packing.png';
const CLOSET_IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/74d88ed9d_img6d_community_woman_morning.jpg';

export default function MysterySection() {
  const { lang } = useLang();

  return (
    <section className="bg-[#1C1A17] overflow-hidden">

      {/* Part 1 — Full bleed closet image with AI overlay */}
      <div className="relative min-h-[85vh] flex items-end">
        <motion.img
          src={CLOSET_IMG}
          alt="Full wardrobe — closet full, nothing to wear"
          className="absolute inset-0 w-full h-full object-cover object-center"
          initial={{ scale: 1.05 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 3, ease: 'easeOut' }}
        />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to top, rgba(10,8,5,0.97) 0%, rgba(10,8,5,0.6) 40%, rgba(10,8,5,0.1) 100%)'
        }} />

        {/* Centered text overlay */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 sm:px-12 pb-20 sm:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/60 mb-7">
              {lang === 'en' ? 'The Intelligence' : 'La Inteligencia'}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.06] mb-7 max-w-2xl">
              {lang === 'en' ? (
                <>A closet full of clothes.<br /><span className="italic text-white/38">Nothing to wear.</span></>
              ) : (
                <>Un clóset lleno de ropa.<br /><span className="italic text-white/38">Nada que ponerte.</span></>
              )}
            </h2>
            <p className="text-white/38 text-base leading-relaxed max-w-md">
              {lang === 'en'
                ? 'AgentTefi sees your entire wardrobe and tells you exactly what to wear — for every moment of your day.'
                : 'AgentTefi ve tu guardarropa completo y te dice exactamente qué ponerte — para cada momento de tu día.'}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Part 2 — Split: AI virtual try-on image + text */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Image */}
        <motion.div
          className="relative overflow-hidden min-h-[60vh]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
        >
          <motion.img
            src={APP_IMG}
            alt="AgentTefi AI virtual try-on — closet intelligence"
            className="absolute inset-0 w-full h-full object-cover object-center"
            initial={{ scale: 1.04 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.2, ease: 'easeOut' }}
          />
          <div className="absolute inset-0 bg-black/10" />
        </motion.div>

        {/* Text */}
        <motion.div
          className="flex items-center bg-[#1C1A17] px-10 sm:px-16 py-16 sm:py-20"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="max-w-md">
            <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/60 mb-7">
              {lang === 'en' ? 'Virtual Try-On' : 'Prueba Virtual'}
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl text-white leading-[1.08] mb-6">
              {lang === 'en' ? (
                <>See it on you.<br /><span className="italic text-white/38">Before you try it on.</span></>
              ) : (
                <>Vélo en ti.<br /><span className="italic text-white/38">Antes de probártelo.</span></>
              )}
            </h3>
            <p className="text-white/38 text-sm leading-relaxed mb-10">
              {lang === 'en'
                ? 'AgentTefi visualizes full outfits from your wardrobe — styled to your body, your colors, and your moment. No guessing. No waste.'
                : 'AgentTefi visualiza outfits completos de tu guardarropa — estilizados para tu cuerpo, tus colores y tu momento.'}
            </p>

            {/* Mini feature list */}
            <div className="space-y-4">
              {[
                { en: 'Outfit visualization from your actual closet', es: 'Visualización de outfits de tu clóset real' },
                { en: 'Color-matched to your personal palette', es: 'Combinado con tu paleta personal' },
                { en: 'Adapted to your schedule and the weather', es: 'Adaptado a tu agenda y el clima' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-4 border-t border-white/8 pt-4"
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                >
                  <span className="font-serif text-[#C4A882]/40 text-xs tracking-widest mt-0.5 w-4 flex-shrink-0">{String(i + 1).padStart(2, '0')}</span>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {lang === 'en' ? item.en : item.es}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}