import React from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';
import { useCopy, signupHref, loginHref } from '@/lib/siteCopy';
import HeroChat from './HeroChat';
import { Container, Eyebrow, Pill, Accent, track } from './kit';

const ease = [0.16, 1, 0.3, 1];

// 1 · Hero (laptop mockup v2): white page, centred headline, the chat card, two buttons.
export default function Hero() {
  const { lang } = useLang();
  const t = useCopy(lang).hero;
  const rise = (delay) => ({ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, ease, delay } });

  return (
    <section id="top" aria-labelledby="hero-title" className="bg-white pt-[65px] lg:pt-[81px]">
      <Container className="text-center pt-12 pb-16 lg:pt-[76px] lg:pb-20">
        <motion.div {...rise(0)}><Eyebrow>{t.eyebrow}</Eyebrow></motion.div>
        <motion.h1 {...rise(0.05)} id="hero-title" className="font-serif mt-5 text-[40px] sm:text-[52px] lg:text-[64px] leading-[1.1] text-black text-balance">
          <Accent text={t.title} />
        </motion.h1>
        <motion.p {...rise(0.1)} className="mt-5 lg:mt-[22px] mx-auto max-w-[560px] text-[16px] lg:text-[17px] leading-[1.6] text-[#5C5C5C] text-pretty">
          {t.sub}
        </motion.p>

        <motion.div {...rise(0.16)} className="mt-9">
          <HeroChat />
        </motion.div>

        <motion.div {...rise(0.22)} className="mt-8 lg:mt-9 flex flex-col sm:flex-row items-stretch sm:items-start justify-center gap-3">
          <Pill href={signupHref('hero')} className="sm:!px-14" onClick={() => track('cta_click', { location: 'hero', label: 'signup' })}>{t.signup}</Pill>
          <Pill href={loginHref('hero')} variant="secondary" className="sm:!px-12" onClick={() => track('cta_click', { location: 'hero', label: 'login' })}>{t.login}</Pill>
        </motion.div>
      </Container>
    </section>
  );
}
