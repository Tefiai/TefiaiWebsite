import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { useLang } from '@/lib/LanguageContext';

const FINAL_IMG = 'https://images.unsplash.com/photo-1550614000-4895a10e1bfd?w=1800&q=90&fit=crop&crop=center';

export default function FinalCTA() {
  const [form, setForm] = useState({ full_name: '', email: '' });
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);
  const [count, setCount] = useState(0);
  const { lang } = useLang();

  useEffect(() => {
    base44.entities.WaitlistSignup.list().then(list => setCount(list.length)).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.full_name) return;
    setLoading(true);
    await base44.entities.WaitlistSignup.create({ ...form, signup_section: 'final_cta' });
    setCount(c => c + 1);
    setJoined(true);
    setLoading(false);
  };

  const fmtCount = (n) => n.toLocaleString();

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden" id="waitlist">
      <img src={FINAL_IMG} alt="Confident person leaving home" className="absolute inset-0 w-full h-full object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/20" />

      <div className="relative z-10 max-w-5xl mx-auto px-8 sm:px-14 py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white leading-tight max-w-lg">
            {lang === 'en' ? (
              <>You don't need more clothes.<br /><span className="text-white/50">You need clarity.</span></>
            ) : (
              <>No necesitas más ropa.<br /><span className="text-white/50">Necesitas claridad.</span></>
            )}
          </p>

          <div className="mt-12 max-w-sm">
            {!joined ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input
                  type="text" required
                  placeholder={lang === 'en' ? 'Full name' : 'Nombre completo'}
                  value={form.full_name}
                  onChange={e => setForm({ ...form, full_name: e.target.value })}
                  className="w-full px-5 py-3.5 bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/55 transition-colors"
                />
                <input
                  type="email" required
                  placeholder={lang === 'en' ? 'Email address' : 'Correo electrónico'}
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  className="w-full px-5 py-3.5 bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/55 transition-colors"
                />
                <button
                  type="submit" disabled={loading}
                  className="w-full py-3.5 bg-white text-[#1C1A17] text-[11px] tracking-[0.22em] uppercase font-medium hover:bg-white/90 transition-all duration-300 disabled:opacity-50"
                >
                  {loading ? '·  ·  ·' : (lang === 'en' ? 'Join Early' : 'Únete antes')}
                </button>
              </form>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p className="font-serif text-2xl text-white">{lang === 'en' ? "You're in." : 'Ya estás dentro.'}</p>
                <p className="text-white/45 text-sm mt-2 font-light">{lang === 'en' ? "We'll be in touch soon." : 'Te contactaremos pronto.'}</p>
              </motion.div>
            )}

            <div className="mt-5 flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-[#A8874A] animate-pulse" />
              <p className="text-[11px] text-white/40">
                {lang === 'en'
                  ? `${fmtCount(count)} ${count === 1 ? 'person' : 'people'} already inside`
                  : `${fmtCount(count)} ${count === 1 ? 'persona' : 'personas'} ya están dentro`}
              </p>
            </div>
            <p className="mt-2 text-[10px] text-white/25">
              {lang === 'en' ? 'No spam. Just early access.' : 'Sin spam. Solo acceso anticipado.'}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}