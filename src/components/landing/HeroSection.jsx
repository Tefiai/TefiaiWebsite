import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Lock, CheckCircle2 } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { buildSignupPayload } from '@/lib/signupUtils';

// 9 unique hero backgrounds — cinematic rotation (none repeat anywhere else on the page)
const HERO_IMGS = [
  {
    src: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/94f95d36e_49ad9554-a54e-4bcc-b703-4e7490b96d14.png',
    pos: 'object-center',
  },
  {
    src: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/8a642aa40_image_01_closet_woman.png',
    pos: 'object-center',
  },
  {
    src: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/aabcb4983_image_new_01_mirror.png',
    pos: 'object-center',
  },
  {
    src: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/296d0f32c_b4_01_color_draping.jpg',
    pos: 'object-center',
  },
  {
    src: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/4c2e11010_b2_02_color_palette_winter.jpg',
    pos: 'object-center',
  },
  {
    src: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/9cf246b79_b3_10_first_impression_power.jpg',
    pos: 'object-top',
  },
  {
    src: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/8d3868fdf_b3_09_capsule_wardrobe_reveal.jpg',
    pos: 'object-center',
  },
  {
    src: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/c7b09e012_trends_02_six_trends_board.jpg',
    pos: 'object-center',
  },
  {
    src: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/af46c2513_b2_01_virtual_tryon_v3.jpg',
    pos: 'object-center',
  },
  {
    src: 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/26e8d18a9_trends_01_quiet_luxury.jpg',
    pos: 'object-top',
  },
];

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
  const [imgIndex, setImgIndex] = useState(0);
  const { scrollY } = useScroll();

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const imgY = useTransform(scrollY, [0, 600], [0, isMobile ? 0 : 50]);

  // Rotate background image every 4.5s
  useEffect(() => {
    const interval = setInterval(() => {
      setImgIndex(i => (i + 1) % 4);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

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
    try {
      await base44.entities.WaitlistSignup.create(buildSignupPayload(form, lang, 'hero'));
      setCount(c => c + 1);
      setJoined(true);
    } catch (err) {
      setErrors({ submit: t.errSubmit || 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: undefined }));
  };

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-[#1C1A17]">

      {/* ── HERO IMAGE CAROUSEL ── */}
      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence>
          <motion.img
            key={imgIndex}
            src={HERO_IMGS[imgIndex].src}
            alt="AgentTefi hero"
            className={`absolute inset-0 w-full h-full object-cover ${HERO_IMGS[imgIndex].pos}`}
            style={{ y: imgY }}
            loading="eager"
            decoding="async"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: 'easeInOut' }}
          />
        </AnimatePresence>

        {/* Gradients — cinematic layering */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to bottom, rgba(12,9,6,0.15) 0%, rgba(12,9,6,0.35) 25%, rgba(8,6,3,0.80) 65%, rgba(6,4,2,0.97) 100%)'
        }} />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to right, rgba(6,4,2,0.78) 0%, rgba(6,4,2,0.28) 45%, rgba(6,4,2,0.05) 72%, transparent 90%)'
        }} />

        {/* Vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 120% 100% at 50% 50%, transparent 25%, rgba(6,4,2,0.45) 100%)' }}
        />

        {/* Warm amber glow — lower left */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 55% 40% at 12% 95%, rgba(196,164,110,0.14) 0%, transparent 65%)' }}
        />

        {/* Top center subtle light leak */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 30% at 65% 0%, rgba(196,164,110,0.06) 0%, transparent 70%)' }}
        />
      </div>

      {/* Image index dots */}
      <div className="absolute top-6 right-6 sm:right-10 z-20 flex flex-col gap-2 items-center">
        {HERO_IMGS.map((_, i) => (
          <button
            key={i}
            onClick={() => setImgIndex(i)}
            className="w-px transition-all duration-500 rounded-full"
            style={{
              height: i === imgIndex ? '28px' : '12px',
              background: i === imgIndex ? 'rgba(196,168,130,0.75)' : 'rgba(255,255,255,0.2)',
            }}
          />
        ))}
      </div>

      {/* ── CONTENT ── */}
      <div className="relative z-10 flex-1 flex flex-col justify-end pb-16 sm:pb-24 px-6 sm:px-12 max-w-4xl pt-28 sm:pt-24">

        <motion.div
          className="flex items-center gap-2 mb-6 mt-16"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          <div className="w-5 h-px bg-[#C4A882]/70" />
          <p className="text-[13px] sm:text-[14px] tracking-[0.3em] uppercase text-[#C4A882] font-medium">{t.label}</p>
        </motion.div>

        <h1 className="font-serif text-[2.4rem] sm:text-[3.8rem] lg:text-[5rem] leading-[1.04] text-white mb-3">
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
          className="text-white/80 text-[15px] sm:text-[17px] font-light max-w-[340px] mb-2 leading-[1.72]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.15 }}
        >
          {t.sub}
        </motion.p>

        <motion.p
          className="text-[#C4A882] text-[11px] sm:text-[12px] tracking-[0.18em] mb-8 font-light uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.32 }}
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
                {errors.submit && (
                  <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                    className="text-red-400/80 text-[10px] px-1 text-center">{errors.submit}</motion.p>
                )}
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
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-[#1C1A17]" />
    </section>
  );
}