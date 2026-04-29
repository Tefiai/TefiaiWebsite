import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

export default function VisionSection() {
  const { lang } = useLang();

  return (
    <section className="py-40 sm:py-64 bg-[#F5F2EC]">
      <div className="max-w-3xl mx-auto px-8 sm:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {lang === 'en' ? (
            <>
              <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#8C7B6B] leading-snug">
                We're not building a styling app.
              </p>
              <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1A17] leading-snug mt-4">
                We're building the intelligence layer<br />for how people live.
              </p>
            </>
          ) : (
            <>
              <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#8C7B6B] leading-snug">
                No estamos construyendo una app de estilo.
              </p>
              <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1A17] leading-snug mt-4">
                Estamos construyendo la capa de inteligencia<br />para la vida.
              </p>
            </>
          )}

          <motion.div
            className="mt-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, delay: 0.4 }}
          >
            <div className="w-8 h-[1px] bg-[#A8874A]/50 mb-8" />
            <p className="font-serif text-xl sm:text-2xl text-[#8C7B6B] italic">
              {lang === 'en'
                ? 'This is where decisions become effortless.'
                : 'Aquí es donde decidir deja de ser esfuerzo.'}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}