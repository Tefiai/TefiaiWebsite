import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { useLang } from '@/lib/LanguageContext';

const FINAL_IMG = 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1800&q=85&fit=crop';

export default function FinalCTA() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);
  const { lang } = useLang();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await base44.entities.WaitlistSignup.create({ email, signup_section: 'final_cta' });
    setJoined(true);
    setLoading(false);
  };

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden" id="waitlist">
      <img
        src={FINAL_IMG}
        alt="Confident person leaving home"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />

      <div className="relative z-10 max-w-5xl mx-auto px-8 sm:px-14 py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white leading-tight max-w-lg">
            {lang === 'en' ? (
              <>You don't need more clothes.<br /><span className="text-white/55">You need clarity.</span></>
            ) : (
              <>No necesitas más ropa.<br /><span className="text-white/55">Necesitas claridad.</span></>
            )}
          </p>

          <div className="mt-12">
            {!joined ? (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md">
                <input
                  type="email"
                  required
                  placeholder={lang === 'en' ? 'Your email' : 'Tu correo'}
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="flex-1 px-5 py-3.5 bg-white/10 backdrop-blur-sm border border-white/25 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/60 transition-colors"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="px-7 py-3.5 bg-white text-[#1C1A17] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-white/90 transition-all duration-300 disabled:opacity-50 whitespace-nowrap"
                >
                  {loading ? '·  ·  ·' : (lang === 'en' ? 'Join Early' : 'Únete antes')}
                </button>
              </form>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p className="font-serif text-2xl text-white">{lang === 'en' ? "You're in." : 'Ya estás dentro.'}</p>
                <p className="text-white/50 text-sm mt-3 font-light">
                  {lang === 'en' ? "We'll be in touch soon." : 'Te contactaremos pronto.'}
                </p>
              </motion.div>
            )}
          </div>

          <p className="mt-6 text-[10px] tracking-wide text-white/30">
            {lang === 'en' ? 'No spam. Just your place in line.' : 'Sin spam. Solo tu lugar en la fila.'}
          </p>
        </motion.div>
      </div>
    </section>
  );
}