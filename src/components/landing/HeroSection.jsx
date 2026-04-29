import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { useLang } from '@/lib/LanguageContext';

export default function HeroSection() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);
  const { lang } = useLang();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await base44.entities.WaitlistSignup.create({ email, signup_section: 'hero' });
    setJoined(true);
    setLoading(false);
    setEmail('');
  };

  return (
    <section className="relative min-h-screen bg-[#F5F2EC] flex flex-col items-center justify-center px-8 sm:px-16 text-center overflow-hidden">
      {/* Ambient grain texture */}
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")', backgroundRepeat: 'repeat', backgroundSize: '128px' }}
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        {/* Main headline */}
        <motion.h1
          className="font-serif text-[3rem] sm:text-[4.5rem] lg:text-[5.5rem] leading-[1.05] text-[#1C1A17] tracking-tight"
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {lang === 'en' ? (
            <>
              You already<br />
              have everything.<br />
              <em className="italic" style={{ color: '#8C7B6B', fontStyle: 'italic' }}>
                So why does it<br />still feel hard?
              </em>
            </>
          ) : (
            <>
              Ya tienes todo.<br />
              <em className="italic" style={{ color: '#8C7B6B', fontStyle: 'italic' }}>
                ¿Por qué sigue<br />siendo difícil?
              </em>
            </>
          )}
        </motion.h1>

        {/* Pause line */}
        <motion.p
          className="mt-12 sm:mt-16 text-sm sm:text-base text-[#8C7B6B] font-light tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.9 }}
        >
          {lang === 'en'
            ? 'Because deciding shouldn\'t feel like work.'
            : 'Porque decidir no debería sentirse como trabajo.'}
        </motion.p>

        {/* CTA */}
        <motion.div
          className="mt-14 sm:mt-18"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {!joined ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <input
                type="email"
                required
                placeholder={lang === 'en' ? 'Your email' : 'Tu correo'}
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full sm:w-64 px-5 py-3.5 bg-transparent border border-[#1C1A17]/25 text-sm text-[#1C1A17] placeholder:text-[#8C7B6B]/60 focus:outline-none focus:border-[#1C1A17]/60 transition-colors duration-300 text-center sm:text-left"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto px-8 py-3.5 bg-[#1C1A17] text-[#F5F2EC] text-[10px] tracking-[0.25em] uppercase hover:bg-[#2C2A27] transition-all duration-400 disabled:opacity-40"
              >
                {loading ? '·  ·  ·' : (lang === 'en' ? 'Join Early' : 'Acceso anticipado')}
              </button>
            </form>
          ) : (
            <motion.p
              className="text-sm text-[#8C7B6B] tracking-wide"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}
            >
              {lang === 'en' ? "You're in. We'll be in touch." : 'Ya estás dentro. Te contactaremos.'}
            </motion.p>
          )}
        </motion.div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 2.2 }}
      >
        <div className="w-[1px] h-10 bg-[#1C1A17]/20" />
      </motion.div>
    </section>
  );
}