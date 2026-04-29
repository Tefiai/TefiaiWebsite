import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { toast } from 'sonner';
import { useLang } from '@/lib/LanguageContext';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const challenges_en = ['Decision fatigue', 'Packing for trips', "Don't know my style", "Clothes don't fit right", 'Other'];
const challenges_es = ['Fatiga de decisiones', 'Empacar para viajes', 'No conozco mi estilo', 'La ropa no me queda bien', 'Otro'];

export default function FinalCTA() {
  const [form, setForm] = useState({ first_name: '', email: '', wardrobe_challenge: '' });
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);
  const { lang } = useLang();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email) return;
    setLoading(true);
    await base44.entities.WaitlistSignup.create({ ...form, signup_section: 'final_cta' });
    setJoined(true);
    setLoading(false);
  };

  const challenges = lang === 'en' ? challenges_en : challenges_es;

  return (
    <section className="py-40 sm:py-56 bg-[#F5F2EC]" id="waitlist">
      <div className="max-w-2xl mx-auto px-8 sm:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#8C7B6B] mb-8">
            {lang === 'en' ? 'Early access' : 'Acceso anticipado'}
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1C1A17] leading-tight mb-12">
            {lang === 'en'
              ? <>Be part of<br /><em className="text-[#A8874A]">what's coming.</em></>
              : <>Sé parte de<br /><em className="text-[#A8874A]">lo que viene.</em></>
            }
          </h2>

          {!joined ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <input
                  type="text"
                  placeholder={lang === 'en' ? 'First name' : 'Nombre'}
                  value={form.first_name}
                  onChange={e => setForm({ ...form, first_name: e.target.value })}
                  className="w-full px-0 py-4 bg-transparent border-b border-[#1C1A17]/20 text-sm text-[#1C1A17] placeholder:text-[#8C7B6B] focus:outline-none focus:border-[#1C1A17] transition-colors duration-300"
                />
              </div>
              <div>
                <input
                  type="email"
                  required
                  placeholder={lang === 'en' ? 'Email' : 'Correo'}
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  className="w-full px-0 py-4 bg-transparent border-b border-[#1C1A17]/20 text-sm text-[#1C1A17] placeholder:text-[#8C7B6B] focus:outline-none focus:border-[#1C1A17] transition-colors duration-300"
                />
              </div>
              <div>
                <Select
                  value={form.wardrobe_challenge}
                  onValueChange={val => setForm({ ...form, wardrobe_challenge: val })}
                >
                  <SelectTrigger className="w-full px-0 py-4 h-auto bg-transparent border-0 border-b border-[#1C1A17]/20 rounded-none text-sm text-[#1C1A17] focus:ring-0 focus:border-[#1C1A17]">
                    <SelectValue placeholder={lang === 'en' ? 'What brings you here?' : '¿Qué te trae aquí?'} />
                  </SelectTrigger>
                  <SelectContent>
                    {challenges.map(c => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="pt-6">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 border border-[#1C1A17] text-xs tracking-[0.25em] uppercase text-[#1C1A17] hover:bg-[#1C1A17] hover:text-[#F5F2EC] transition-all duration-500 disabled:opacity-50"
                >
                  {loading ? '...' : (lang === 'en' ? 'Join early' : 'Únete antes')}
                </button>
              </div>
              <p className="text-[10px] tracking-wide text-center text-[#8C7B6B]">
                {lang === 'en' ? 'No spam. Just your place in line.' : 'Sin spam. Solo tu lugar en la fila.'}
              </p>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <p className="font-serif text-2xl text-[#1C1A17]">
                {lang === 'en' ? "You're in." : 'Ya estás dentro.'}
              </p>
              <p className="text-sm text-[#8C7B6B] mt-3">
                {lang === 'en' ? "We'll be in touch soon." : 'Te contactaremos pronto.'}
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}