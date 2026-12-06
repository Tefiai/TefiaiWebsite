import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';
import { useCopy, signupHref, loginHref } from '@/lib/siteCopy';
import LazyVideo from '@/components/landing/v2/LazyVideo';
import HeroChat from './HeroChat';
import { Container, Eyebrow, Pill, track } from './kit';

const ease = [0.16, 1, 0.3, 1];

// The Tefi film is 864×496: lovely behind type on a laptop, too soft for a phone screen,
// so phones get the HD still on top (and the upscaled film cut lower down) instead.
function useDesktop() {
  const q = '(min-width: 1024px)';
  const [d, setD] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = (e) => setD(e.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return d;
}

export default function Hero() {
  const { lang } = useLang();
  const t = useCopy(lang).hero;
  const desktop = useDesktop();
  const rise = (delay) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease, delay } });

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-white pt-16 lg:pt-20">
      {/* Phone: the editorial still, edge to edge */}
      <div className="lg:hidden relative aspect-[4/5] max-h-[72vh] w-full overflow-hidden bg-[#F3EFE9]">
        <img src="/ui/hero-mobile.jpg" alt="" fetchpriority="high" className="w-full h-full object-cover object-top" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent pointer-events-none" />
      </div>

      {/* Laptop: the Tefi film stays in view (Diego, Dec 5: "keep the first video visible").
          A soft white veil only behind the centre column keeps the headline crisp; the
          chat card is opaque ivory, so the film can run clearly at the sides. */}
      {desktop && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <video src="/video/hero-bg-v4.mp4" poster="/video/poster-hero-bg-v4.jpg" autoPlay muted loop playsInline preload="auto" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 520px 58% at 50% 40%, rgba(255,255,255,0.86) 0%, rgba(255,255,255,0.72) 50%, rgba(255,255,255,0.22) 85%, rgba(255,255,255,0.08) 100%)' }} />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />
        </div>
      )}

      <Container className="relative z-10 text-center pt-2 pb-16 lg:pt-[76px] lg:pb-20">
        <motion.div {...rise(0)}><Eyebrow>{t.eyebrow}</Eyebrow></motion.div>
        <motion.h1 {...rise(0.06)} id="hero-title" className="font-serif mt-5 text-[40px] sm:text-[52px] lg:text-[64px] leading-[1.1] tracking-[-0.025em] text-black text-balance">
          {t.title}
        </motion.h1>
        <motion.p {...rise(0.12)} className="mt-5 lg:mt-6 mx-auto max-w-[560px] text-[16px] lg:text-[17px] leading-[1.6] text-[#5C5C5C] text-pretty">
          {t.sub}
        </motion.p>

        <motion.div {...rise(0.2)} className="mt-9 lg:mt-10">
          <HeroChat />
        </motion.div>

        <motion.div {...rise(0.28)} className="mt-8 lg:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          <Pill href={signupHref('hero')} className="sm:!px-14" onClick={() => track('cta_click', { location: 'hero', label: 'signup' })}>{t.signup}</Pill>
          <Pill href={loginHref('hero')} variant="secondary" className="sm:!px-12" onClick={() => track('cta_click', { location: 'hero', label: 'login' })}>{t.login}</Pill>
        </motion.div>
      </Container>

      {/* Phone: the Tefi film as its own band (a lanczos-upscaled cut that stays crisp on 3× screens) */}
      {!desktop && (
        <div className="relative overflow-hidden bg-[#F3EFE9]" style={{ aspectRatio: '1168 / 672' }}>
          <LazyVideo src="/video/hero-film-m.mp4" poster="/video/poster-hero-film-m.jpg" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.45), rgba(0,0,0,0) 55%)' }} />
          <p className="absolute left-5 right-5 bottom-4 font-serif text-[22px] leading-tight text-white">{t.film}</p>
        </div>
      )}
    </section>
  );
}
