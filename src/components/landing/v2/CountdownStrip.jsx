import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';

/*
 * CountdownStrip — the August launch, alive and ticking. Charcoal band with
 * gold serif numerals counting down to launch; CTA funnels to /onboarding
 * (the existing lead-capture flow — untouched).
 */

const LAUNCH = new Date('2026-08-31T00:00:00-05:00');

const copy = {
  en: { eyebrow: 'Launching August 2026', title: 'The future of personal image arrives this August.', sub: 'Founding members get first access, founder pricing, and their style profile ready on day one.', cta: 'Reserve Your Spot', units: ['Days', 'Hours', 'Min', 'Sec'] },
  es: { eyebrow: 'Lanzamiento Agosto 2026', title: 'El futuro de la imagen personal llega este agosto.', sub: 'Los miembros fundadores reciben acceso primero, precio de fundador y su perfil de estilo listo desde el día uno.', cta: 'Reserva Tu Lugar', units: ['Días', 'Horas', 'Min', 'Seg'] },
  pt: { eyebrow: 'Lançamento Agosto 2026', title: 'O futuro da imagem pessoal chega em agosto.', sub: 'Membros fundadores têm acesso primeiro, preço de fundador e seu perfil de estilo pronto no primeiro dia.', cta: 'Reserve Seu Lugar', units: ['Dias', 'Horas', 'Min', 'Seg'] },
};

function useCountdown() {
  const calc = () => {
    const diff = Math.max(0, LAUNCH.getTime() - Date.now());
    return {
      d: Math.floor(diff / 86400000),
      h: Math.floor(diff / 3600000) % 24,
      m: Math.floor(diff / 60000) % 60,
      s: Math.floor(diff / 1000) % 60,
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const iv = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(iv);
  }, []);
  return t;
}

export default function CountdownStrip() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;
  const navigate = useNavigate();
  const cd = useCountdown();
  const cells = [cd.d, cd.h, cd.m, cd.s];

  return (
    <section className="relative bg-[#17140F] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 70% at 50% 110%, rgba(168,135,74,0.14), transparent 70%)' }} />
      <div className="relative max-w-[1320px] mx-auto px-6 sm:px-10 py-16 sm:py-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#A8874A]/40 bg-[#A8874A]/10 px-4 py-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5C98F] animate-pulse-dot" />
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#E5C98F] font-medium">{t.eyebrow}</span>
            </div>
            <h2 className="font-serif text-[2rem] sm:text-[2.7rem] leading-[1.08] text-[#F4EFE8] max-w-[520px]">{t.title}</h2>
            <p className="mt-5 max-w-[440px] text-[14px] leading-[1.8] text-[#B7AA97]">{t.sub}</p>
            <button
              onClick={() => navigate('/onboarding')}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#F4EFE8] text-[#211C18] text-[12px] tracking-[0.14em] uppercase font-medium px-8 py-4 hover:bg-white hover:-translate-y-0.5 transition-all duration-200"
            >
              {t.cta} <ArrowRight size={15} />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-4 gap-3 sm:gap-4"
          >
            {cells.map((v, i) => (
              <div key={t.units[i]} className="rounded-2xl border border-[#F4EFE8]/10 bg-[#F4EFE8]/[0.04] px-2 py-6 sm:py-8 text-center">
                <div className="font-serif text-[2rem] sm:text-[3rem] leading-none text-[#E5C98F] tabular-nums">
                  {String(v).padStart(2, '0')}
                </div>
                <div className="mt-2.5 text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-[#B7AA97]">{t.units[i]}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
