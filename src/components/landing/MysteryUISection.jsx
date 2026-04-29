import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';

const cards = [
  { label: 'Morning', time: '7:14 AM', note: 'Low energy. Meeting at 9.' },
  { label: 'Travel', time: 'Lisbon → NYC', note: '4 days. Formal + casual.' },
  { label: 'High performance', time: 'Thursday', note: 'Board presentation.' },
];

export default function MysteryUISection() {
  const { lang } = useLang();

  return (
    <section className="py-32 sm:py-48 bg-[#F5F2EC] overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 sm:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#8C7B6B] mb-8">
              {lang === 'en' ? 'The intelligence' : 'La inteligencia'}
            </p>
            <p className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1A17] leading-tight">
              {lang === 'en'
                ? <>You won't need to think<br />about what to do next.<br /><em className="text-[#A8874A]">It already knows.</em></>
                : <>No tendrás que pensar<br />qué hacer después.<br /><em className="text-[#A8874A]">Ya lo sabe.</em></>
              }
            </p>
          </motion.div>

          {/* Blurred floating cards */}
          <div className="relative h-80 sm:h-96">
            {cards.map((card, i) => (
              <motion.div
                key={card.label}
                className="absolute bg-white/70 backdrop-blur-md border border-[#EDE8DF] px-6 py-5 shadow-sm"
                style={{
                  top: `${i * 28}%`,
                  left: `${i % 2 === 0 ? '0%' : '15%'}`,
                  width: '75%',
                  filter: i === 1 ? 'blur(0px)' : `blur(${(i === 0 ? 1 : 1.5)}px)`,
                  opacity: i === 1 ? 1 : 0.65,
                  zIndex: i === 1 ? 10 : 5,
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: i === 1 ? 1 : 0.65, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: i * 0.15 }}
              >
                <p className="text-[9px] tracking-[0.3em] uppercase text-[#8C7B6B] mb-2">{card.label}</p>
                <p className="font-serif text-xl text-[#1C1A17]">{card.time}</p>
                <p className="text-xs text-[#8C7B6B] mt-1">{card.note}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}