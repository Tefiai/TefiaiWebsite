import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { CheckCircle2, Lock } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { buildSignupPayload } from '@/lib/signupUtils';

const FINAL_IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/a20170785_49ad9554-a54e-4bcc-b703-4e7490b96d14.png';

const challenges = ['Decision fatigue', 'Packing for trips', "Don't know my style", "Clothes don't fit right", 'Other'];

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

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

const copy = {
  en: {
    label: 'Your Spot Is Waiting',
    line1: "You don't need more clothes.",
    line2: 'You need clarity.',
    sub: 'Join the people who are done with decision fatigue.',
    name: 'Full name',
    email: 'Email address',
    challenge: 'Biggest challenge? (optional)',
    cta: 'Secure My Spot',
    s1: "You're in.", s2: 'Welcome to the future of your closet.',
    first: 'Be the first inside',
    p1: 'Founding Member already inside', pN: 'Founding Members already inside',
    errName: 'Please enter your name', errEmail: 'Please enter a valid email',
  },
  es: {
    label: 'Tu Lugar Te Espera',
    line1: 'No necesitas más ropa.',
    line2: 'Necesitas claridad.',
    sub: 'Únete a quienes ya no sufren de fatiga de decisión.',
    name: 'Nombre completo',
    email: 'Correo electrónico',
    challenge: '¿Tu mayor reto? (opcional)',
    cta: 'Asegurar Mi Lugar',
    s1: 'Ya estás dentro.', s2: 'Bienvenido al futuro de tu clóset.',
    first: 'Sé el primero en entrar',
    p1: 'Miembro Fundador ya está dentro', pN: 'Miembros Fundadores ya están dentro',
    errName: 'Por favor ingresa tu nombre', errEmail: 'Por favor ingresa un email válido',
  },
  pt: {
    label: 'Sua Vaga Está Esperando',
    line1: 'Você não precisa de mais roupas.',
    line2: 'Você precisa de clareza.',
    sub: 'Junte-se a quem parou de sofrer com a fadiga de decisão.',
    name: 'Nome completo',
    email: 'Endereço de email',
    challenge: 'Maior desafio? (opcional)',
    cta: 'Garantir Meu Lugar',
    s1: 'Você está dentro.', s2: 'Bem-vindo ao futuro do seu guarda-roupa.',
    first: 'Seja o primeiro',
    p1: 'Membro Fundador já está dentro', pN: 'Membros Fundadores já estão dentro',
    errName: 'Por favor insira seu nome', errEmail: 'Por favor insira um email válido',
  },
};

export default function FinalCTA() {
  const { lang } = useLang();
  const t = copy[lang] ?? copy.en;
  const [form, setForm] = useState({ full_name: '', email: '', wardrobe_challenge: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    base44.entities.WaitlistSignup.list().then(list => setCount(list.length)).catch(() => {});
  }, []);

  const validate = () => {
    const e = {};
    if (!form.full_name.trim()) e.full_name = t.errName;
    if (!isValidEmail(form.email)) e.email = t.errEmail;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field, value) => {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await base44.entities.WaitlistSignup.create(buildSignupPayload(form, lang, 'final_cta'));
      setCount(c => c + 1);
      setJoined(true);
    } catch (err) {
      setErrors({ submit: t.errSubmit || 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="waitlist-final" className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#1C1A17]">
      <motion.img
        src={FINAL_IMG}
        alt="Confident person — closet clarity"
        className="absolute inset-0 w-full h-full object-cover object-center"
        loading="eager"
        decoding="async"
        initial={{ scale: 1.05 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.6, ease: 'easeOut' }}
      />
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to right, rgba(6,4,2,0.97) 0%, rgba(6,4,2,0.78) 45%, rgba(6,4,2,0.25) 75%, transparent 95%)'
      }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25" />
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 50% 35% at 10% 85%, rgba(196,164,110,0.12) 0%, transparent 65%)'
      }} />

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-14 py-24 w-full">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-3 mb-7">
            <div className="w-6 h-px bg-[#C4A882]/40" />
            <p className="text-[10px] tracking-[0.45em] uppercase text-[#C4A882]/80">{t.label}</p>
          </div>
          <h2 className="font-serif text-[2.4rem] sm:text-5xl lg:text-6xl text-white leading-[1.06] mb-4">
            {t.line1}<br />
            <span className="italic text-white/50">{t.line2}</span>
          </h2>
          <p className="text-white/65 text-[14px] sm:text-[15px] leading-[1.75] max-w-sm mb-10 font-light">{t.sub}</p>

          <div className="w-full max-w-xs">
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
                      className={`w-full px-5 py-3.5 rounded-xl bg-white/8 backdrop-blur-sm border text-sm text-white placeholder:text-white/28 focus:outline-none transition-all duration-300 min-h-[48px] ${
                        errors.full_name ? 'border-red-400/60' : 'border-white/14 focus:border-[#C4A882]/55'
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
                      className={`w-full px-5 py-3.5 rounded-xl bg-white/8 backdrop-blur-sm border text-sm text-white placeholder:text-white/28 focus:outline-none transition-all duration-300 min-h-[48px] ${
                        errors.email ? 'border-red-400/60' : 'border-white/14 focus:border-[#C4A882]/55'
                      }`}
                    />
                    {errors.email && (
                      <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                        className="text-red-400/80 text-[10px] px-1">{errors.email}</motion.p>
                    )}
                  </div>

                  <select
                    value={form.wardrobe_challenge}
                    onChange={e => handleChange('wardrobe_challenge', e.target.value)}
                    className="w-full px-5 py-3.5 rounded-xl bg-white/8 backdrop-blur-sm border border-white/14 text-sm text-white/60 focus:outline-none focus:border-[#C4A882]/55 transition-all duration-300 min-h-[48px]"
                  >
                    <option value="" className="bg-[#1C1A17]">{t.challenge}</option>
                    {challenges.map(c => <option key={c} value={c} className="bg-[#1C1A17]">{c}</option>)}
                  </select>

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ translateY: -2, background: 'linear-gradient(135deg, #C4A882 0%, #8B6F5E 100%)' }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3.5 rounded-xl text-[10px] tracking-[0.28em] uppercase font-semibold text-white transition-colors duration-200 disabled:opacity-50 min-h-[48px] mt-1"
                    style={{ background: 'linear-gradient(135deg, #B8934A 0%, #7A5030 100%)' }}
                  >
                    {loading ? (
                      <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1, repeat: Infinity }}>· · ·</motion.span>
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
                  className="py-5 flex flex-col gap-2"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#C4A882]" />
                    <p className="font-serif text-2xl text-white">{t.s1}</p>
                  </div>
                  <p className="text-white/35 text-sm font-light leading-relaxed">{t.s2}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-4 flex items-center gap-2.5">
              <Lock className="w-3 h-3 text-[#C4A882]/40 flex-shrink-0" />
              <p className="text-[10px] text-white/40 tracking-wide">
                {count === 0
                  ? <span className="italic">{t.first}</span>
                  : <><span className="text-[#C4A882] font-medium"><AnimatedCounter value={count} /></span> {count === 1 ? t.p1 : t.pN}</>
                }
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}