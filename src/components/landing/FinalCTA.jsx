import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { useLang } from '@/lib/LanguageContext';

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
    <section className="py-48 sm:py-72 bg-[#1C1A17]" id="waitlist">
      <div className="max-w-2xl mx-auto px-8 sm:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#F5F2EC] leading-tight mb-4">
            {lang === 'en' ? 'Be early to' : 'Sé de los primeros'}
          </p>
          <p className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-tight" style={{ color: '#A8874A' }}>
            {lang === 'en' ? 'what comes next.' : 'en lo que viene.'}
          </p>

          <div className="mt-20">
            {!joined ? (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center">
                <input
                  type="email"
                  required
                  placeholder={lang === 'en' ? 'Your email' : 'Tu correo'}
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full sm:w-64 px-5 py-3.5 bg-transparent border border-[#F5F2EC]/20 text-sm text-[#F5F2EC] placeholder:text-[#F5F2EC]/30 focus:outline-none focus:border-[#F5F2EC]/50 transition-colors duration-300 text-center"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-8 py-3.5 border border-[#F5F2EC]/30 text-[#F5F2EC] text-[10px] tracking-[0.25em] uppercase hover:bg-[#F5F2EC] hover:text-[#1C1A17] transition-all duration-500 disabled:opacity-40"
                >
                  {loading ? '·  ·  ·' : (lang === 'en' ? 'Join Early' : 'Únete antes')}
                </button>
              </form>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
                <p className="font-serif text-2xl text-[#F5F2EC]">
                  {lang === 'en' ? "You're in." : 'Ya estás dentro.'}
                </p>
                <p className="text-sm text-[#F5F2EC]/40 mt-4 font-light">
                  {lang === 'en' ? "We'll be in touch soon." : 'Te contactaremos pronto.'}
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}