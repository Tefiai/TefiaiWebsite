import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Upload, Check, Sparkles, Lock } from 'lucide-react';
import { IMG } from '@/lib/v2assets';
import { COLOR_ANALYSIS as CA, STYLE_DNA } from '@/lib/mockData';
import { base44 } from '@/api/base44Client';
import { buildSignupPayload } from '@/lib/signupUtils';
import { useLang } from '@/lib/LanguageContext';

const isValidEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

const STEPS = ['Welcome', 'Photo', 'Goals', 'Body & Fit', 'Colors', 'Style', 'Results'];

const GOALS = ['Look more polished', 'Dress better for work', 'Improve dating style', 'Build confidence', 'Buy smarter', 'Pack better', 'Find my style identity'];
const STYLES = ['Minimal', 'Feminine', 'Classic', 'Trendy', 'Edgy', 'Elegant', 'Casual', 'Corporate', 'Resort'];
const LOVE_COLORS = ['Cream', 'Camel', 'Espresso', 'Black', 'Olive', 'Burgundy', 'Blush', 'Navy'];
const BODY = [['Height', "5'6\""], ['Body shape', 'Hourglass'], ['Fit preference', 'Tailored'], ['Highlight', 'Waist'], ['Balance', 'Shoulders']];

function Chips({ options, selected, toggle, cols = 'sm:grid-cols-3' }) {
  return (
    <div className={`grid grid-cols-2 ${cols} gap-3`}>
      {options.map((o) => {
        const on = selected.includes(o);
        return (
          <button key={o} onClick={() => toggle(o)} className={`rounded-2xl px-4 py-3.5 text-[13.5px] text-left transition-all duration-200 border ${on ? 'bg-[#211C18] text-white border-[#211C18]' : 'bg-white text-[#211C18] border-[#2A2420]/12 hover:border-[#A8874A]'}`}>
            <span className="flex items-center justify-between gap-2">{o}{on && <Check size={14} className="text-[#B89A6B]" />}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [goals, setGoals] = useState(['Look more polished']);
  const [styles, setStyles] = useState(['Minimal', 'Classic']);
  const [colors, setColors] = useState(['Cream', 'Camel', 'Black']);
  const { lang } = useLang();
  const [form, setForm] = useState({ full_name: '', email: '' });
  const [err, setErr] = useState({});
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);

  const toggle = (setter, list) => (v) => setter(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const pct = Math.round((step / (STEPS.length - 1)) * 100);

  const joinWaitlist = async () => {
    const e = {};
    if (!form.full_name.trim()) e.full_name = 'Enter your name';
    if (!isValidEmail(form.email)) e.email = 'Enter a valid email';
    setErr(e);
    if (Object.keys(e).length) return;
    setLoading(true);
    try {
      await base44.entities.WaitlistSignup.create(buildSignupPayload(form, lang, 'onboarding'));
      setJoined(true);
    } catch {
      setErr({ submit: 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4EFE8] font-sans text-[#211C18] antialiased flex flex-col">
      {/* top bar */}
      <header className="px-6 sm:px-10 h-[72px] flex items-center justify-between border-b border-[#2A2420]/8">
        <button onClick={() => navigate('/')} className="flex flex-col items-start leading-none">
          <span className="font-serif text-[1.1rem] tracking-[0.2em] uppercase">Agent Tefi</span>
          <span className="text-[8px] tracking-[0.38em] text-[#A8874A] uppercase mt-1">Personal Image Intelligence</span>
        </button>
        <button onClick={() => navigate('/')} className="text-[11px] tracking-[0.12em] uppercase text-[#8C7B6B] hover:text-[#211C18]">Save & Exit</button>
      </header>

      {/* progress */}
      <div className="px-6 sm:px-10 pt-8 max-w-2xl w-full mx-auto">
        <div className="flex justify-between text-[10px] tracking-[0.1em] uppercase text-[#8C7B6B] mb-2">
          <span>Step {step + 1} of {STEPS.length}</span>
          <span>{STEPS[step]}</span>
        </div>
        <div className="h-1.5 rounded-full bg-[#EDE6DB] overflow-hidden">
          <motion.div className="h-full rounded-full bg-[#A8874A]" animate={{ width: `${pct}%` }} transition={{ duration: 0.4 }} />
        </div>
      </div>

      {/* card */}
      <div className="flex-1 px-6 sm:px-10 py-10 flex items-start justify-center">
        <div className="w-full max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4 }}
              className="rounded-3xl bg-white border border-[#2A2420]/6 p-8 sm:p-10">

              {step === 0 && (
                <div className="text-center">
                  <span className="flex items-center justify-center w-14 h-14 rounded-full bg-[#211C18] text-[#E7D3CB] mx-auto mb-6"><Sparkles size={22} /></span>
                  <h2 className="font-serif text-[2.2rem] leading-tight">Let's build your image profile.</h2>
                  <p className="text-[#5A5249] text-[15px] leading-[1.7] mt-4 max-w-md mx-auto">In a few minutes, AgentTefi will decode your colors, style identity, and first outfit — personalized entirely to you.</p>
                </div>
              )}

              {step === 1 && (
                <div className="text-center">
                  <h2 className="font-serif text-[2rem]">Upload Your Photo</h2>
                  <p className="text-[#5A5249] text-[14.5px] mt-3">For face, skin tone, and try-on analysis.</p>
                  <label className="mt-7 block rounded-3xl border-2 border-dashed border-[#2A2420]/15 py-14 cursor-pointer hover:border-[#A8874A] hover:bg-[#F4EFE8] transition-colors">
                    <Upload size={28} className="mx-auto text-[#A8874A]" />
                    <p className="text-[14px] text-[#211C18] mt-3">Drag a photo here, or tap to upload</p>
                    <p className="text-[11px] text-[#8C7B6B] mt-1">JPG or PNG · your photo stays private</p>
                  </label>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h2 className="font-serif text-[2rem]">Your Goals</h2>
                  <p className="text-[#5A5249] text-[14.5px] mt-2 mb-6">What do you want AgentTefi to help you achieve?</p>
                  <Chips options={GOALS} selected={goals} toggle={toggle(setGoals, goals)} cols="sm:grid-cols-2" />
                </div>
              )}

              {step === 3 && (
                <div>
                  <h2 className="font-serif text-[2rem]">Body & Fit</h2>
                  <p className="text-[#5A5249] text-[14.5px] mt-2 mb-6">So every recommendation flatters your shape.</p>
                  <div className="space-y-4">
                    {BODY.map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between gap-4 pb-4 border-b border-[#2A2420]/8 last:border-0">
                        <span className="text-[13.5px] text-[#8C7B6B]">{k}</span>
                        <span className="text-[14px] font-medium">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div>
                  <h2 className="font-serif text-[2rem]">Color Preferences</h2>
                  <p className="text-[#5A5249] text-[14.5px] mt-2 mb-6">Colors you love (we'll confirm what flatters you).</p>
                  <Chips options={LOVE_COLORS} selected={colors} toggle={toggle(setColors, colors)} cols="sm:grid-cols-4" />
                </div>
              )}

              {step === 5 && (
                <div>
                  <h2 className="font-serif text-[2rem]">Style Preferences</h2>
                  <p className="text-[#5A5249] text-[14.5px] mt-2 mb-6">Pick the aesthetics that feel like you.</p>
                  <Chips options={STYLES} selected={styles} toggle={toggle(setStyles, styles)} />
                </div>
              )}

              {step === 6 && (
                <div>
                  <div className="text-center mb-7">
                    <span className="text-[11px] tracking-[0.22em] uppercase text-[#A8874A]">Your Results</span>
                    <h2 className="font-serif text-[2.1rem] mt-2">Your image profile is ready.</h2>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-[#F4EFE8] p-5">
                      <p className="text-[11px] tracking-[0.14em] uppercase text-[#8C7B6B]">Style Avatar</p>
                      <p className="font-serif text-[1.4rem] mt-1">{STYLE_DNA.primary}</p>
                    </div>
                    <div className="rounded-2xl bg-[#F4EFE8] p-5">
                      <p className="text-[11px] tracking-[0.14em] uppercase text-[#8C7B6B]">Color Season</p>
                      <p className="font-serif text-[1.4rem] mt-1">{CA.season}</p>
                    </div>
                    <div className="rounded-2xl bg-[#F4EFE8] p-5">
                      <p className="text-[11px] tracking-[0.14em] uppercase text-[#8C7B6B]">Best Colors</p>
                      <div className="flex gap-2 mt-2.5">{CA.bestNeutrals.slice(0, 5).map((c) => <span key={c} className="w-6 h-6 rounded-full border border-black/5" style={{ background: c }} />)}</div>
                    </div>
                    <div className="rounded-2xl bg-[#211C18] text-white p-5 flex items-center justify-between">
                      <p className="text-[11px] tracking-[0.14em] uppercase text-white/50">Image Score</p>
                      <p className="font-serif text-[2rem] text-[#E7D3CB]">{STYLE_DNA.confidence}%</p>
                    </div>
                  </div>
                  <div className="mt-4 rounded-2xl overflow-hidden flex items-center gap-4 bg-[#F4EFE8] p-4">
                    <img src={IMG.firstImpression} alt="" className="w-20 h-24 rounded-xl object-cover" />
                    <div>
                      <p className="text-[11px] tracking-[0.14em] uppercase text-[#8C7B6B]">First Outfit Recommendation</p>
                      <p className="font-serif text-[1.2rem] mt-1">Cream blazer · silk camisole · wide-leg trousers</p>
                    </div>
                  </div>

                  {/* Waitlist capture — this is a teaser; reserve your full profile */}
                  <div className="mt-6 rounded-2xl border border-[#A8874A]/30 bg-[#FBF8F3] p-6">
                    {!joined ? (
                      <>
                        <p className="font-serif text-[1.4rem] text-[#211C18]">Reserve your full profile</p>
                        <p className="text-[13.5px] text-[#5A5249] mt-1">AgentTefi is launching soon. Join the waitlist for early access to your complete image intelligence.</p>
                        <div className="grid sm:grid-cols-2 gap-3 mt-4">
                          <div>
                            <input value={form.full_name} onChange={(e) => setForm((f) => ({ ...f, full_name: e.target.value }))} placeholder="Full name"
                              className={`w-full rounded-xl bg-white border px-4 py-3 text-[14px] focus:outline-none ${err.full_name ? 'border-red-400' : 'border-[#2A2420]/15 focus:border-[#A8874A]'}`} />
                            {err.full_name && <p className="text-red-500 text-[11px] mt-1">{err.full_name}</p>}
                          </div>
                          <div>
                            <input value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} placeholder="Email address"
                              className={`w-full rounded-xl bg-white border px-4 py-3 text-[14px] focus:outline-none ${err.email ? 'border-red-400' : 'border-[#2A2420]/15 focus:border-[#A8874A]'}`} />
                            {err.email && <p className="text-red-500 text-[11px] mt-1">{err.email}</p>}
                          </div>
                        </div>
                        <button onClick={joinWaitlist} disabled={loading}
                          className="mt-3 w-full rounded-full bg-[#211C18] text-white text-[12px] tracking-[0.12em] uppercase font-medium py-3.5 hover:bg-[#3a322a] transition-colors disabled:opacity-50">
                          {loading ? 'Joining…' : 'Join the Waitlist'}
                        </button>
                        {err.submit && <p className="text-red-500 text-[12px] mt-2 text-center">{err.submit}</p>}
                        <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#8C7B6B] mt-3"><Lock size={11} /> Your data is private and secure.</p>
                      </>
                    ) : (
                      <div className="flex items-center gap-3">
                        <span className="flex items-center justify-center w-10 h-10 rounded-full bg-[#A8874A]/15 text-[#A8874A]"><Check size={20} /></span>
                        <div>
                          <p className="font-serif text-[1.3rem] text-[#211C18]">You're on the list.</p>
                          <p className="text-[13px] text-[#5A5249]">We'll email you the moment early access opens.</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* nav */}
              <div className="mt-9 flex items-center justify-between">
                <button onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}
                  className={`inline-flex items-center gap-2 text-[12px] tracking-[0.1em] uppercase ${step === 0 ? 'opacity-0 pointer-events-none' : 'text-[#8C7B6B] hover:text-[#211C18]'}`}>
                  <ArrowLeft size={15} /> Back
                </button>
                {step < STEPS.length - 1 ? (
                  <button onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))} className="inline-flex items-center gap-2 rounded-full bg-[#211C18] text-white text-[12px] tracking-[0.12em] uppercase font-medium px-7 py-3.5 hover:bg-[#3a322a] transition-colors">
                    {step === 0 ? 'Get Started' : 'Continue'} <ArrowRight size={15} />
                  </button>
                ) : (
                  <button onClick={() => navigate('/dashboard')} className="inline-flex items-center gap-2 rounded-full border border-[#211C18]/25 text-[#211C18] text-[12px] tracking-[0.12em] uppercase font-medium px-7 py-3.5 hover:bg-[#211C18] hover:text-white transition-colors">
                    Preview the Dashboard <ArrowRight size={15} />
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
