import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

export default function VisionSection() {
  const { lang } = useLang();

  return (
    <section className="py-40 sm:py-56 bg-[#1C1A17]">
      <div className="max-w-4xl mx-auto px-8 sm:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {lang === 'en' ? (
            <>
              <p className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#F5F2EC] leading-tight">
                We're not building an app.
              </p>
              <p className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#A8874A] leading-tight mt-4">
                We're building the intelligence layer<br />
                for how people live.
              </p>
            </>
          ) : (
            <>
              <p className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#F5F2EC] leading-tight">
                No estamos construyendo una app.
              </p>
              <p className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#A8874A] leading-tight mt-4">
                Estamos construyendo la capa de inteligencia<br />
                para cómo viven las personas.
              </p>
            </>
          )}
        </motion.div>

        <motion.div
          className="mt-20 sm:mt-28"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.4 }}
        >
          <div className="w-12 h-[1px] bg-[#A8874A]/40 mx-auto mb-8" />
          <p className="font-serif text-xl sm:text-2xl text-[#F5F2EC]/60 italic">
            {lang === 'en'
              ? 'This is where life meets intelligence.'
              : 'Aquí es donde la vida se encuentra con la inteligencia.'
            }
          </p>
        </motion.div>
      </div>
    </section>
  );
}