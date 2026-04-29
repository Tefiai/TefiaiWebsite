import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

export default function ShiftSection() {
  const { lang } = useLang();

  return (
    <section className="py-32 sm:py-48 bg-[#EDE8DF]">
      <div className="max-w-4xl mx-auto px-8 sm:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          {lang === 'en' ? (
            <>
              <p className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#1C1A17] leading-tight">
                The problem isn't you.
              </p>
              <p className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#8C7B6B] leading-tight mt-6">
                It's that everything around you<br />
                is static…<br />
                <span className="text-[#1C1A17]">while your life is not.</span>
              </p>
            </>
          ) : (
            <>
              <p className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#1C1A17] leading-tight">
                El problema no eres tú.
              </p>
              <p className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#8C7B6B] leading-tight mt-6">
                Es que todo a tu alrededor<br />
                es estático…<br />
                <span className="text-[#1C1A17]">mientras tu vida no lo es.</span>
              </p>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}