import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Lock, CheckCircle2 } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';

const HERO_IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/fb6e1f46e_generated_image.png';

const copy = {
  en: {
    label: 'Closet Intelligence',
    line1: ['A', 'closet', 'full', 'of', 'clothes.'],
    line2: 'Yet somehow… nothing feels right.',
    sub: 'Life moves. Plans change. Your style should too.',
    cta_sub: 'AI that adapts your wardrobe to your real life.',
    name: 'Full name',
    email: 'Email address',
    cta: 'Request Early Access',
    success1: "You're in.",
    success2: 'Welcome to the future of your closet.',
    first: 'Be among the first inside',
    people1: 'Founding Member already inside',
    peopleN: 'Founding Members already inside',
    errName: 'Please enter your name',
    errEmail: 'Please enter a valid email',
  },
  es: {
    label: 'Inteligencia de Clóset',
    line1: ['El', 'clóset', 'lleno', 'de', 'ropa.'],
    line2: 'Y aun así… nada se siente bien.',
    sub: 'La vida avanza. Los planes cambian. Tu estilo también debería.',
    cta_sub: 'IA que adapta tu guardarropa a tu vida real.',
    name: 'Nombre completo',
    email: 'Correo electrónico',
    cta: 'Solicitar Acceso Anticipado',
    success1: 'Ya estás dentro.',
    success2: 'Bienvenido al futuro de tu clóset.',
    first: 'Sé de los primeros en entrar',
    people1: 'Miembro Fundador ya está dentro',
    peopleN: 'Miembros Fundadores ya están dentro',
    errName: 'Por favor ingresa tu nombre',
    errEmail: 'Por favor ingresa un email válido',
  },
  pt: {
    label: 'Inteligência de Guarda-Roupa',
    line1: ['Um', 'guarda-roupa', 'cheio', 'de', 'roupas.'],
    line2: 'E ainda assim… nada parece certo.',
    sub: 'A vida avança. Os planos mudam. Seu estilo também deveria.',
    cta_sub: 'IA que adapta seu guarda-roupa à sua vida real.',
    name: 'Nome completo',
    email: 'Endereço de email',
    cta: 'Solicitar Acesso Antecipado',
    success1: 'Você está dentro.',
    success2: 'Bem-vindo ao futuro do seu guarda-roupa.',
    first: 'Seja um dos primeiros',
    people1: 'Membro Fundador já está dentro',
    peopleN: 'Membros Fundadores já estão dentro',
    errName: 'Por favor insira seu nome',
    errEmail: 'Por favor insira um email válido',
  },
};

function AnimatedCounter({ value }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (value === 0) return;
    let start = 0;
    const step = Math.ceil(value / 20);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) { setDisplay(value); clearInterval(timer); }
      else setDisplay(start);
    }, 30);
    return () => clearInterval(timer);
  }, [value]);
  return <span>{display.toLocaleString()}</span>;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function HeroSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;
  const [form, setForm] = useState({ full_name: '', email: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);
  const [count, setCount] = useState(0);
  const { scrollY } = useScroll();

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const imgY = useTransform(scrollY, [0, 600], [0, isMobile ? 0 : 50]);

  useEffect(() => {
    base44.entities.WaitlistSignup.list()
      .then(list => setCount(list.length))
      .catch(() => {});
  }, []);

  const validate = () => {
    const e = {};
    if (!form.full_name.trim()) e.full_name = t.errName;
    if (!isValidEmail(form.email)) e.email = t.errEmail;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await base44.entities.WaitlistSignup.create({ ...form, signup_section: 'hero' });
    setCount(c => c + 1);
    setJoined(true);
    setLoading(false);
  };

  const handleChange = (field, value) => {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: undefined }));
  };

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-[#1C1A17]">

      {/* ── HERO IMAGE ── */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.img
          src={HERO_IMG}
          alt="Luxury walk-in closet"
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{ y: imgY, imageRendering: 'auto' }}
          loading="eager"
          decoding="async"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 14, ease: 'easeOut' }}
        />

        {/* Gradients */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to bottom, rgba(20,15,10,0.3) 0%, rgba(20,15,10,0.5) 35%, rgba(10,8,5,0.82) 75%, rgba(10,8,5,0.97) 100%)'
        }} />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to right, rgba(10,8,5,0.5) 0%, transparent 65%)'
        }} />

        {/* Cinematic light sweep */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(115deg, transparent 20%, rgba(196,168,130,0.06) 45%, rgba(196,168,130,0.13) 50%, rgba(196,168,130,0.06) 55%, transparent 80%)',
          }}
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 9, ease: 'easeInOut', repeat: Infinity, repeatDelay: 7 }}
        />

        {/* Vignette breathe */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, transparent 40%, rgba(10,8,5,0.4) 100%)' }}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity }}
        />
      </div>

      {/* ── CONTENT ── */}
      <div className="relative z-10 flex-1 flex flex-col justify-end pb-16 sm:pb-24 px-6 sm:px-12 max-w-4xl pt-24">

        <motion.div
          className="flex items-center gap-3 mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          <div className="w-5 h-px bg-[#C4A882]/50" />
          <p className="text-[9px] tracking-[0.5em] uppercase text-[#C4A882]/70">{t.label}</p>
        </motion.div>

        {/* Staggered headline — re-keyed on lang so words re-animate on language switch */}
        <h1 className="font-serif text-[2.8rem] sm:text-[4.2rem] lg:text-[5.2rem] leading-[1.04] text-white mb-3">
          <span className="block overflow-hidden">
            {t.line1.map((word, i) => (
              <motion.span
                key={`${lang}-${i}`}
                className="inline-block mr-[0.25em]"
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.2 + i * 0.08 }}
              >
                {word}
              </motion.span>
            ))}
          </span>
          <motion.span
            key={`${lang}-line2`}
            className="block italic text-white/35 mt-2 leading-[1.1]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.9 }}
          >
            {t.line2}
          </motion.span>
        </h1>

        <motion.p
          className="text-white/45 text-sm sm:text-[15px] font-light max-w-[260px] mb-2 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.15 }}
        >
          {t.sub}
        </motion.p>

        <motion.p
          className="text-[#C4A882]/60 text-[11px] tracking-wide mb-8 font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
        >
          {t.cta_sub}
        </motion.p>

        {/* ── FORM ── */}
        <motion.div
          id="waitlist"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="w-full max-w-sm"
        >
          <AnimatePresence mode="wait">
            {!joined ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="flex flex-col gap-2.5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {/* Name field */}
                <div className="flex flex-col gap-1">
                  <input
                    type="text"
                    placeholder={t.name}
                    value={form.full_name}
                    onChange={e => handleChange('full_name', e.target.value)}
                    className={`w-full px-5 py-3.5 rounded-xl bg-white/10 backdrop-blur-sm border text-sm text-white placeholder:text-white/30 focus:outline-none focus:bg-white/14 transition-all duration-300 min-h-[48px] ${
                      errors.full_name ? 'border-red-400/60 focus:border-red-400' : 'border-white/16 focus:border-[#C4A882]/60'
                    }`}
                  />
                  {errors.full_name && (
                    <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                      className="text-red-400/80 text-[10px] px-1">{errors.full_name}</motion.p>
                  )}
                </div>

                {/* Email field */}
                <div className="flex flex-col gap-1">
                  <input
                    type="email"
                    placeholder={t.email}
                    value={form.email}
                    onChange={e => handleChange('email', e.target.value)}
                    className={`w-full px-5 py-3.5 rounded-xl bg-white/10 backdrop-blur-sm border text-sm text-white placeholder:text-white/30 focus:outline-none focus:bg-white/14 transition-all duration-300 min-h-[48px] ${
                      errors.email ? 'border-red-400/60 focus:border-red-400' : 'border-white/16 focus:border-[#C4A882]/60'
                    }`}
                  />
                  {errors.email && (
                    <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                      className="text-red-400/80 text-[10px] px-1">{errors.email}</motion.p>
                  )}
                </div>

                {/* Submit button */}
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ translateY: -2, background: 'linear-gradient(135deg, #C4A882 0%, #8B6F5E 100%)' }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3.5 rounded-xl text-[10px] tracking-[0.25em] uppercase font-semibold text-white transition-colors duration-200 disabled:opacity-50 min-h-[48px]"
                  style={{ background: 'linear-gradient(135deg, #B8934A 0%, #7A5030 100%)' }}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1, repeat: Infinity }}>· · ·</motion.span>
                    </span>
                  ) : t.cta}
                </motion.button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="py-4 flex flex-col gap-2"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#C4A882]" />
                  <p className="font-serif text-2xl text-white">{t.success1}</p>
                </div>
                <p className="text-white/40 text-sm font-light">{t.success2}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Founding Members counter */}
          <div className="mt-4 flex items-center gap-2.5">
            <Lock className="w-3 h-3 text-[#C4A882]/40 flex-shrink-0" />
            <p className="text-[10px] text-white/40 tracking-wide">
              {count === 0
                ? <span className="italic">{t.first}</span>
                : <><span className="text-[#C4A882] font-medium not-italic"><AnimatedCounter value={count} /></span> {count === 1 ? t.people1 : t.peopleN}</>
              }
            </p>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.2 }}
      >
        <motion.div
          className="w-px bg-gradient-to-b from-transparent via-white/30 to-transparent"
          style={{ height: '48px' }}
          animate={{ scaleY: [0.4, 1, 0.4], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2.5, ease: 'easeInOut', repeat: Infinity }}
        />
      </motion.div>

      {/* Fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-[#FAF8F5]" />
    </section>
  );
}