import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { toast } from 'sonner';
import SectionLabel from './SectionLabel';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const challenges = [
  'Decision fatigue',
  'Packing for trips',
  "Don't know my style",
  "Clothes don't fit right",
  'Other'
];

export default function FinalCTA() {
  const [form, setForm] = useState({ first_name: '', email: '', wardrobe_challenge: '' });
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email) return;
    setLoading(true);
    await base44.entities.WaitlistSignup.create({
      ...form,
      signup_section: 'final_cta',
    });
    setJoined(true);
    setLoading(false);
    toast.success("You're in! We'll be in touch soon.");
  };

  return (
    <section className="py-20 sm:py-32 bg-[#FAF8F5]" id="waitlist">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <SectionLabel>Your Spot Is Waiting</SectionLabel>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground">
            The closet that thinks for you{' '}
            <span className="italic text-primary">is almost here.</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground max-w-lg mx-auto">
            Join thousands of people who are done with decision fatigue. Be first to access AgentTefi when we launch.
          </p>

          <motion.div
            className="mt-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {!joined ? (
              <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
                <div>
                  <label htmlFor="cta-name" className="block text-xs font-medium tracking-wide uppercase text-muted-foreground mb-1.5 text-left">
                    First Name
                  </label>
                  <input
                    id="cta-name"
                    type="text"
                    placeholder="Your first name"
                    value={form.first_name}
                    onChange={(e) => setForm({ ...form, first_name: e.target.value })}
                    className="w-full px-5 py-3.5 bg-white/80 border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="cta-email" className="block text-xs font-medium tracking-wide uppercase text-muted-foreground mb-1.5 text-left">
                    Email *
                  </label>
                  <input
                    id="cta-email"
                    type="email"
                    required
                    placeholder="you@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-5 py-3.5 bg-white/80 border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium tracking-wide uppercase text-muted-foreground mb-1.5 text-left">
                    What's your biggest wardrobe challenge?
                  </label>
                  <Select
                    value={form.wardrobe_challenge}
                    onValueChange={(val) => setForm({ ...form, wardrobe_challenge: val })}
                  >
                    <SelectTrigger className="w-full px-5 py-3.5 h-auto bg-white/80 border border-border rounded-xl text-sm text-foreground focus:ring-2 focus:ring-primary/30 focus:border-primary">
                      <SelectValue placeholder="Select one..." />
                    </SelectTrigger>
                    <SelectContent>
                      {challenges.map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full px-7 py-4 bg-foreground text-background text-sm font-medium tracking-wide uppercase rounded-xl hover:bg-primary transition-colors duration-300 disabled:opacity-60"
                >
                  {loading ? 'Securing your spot...' : 'Secure My Spot'}
                </button>
                <p className="text-xs text-muted-foreground">
                  Free for early members · No spam · Cancel anytime
                </p>
              </form>
            ) : (
              <motion.div
                className="max-w-md mx-auto px-8 py-8 bg-white/60 rounded-2xl border border-accent/30"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="text-4xl mb-4">🎉</div>
                <h3 className="font-serif text-xl font-medium text-foreground">You're in!</h3>
                <p className="text-sm text-muted-foreground mt-2">
                  We'll be in touch soon. Welcome to the future of your closet.
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}