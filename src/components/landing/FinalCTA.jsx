import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';

// VERIFIED: luxury dark closet with real hanging clothes
// source: unsplash.com/photos/a-closet-with-clothes-hanging-on-a-rail-tvZwlotgcJI
const FINAL_IMG = 'https://images.unsplash.com/photo-1714386450251-54d9276d10dd?w=2400&q=90&auto=format&fit=crop';

const challenges = [
  'Decision fatigue',
  'Packing stress',
  "Don't know my style",
  "Clothes don't fit right",
  'Other',
];

export default function FinalCTA() {
  const [form, setForm] = useState({ first_name: '', email: '', wardrobe_challenge: '' });
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    base44.entities.WaitlistSignup.list().then(list => setCount(list.length)).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.first_name) return;
    setLoading(true);
    await base44.entities.WaitlistSignup.create({ ...form, signup_section: 'final_cta' });
    setCount(c => c + 1);
    setJoined(true);
    setLoading(false);
  };

  return (
    <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-[#1C1A17]" id="waitlist">
      <motion.img
        src={FINAL_IMG}
        alt="Luxury walk-in closet with warm ambient lighting — the result of AgentTefi clarity"
        className="absolute inset-0 w-full h-full object-cover object-center"
        initial={{ scale: 1.05 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.6, ease: 'easeOut' }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/94 via-black/68 to-black/28" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-14 py-20 w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-[9px] tracking-[0.55em] uppercase text-[#C4A882]/65 mb-7">Your Spot Is Waiting</p>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white leading-tight max-w-xl mb-4">
            The closet that thinks<br />
            <span className="italic text-white/42">for you is almost here.</span>
          </h2>
          <p className="text-white/40 text-sm sm:text-base leading-relaxed max-w-md mb-10">
            Join thousands of people who are done with decision fatigue. Be first when we launch.
          </p>

          <div className="w-full max-w-[300px] sm:max-w-sm">
            {!joined ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
                <div>
                  <label htmlFor="cta-name" className="block text-white/42 text-[10px] tracking-wide mb-1.5">First Name</label>
                  <input
                    id="cta-name"
                    type="text" required
                    placeholder="Your first name"
                    value={form.first_name}
                    onChange={e => setForm({ ...form, first_name: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/18 text-sm text-white placeholder:text-white/28 focus:outline-none focus:border-[#C4A882]/65 transition-all duration-300 min-h-[44px]"
                  />
                </div>
                <div>
                  <label htmlFor="cta-email" className="block text-white/42 text-[10px] tracking-wide mb-1.5">Email Address</label>
                  <input
                    id="cta-email"
                    type="email" required
                    placeholder="Your email address"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/18 text-sm text-white placeholder:text-white/28 focus:outline-none focus:border-[#C4A882]/65 transition-all duration-300 min-h-[44px]"
                  />
                </div>
                <div>
                  <label htmlFor="cta-challenge" className="block text-white/42 text-[10px] tracking-wide mb-1.5">
                    Biggest wardrobe challenge? <span className="text-white/22">(optional)</span>
                  </label>
                  <select
                    id="cta-challenge"
                    value={form.wardrobe_challenge}
                    onChange={e => setForm({ ...form, wardrobe_challenge: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/18 text-sm text-white focus:outline-none focus:border-[#C4A882]/65 transition-all duration-300 min-h-[44px]"
                  >
                    <option value="" className="bg-[#2C2420]">Select one...</option>
                    {challenges.map(c => (
                      <option key={c} value={c} className="bg-[#2C2420]">{c}</option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit" disabled={loading}
                  className="w-full py-3.5 rounded-lg bg-[#C4A882] text-white text-[10px] tracking-[0.3em] uppercase font-medium hover:bg-[#8B6F5E] active:scale-[0.98] transition-all duration-300 disabled:opacity-40 mt-1 min-h-[44px]"
                  style={{ boxShadow: '0 0 32px rgba(196,168,130,0.18)' }}
                >
                  {loading ? '·  ·  ·' : 'Secure My Spot'}
                </button>
              </form>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-5">
                <p className="font-serif text-3xl text-white mb-2">You're in.</p>
                <p className="text-white/38 text-sm font-light leading-relaxed">
                  Welcome to the future of your closet. We'll be in touch soon.
                </p>
              </motion.div>
            )}

            <div className="mt-4 flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C4A882] animate-pulse flex-shrink-0" />
              <p className="text-[10px] text-white/28 tracking-wide">
                {count.toLocaleString()} {count === 1 ? 'person' : 'people'} already inside
              </p>
            </div>
            <div className="mt-3 flex flex-wrap gap-4 text-[10px] text-white/22">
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