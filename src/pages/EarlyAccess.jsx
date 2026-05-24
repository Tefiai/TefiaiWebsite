import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLang } from '@/lib/LanguageContext';
import { base44 } from '@/api/base44Client';
import { buildSignupPayload } from '@/lib/signupUtils';
import Navbar from '../components/landing/Navbar';
import Footer from '../components/landing/Footer';
import { Lock } from 'lucide-react';

const challenges = [
  { en: 'Decision fatigue', es: 'Fatiga de decisiones', val: 'Decision fatigue' },
  { en: 'Packing for trips', es: 'Empacar para viajes', val: 'Packing for trips' },
  { en: "Don't know my style", es: 'No conozco mi estilo', val: "Don't know my style" },
  { en: "Clothes don't fit right", es: 'La ropa no me queda bien', val: "Clothes don't fit right" },
  { en: 'Other', es: 'Otro', val: 'Other' },
];

const IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/9cf246b79_b3_10_first_impression_power.jpg';

export default function EarlyAccess() {
  const { lang } = useLang();
  const [form, setForm] = useState({ full_name: '', email: '', wardrobe_challenge: '', referral_source: '' });
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);
  const [count, setCount] = useState(0);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    base44.entities.WaitlistSignup.list().then(list => setCount(list.length)).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.full_name) return;
    setSubmitError('');
    setLoading(true);
    try {
      await base44.entities.WaitlistSignup.create(buildSignupPayload(form, lang, 'early_access'));
      setCount(c => c + 1);
      setJoined(true);
    } catch (err) {
      setSubmitError(lang === 'en' ? 'Something went wrong. Please try again.' : 'Algo salió mal. Por favor intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] font-sans">
      <Navbar />

      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
        {/* Left — image */}
        <div className="relative hidden lg:block">
          <img
            src={IMG}
            alt="Luxury wardrobe — your closet intelligence journey"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#FAF8F5]/20" />
          <div className="absolute inset-0 bg-black/20" />
          {/* Floating quote */}
          <motion.div
            className="absolute bottom-16 left-10 right-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1.2 }}
          >
            <p className="font-serif text-2xl sm:text-3xl text-white leading-snug italic"
              style={{ textShadow: '0 2px 20px rgba(0,0,0,0.4)' }}>
              {lang === 'en'
                ? '"Your closet already has everything you need."'
                : '"Tu clóset ya tiene todo lo que necesitas."'}
            </p>
            <p className="text-[#C4A882] text-[9px] tracking-[0.4em] uppercase mt-4">Stephanie Saade</p>
          </motion.div>
        </div>

        {/* Right — form */}
        <div className="flex items-center justify-center px-8 sm:px-14 py-24 pt-36">
          <div className="w-full max-w-md">
            {!joined ? (
              <>
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882] mb-7">
                    {lang === 'en' ? 'Early Access' : 'Acceso Anticipado'}
                  </p>
                  <h1 className="font-serif text-4xl sm:text-5xl text-[#1C1A17] leading-[1.06] mb-4">
                    {lang === 'en' ? (
                      <>Secure your<br /><span className="italic text-[#8B6F5E]">spot.</span></>
                    ) : (
                      <>Reserva<br /><span className="italic text-[#8B6F5E]">tu lugar.</span></>
                    )}
                  </h1>
                  <p className="text-[#8B6F5E] text-sm leading-relaxed mb-10">
                    {lang === 'en'
                      ? 'Join the people who are done making wardrobe decisions alone. Be first when we launch.'
                      : 'Únete a las personas que ya no toman decisiones de clóset solas. Sé la primera cuando lancemos.'}
                  </p>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] tracking-[0.3em] uppercase text-[#8B6F5E]/60">
                        {lang === 'en' ? 'Full Name' : 'Nombre completo'} *
                      </label>
                      <input
                        type="text" required
                        value={form.full_name}
                        onChange={e => setForm({ ...form, full_name: e.target.value })}
                        className="w-full px-5 py-3.5 border border-[#E8E0D4] bg-white text-sm text-[#1C1A17] focus:outline-none focus:border-[#C4A882] transition-colors duration-300 min-h-[48px]"
                        style={{ borderRadius: '2px' }}
                        placeholder={lang === 'en' ? 'Your full name' : 'Tu nombre completo'}
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] tracking-[0.3em] uppercase text-[#8B6F5E]/60">
                        {lang === 'en' ? 'Email Address' : 'Correo electrónico'} *
                      </label>
                      <input
                        type="email" required
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        className="w-full px-5 py-3.5 border border-[#E8E0D4] bg-white text-sm text-[#1C1A17] focus:outline-none focus:border-[#C4A882] transition-colors duration-300 min-h-[48px]"
                        style={{ borderRadius: '2px' }}
                        placeholder={lang === 'en' ? 'you@example.com' : 'tu@ejemplo.com'}
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] tracking-[0.3em] uppercase text-[#8B6F5E]/60">
                        {lang === 'en' ? 'Biggest Wardrobe Challenge' : 'Mayor reto con tu clóset'}
                      </label>
                      <select
                        value={form.wardrobe_challenge}
                        onChange={e => setForm({ ...form, wardrobe_challenge: e.target.value })}
                        className="w-full px-5 py-3.5 border border-[#E8E0D4] bg-white text-sm text-[#8B6F5E] focus:outline-none focus:border-[#C4A882] transition-colors duration-300 min-h-[48px] appearance-none"
                        style={{ borderRadius: '2px' }}
                      >
                        <option value="">{lang === 'en' ? 'Select one (optional)' : 'Selecciona uno (opcional)'}</option>
                        {challenges.map(c => (
                          <option key={c.val} value={c.val}>{lang === 'en' ? c.en : c.es}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] tracking-[0.3em] uppercase text-[#8B6F5E]/60">
                        {lang === 'en' ? 'How Did You Find Us?' : '¿Cómo nos encontraste?'}
                      </label>
                      <input
                        type="text"
                        value={form.referral_source}
                        onChange={e => setForm({ ...form, referral_source: e.target.value })}
                        className="w-full px-5 py-3.5 border border-[#E8E0D4] bg-white text-sm text-[#1C1A17] focus:outline-none focus:border-[#C4A882] transition-colors duration-300 min-h-[48px]"
                        style={{ borderRadius: '2px' }}
                        placeholder={lang === 'en' ? 'Instagram, friend, podcast...' : 'Instagram, amigo, podcast...'}
                      />
                    </div>

                    <button
                      type="submit" disabled={loading}
                      className="w-full py-4 text-[10px] tracking-[0.28em] uppercase font-semibold text-white transition-all duration-300 disabled:opacity-40 mt-3 active:scale-[0.98] min-h-[52px]"
                      style={{ background: 'linear-gradient(135deg, #B8934A 0%, #7A5030 100%)', borderRadius: '2px' }}
                    >
                      {loading ? '· · ·' : (lang === 'en' ? 'Secure My Spot' : 'Reservar mi lugar')}
                    </button>
                    {submitError && (
                      <p className="text-red-500 text-xs px-1 text-center">{submitError}</p>
                    )}
                  </form>

                  <div className="mt-5 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C4A882] animate-pulse flex-shrink-0" />
                    <p className="text-[10px] text-[#8B6F5E]/60 tracking-wide">
                      {count === 0
                        ? (lang === 'en' ? 'Be the first inside' : 'Sé la primera')
                        : `${count.toLocaleString()} ${lang === 'en' ? (count === 1 ? 'person' : 'people') : 'personas'} ${lang === 'en' ? 'already inside' : 'ya adentro'}`}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center gap-1.5">
                    <Lock size={10} className="text-[#8B6F5E]/40" />
                    <p className="text-[9px] text-[#8B6F5E]/40">
                      {lang === 'en' ? 'Free for early members · No spam · Cancel anytime' : 'Gratis para primeros miembros · Sin spam'}
                    </p>
                  </div>
                </motion.div>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="text-center py-8"
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-8" style={{ background: 'linear-gradient(135deg, #B8934A, #7A5030)' }}>
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24">
                    <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h2 className="font-serif text-4xl text-[#1C1A17] mb-4">
                  {lang === 'en' ? "You're in." : 'Ya estás dentro.'}
                </h2>
                <p className="text-[#8B6F5E] text-base leading-relaxed max-w-xs mx-auto mb-3">
                  {lang === 'en'
                    ? 'Welcome to the future of your closet. We\'ll be in touch when we launch.'
                    : 'Bienvenida al futuro de tu clóset. Estaremos en contacto cuando lancemos.'}
                </p>
                <p className="text-[#C4A882] text-[10px] tracking-[0.3em] uppercase">
                  {count.toLocaleString()} {lang === 'en' ? 'people inside' : 'personas adentro'}
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}