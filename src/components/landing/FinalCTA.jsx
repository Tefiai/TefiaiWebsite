import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { CheckCircle2 } from 'lucide-react';

const FINAL_IMG = 'https://media.base44.com/images/public/69f18d47a5c6e730b3218942/9cf246b79_b3_10_first_impression_power.jpg';

const challenges = ['Decision fatigue', 'Packing stress', "Don't know my style", "Clothes don't fit right", 'Other'];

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

export default function FinalCTA() {
  const [form, setForm] = useState({ first_name: '', email: '', wardrobe_challenge: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    base44.entities.WaitlistSignup.list().then(list => setCount(list.length)).catch(() => {});
  }, []);

  const validate = () => {
    const e = {};
    if (!form.first_name.trim()) e.first_name = 'Please enter your name';
    if (!isValidEmail(form.email)) e.email = 'Please enter a valid email';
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
    await base44.entities.WaitlistSignup.create({ ...form, signup_section: 'final_cta' });
    setCount(c => c + 1);
    setJoined(true);
    setLoading(false);
  };

  return (
    <section id="waitlist" className="relative min-h-[90vh] flex items-center overflow-hidden bg-[#1C1A17]">
      <motion.img
        src={FINAL_IMG}
        alt="Luxury walk-in closet — the result of closet clarity"
        className="absolute inset-0 w-full h-full object-cover object-center"
        initial={{ scale: 1.05 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.6, ease: 'easeOut' }}
      />
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(to right, rgba(10,8,5,0.95) 0%, rgba(10,8,5,0.65) 50%, rgba(10,8,5,0.2) 100%)'
      }} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-14 py-24 w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/60 mb-7">Your Spot Is Waiting</p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.06] max-w-xl mb-4">
            The closet that thinks<br />
            <span className="italic text-white/38">for you is almost here.</span>
          </h2>
          <p className="text-white/38 text-sm sm:text-base leading-relaxed max-w-md mb-10">
            Join the people who are done with decision fatigue. Be first when we launch.
          </p>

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
                      placeholder="First name"
                      value={form.first_name}
                      onChange={e => handleChange('first_name', e.target.value)}
                      className={`w-full px-5 py-3.5 rounded-xl bg-white/8 backdrop-blur-sm border text-sm text-white placeholder:text-white/28 focus:outline-none transition-all duration-300 min-h-[48px] ${
                        errors.first_name ? 'border-red-400/60' : 'border-white/14 focus:border-[#C4A882]/55'
                      }`}
                    />
                    {errors.first_name && (
                      <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                        className="text-red-400/80 text-[10px] px-1">{errors.first_name}</motion.p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1">
                    <input
                      type="email"
                      placeholder="Email address"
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
                    className="w-full px-5 py-3.5 rounded-xl bg-white/8 backdrop-blur-sm border border-white/14 text-sm text-white/70 focus:outline-none focus:border-[#C4A882]/55 transition-all duration-300 min-h-[48px]"
                  >
                    <option value="" className="bg-[#2C2420]">Biggest challenge? (optional)</option>
                    {challenges.map(c => <option key={c} value={c} className="bg-[#2C2420]">{c}</option>)}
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
                    ) : 'Secure My Spot'}
                  </motion.button>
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
                    <p className="font-serif text-3xl text-white">You're in.</p>
                  </div>
                  <p className="text-white/35 text-sm font-light leading-relaxed">
                    Welcome to the future of your closet. We'll be in touch.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-4 flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C4A882] animate-pulse flex-shrink-0" />
              <p className="text-[10px] text-white/28 tracking-wide">
                {count === 0 ? 'Be the first inside' : <><AnimatedCounter value={count} /> {count === 1 ? 'person' : 'people'} already inside</>}
              </p>
            </div>
            <div className="mt-3 flex flex-wrap gap-4 text-[10px] text-white/20">
              <span>✓ Free for early members</span>
              <span>✓ No spam</span>
              <span>✓ Cancel anytime</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}