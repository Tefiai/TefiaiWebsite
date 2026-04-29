import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { toast } from 'sonner';
import { useLang } from '@/lib/LanguageContext';

const HERO_IMAGE = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/372a64d83_generated_image.png';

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
    <section className="relative min-h-screen bg-[#F5F2EC]" id="main-content">
      {/* Full layout: image left, text right */}
      <div className="flex flex-col md:flex-row min-h-screen">
        {/* LEFT — Image */}
        <motion.div
          className="relative w-full md:w-[46%] flex-shrink-0"
          style={{ minHeight: '60vw', maxHeight: '100vh' }}
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src={HERO_IMAGE}
            alt="Woman in motion, warm morning light"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </motion.div>

        {/* RIGHT — Text */}
        <div className="flex-1 flex flex-col justify-center px-8 sm:px-14 md:px-16 lg:px-20 pt-28 md:pt-0 pb-16 md:pb-0">
          {/* Headline */}
          <motion.h1
            className="font-serif text-[2.6rem] sm:text-[3.5rem] lg:text-[4.5rem] leading-[1.08] text-[#1C1A17] tracking-tight"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {lang === 'en' ? (
              <>
                Your life<br />
                changes<br />
                every day.<br />
                Your system<br />
                should <em className="italic" style={{ color: '#A8874A' }}>too</em>.
              </>
            ) : (
              <>
                Tu vida<br />
                cambia<br />
                cada día.<br />
                Tu sistema<br />
                también <em className="italic" style={{ color: '#A8874A' }}>debería</em>.
              </>
            )}
          </motion.h1>

          {/* Sub */}
          <motion.p
            className="mt-10 sm:mt-12 text-[1.05rem] sm:text-[1.15rem] leading-[1.75] text-[#4A4035] font-light"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {lang === 'en' ? (
              <>Not a plan.<br />Not a tracker.<br />An intelligence that adapts.</>
            ) : (
              <>No es un plan.<br />No es un tracker.<br />Es una inteligencia que se adapta.</>
            )}
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-start gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            {!joined ? (
              <>
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                  <label htmlFor="hero-email" className="sr-only">Email</label>
                  <input
                    id="hero-email"
                    type="email"
                    required
                    placeholder={lang === 'en' ? 'Your email' : 'Tu correo'}
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full sm:w-56 px-5 py-3 bg-transparent border border-[#1C1A17]/30 text-sm text-[#1C1A17] placeholder:text-[#8C7B6B] focus:outline-none focus:border-[#1C1A17] transition-colors duration-300"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-7 py-3 border border-[#1C1A17] text-xs tracking-[0.2em] uppercase text-[#1C1A17] hover:bg-[#1C1A17] hover:text-[#F5F2EC] transition-all duration-400 disabled:opacity-50"
                  >
                    {loading ? '...' : (lang === 'en' ? 'Get early access' : 'Acceso anticipado')}
                  </button>
                </form>
              </>
            ) : (
              <p className="text-sm text-[#8C7B6B] tracking-wide">
                {lang === 'en' ? "You're in. We'll be in touch." : 'Estás dentro. Te contactaremos.'}
              </p>
            )}
          </motion.div>

          {/* Bottom label */}
          <motion.p
            className="mt-16 sm:mt-20 text-[10px] tracking-[0.3em] uppercase text-[#8C7B6B]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1.4 }}
          >
            {lang === 'en' ? 'Adaptive intelligence for life' : 'Inteligencia adaptativa para la vida'}
          </motion.p>
        </div>
      </div>
    </section>
  );
}