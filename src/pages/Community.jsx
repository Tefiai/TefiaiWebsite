import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';
import Navbar from '../components/landing/Navbar';
import Footer from '../components/landing/Footer';
import { Link } from 'react-router-dom';

const stories = [
  {
    img: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=900&q=88&auto=format&fit=crop&crop=center',
    role_en: 'The Working Mom',
    role_es: 'La Mamá Trabajadora',
    en_story: '"Every morning I open my closet and panic. I have beautiful clothes — but I always end up in the same three outfits. I need something that just tells me what to wear."',
    es_story: '"Cada mañana abro mi clóset y entro en pánico. Tengo ropa hermosa — pero siempre termino con los mismos tres outfits. Necesito algo que simplemente me diga qué ponerme."',
    tag_en: 'Decision Fatigue',
    tag_es: 'Fatiga de decisiones',
  },
  {
    img: 'https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=900&q=88&auto=format&fit=crop&crop=center',
    role_en: 'The Frequent Traveler',
    role_es: 'La Viajera Frecuente',
    en_story: '"I travel three weeks out of every month. My suitcase is always either overpacked or missing something critical. I need someone — or something — that packs for me."',
    es_story: '"Viajo tres semanas de cada mes. Mi maleta siempre está demasiado llena o me falta algo crítico. Necesito alguien — o algo — que empaque por mí."',
    tag_en: 'Travel Packing',
    tag_es: 'Empaque de viaje',
  },
  {
    img: 'https://images.unsplash.com/photo-1732992132965-9435621795e8?w=900&q=88&auto=format&fit=crop&crop=right',
    role_en: 'The Entrepreneur',
    role_es: 'La Emprendedora',
    en_story: '"I want to show up to every meeting looking intentional. I know my style — I just don\'t have the time or system to execute it consistently. That\'s what I need AgentTefi for."',
    es_story: '"Quiero llegar a cada reunión con una imagen intencional. Sé mi estilo — simplemente no tengo el tiempo ni el sistema para ejecutarlo consistentemente."',
    tag_en: 'Style Consistency',
    tag_es: 'Consistencia de estilo',
  },
  {
    img: 'https://images.unsplash.com/photo-1714386450251-54d9276d10dd?w=900&q=88&auto=format&fit=crop&crop=left',
    role_en: 'The Young Professional',
    role_es: 'La Profesional Joven',
    en_story: '"I graduated, got a real job, and realized I have no idea what my style is. I need help starting from scratch — with what I already own."',
    es_story: '"Me gradué, conseguí un trabajo real, y me di cuenta de que no sé cuál es mi estilo. Necesito ayuda para empezar desde cero — con lo que ya tengo."',
    tag_en: 'Style Discovery',
    tag_es: 'Descubrimiento de estilo',
  },
  {
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=88&auto=format&fit=crop&crop=center',
    role_en: 'The Executive',
    role_es: 'La Ejecutiva',
    en_story: '"I invest in good clothes. But my closet feels chaotic and I never feel like I look as good as I should. There\'s a gap between what I own and how I look."',
    es_story: '"Invierto en ropa de calidad. Pero mi clóset se siente caótico y nunca siento que me veo tan bien como debería. Hay una brecha entre lo que tengo y cómo me veo."',
    tag_en: 'Wardrobe Chaos',
    tag_es: 'Caos en el guardarropa',
  },
];

export default function Community() {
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
            {lang === 'en' ? 'Community' : 'Comunidad'}
          </motion.p>
          <motion.h1
            className="font-serif text-5xl sm:text-6xl lg:text-7xl text-[#1C1A17] leading-[1.04] max-w-2xl"
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {lang === 'en' ? (
              <>Real people.<br /><span className="italic text-[#8B6F5E]">Real closets.</span></>
            ) : (
              <>Personas reales.<br /><span className="italic text-[#8B6F5E]">Clósets reales.</span></>
            )}
          </motion.h1>
        </div>
      </section>

      {/* Stories */}
      <div className="max-w-6xl mx-auto px-6 sm:px-12 pb-28 sm:pb-44">
        <div className="grid grid-cols-1 gap-5">
          {stories.map((s, i) => (
            <motion.div
              key={i}
              className={`grid grid-cols-1 lg:grid-cols-5 gap-0 overflow-hidden bg-white border border-[#E8E0D4]`}
              style={{ borderRadius: '3px' }}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={`lg:col-span-2 overflow-hidden ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                <motion.img
                  src={s.img}
                  alt={lang === 'en' ? s.role_en : s.role_es}
                  className="w-full h-56 lg:h-full object-cover"
                  initial={{ scale: 1.05 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: 'easeOut' }}
                />
              </div>
              <div className={`lg:col-span-3 flex flex-col justify-center px-10 py-10 sm:py-14 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-[8px] tracking-[0.35em] uppercase text-[#C4A882]">
                    {lang === 'en' ? s.role_en : s.role_es}
                  </span>
                  <span className="w-px h-3 bg-[#E8E0D4]" />
                  <span className="text-[8px] tracking-[0.25em] uppercase text-[#8B6F5E]/60">
                    {lang === 'en' ? s.tag_en : s.tag_es}
                  </span>
                </div>
                <p className="font-serif text-xl sm:text-2xl text-[#1C1A17] leading-relaxed italic max-w-lg">
                  {lang === 'en' ? s.en_story : s.es_story}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <section className="py-24 bg-[#F5F0E8] text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1 }}
        >
          <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882] mb-6">
            {lang === 'en' ? 'Your story starts here.' : 'Tu historia empieza aquí.'}
          </p>
          <p className="font-serif text-4xl sm:text-5xl text-[#1C1A17] mb-10 leading-[1.06]">
            {lang === 'en' ? (
              <>You belong in<br /><span className="italic text-[#8B6F5E]">this community.</span></>
            ) : (
              <>Perteneces a<br /><span className="italic text-[#8B6F5E]">esta comunidad.</span></>
            )}
          </p>
          <Link
            to="/early-access"
            className="inline-flex items-center text-[10px] tracking-[0.25em] uppercase font-medium px-10 py-4 text-white transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, #B8934A 0%, #7A5030 100%)', borderRadius: '2px' }}
          >
            {lang === 'en' ? 'Join the Waitlist' : 'Unirse a la lista'}
          </Link>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}