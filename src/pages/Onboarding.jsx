import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Check, Sparkles, Lock } from 'lucide-react';
import { createWaitlistSignup, buildSignupPayload } from '@/lib/signupUtils';

const isValidEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

const STEPS = ['Welcome', 'Goals', 'Body & Fit', 'Colors', 'Style', 'Analysis'];

const GOALS = ['Look more polished', 'Dress better for work', 'Improve dating style', 'Build confidence', 'Buy smarter', 'Pack better', 'Find my style identity'];
const STYLES = ['Minimal', 'Feminine', 'Classic', 'Trendy', 'Edgy', 'Elegant', 'Casual', 'Corporate', 'Resort'];
const LOVE_COLORS = ['Cream', 'Camel', 'Espresso', 'Black', 'Olive', 'Burgundy', 'Blush', 'Navy'];
const HEIGHTS = ['Under 5\'2"', '5\'2" – 5\'5"', '5\'6" – 5\'9"', '5\'10" and up'];
const SHAPES = ['Hourglass', 'Pear', 'Apple', 'Rectangle', 'Inverted Triangle'];
const FITS = ['Tailored & structured', 'Relaxed & flowy', 'Balanced mix'];

const WARM = ['Cream', 'Camel', 'Espresso', 'Olive', 'Burgundy', 'Blush'];
const HEARD = ['Instagram', 'TikTok', 'Friend / Referral', 'Google Search', 'Newsletter / Email', 'Other'];
const SHAPE_GUIDE = {
  Hourglass: 'Define your waist — fitted silhouettes, wrap dresses and belted coats flatter you most.',
  Pear: 'Balance with structured shoulders and A-line bottoms; draw the eye upward with detail on top.',
  Apple: 'Elongate with vertical lines and open necklines; choose pieces that skim, not cling, the midsection.',
  Rectangle: 'Create shape with belts, peplums and layered volume to add gentle curves.',
  'Inverted Triangle': 'Soften the shoulder line; wide-leg and A-line bottoms bring your proportions into balance.',
};

// Palette by warm/cool lean
const PALETTES = {
  warm: { season: 'Warm Autumn', neutrals: ['#F4EEE5', '#E4D2BE', '#C8A98A', '#9A7748', '#7A5C34'], power: ['#7A3E2D', '#B85C38', '#A67C52', '#3F4A36'], avoid: ['#BFD7EA', '#F4F4F4', '#9AA7B0'] },
  cool: { season: 'Cool Winter', neutrals: ['#F7F7F9', '#D8DCE3', '#8A94A6', '#3A4250', '#14171E'], power: ['#7E2B36', '#2C3A57', '#1F5C4D', '#5A1F3B'], avoid: ['#E9D8B8', '#C9A66B', '#8C6D35'] },
  soft: { season: 'Soft Autumn', neutrals: ['#F4EEE5', '#EDE3D2', '#C8A98A', '#8A6A4F', '#5A4636'], power: ['#7A3E2D', '#A67C52', '#3F4A36', '#7E2B36'], avoid: ['#BFD7EA', '#FF69B4', '#9AA7B0'] },
};

function Chips({ options, selected, onToggle, single = false, cols = 'sm:grid-cols-3' }) {
  return (
    <div className={`grid grid-cols-2 ${cols} gap-3`}>
      {options.map((o) => {
        const on = single ? selected === o : selected.includes(o);
        return (
          <button key={o} onClick={() => onToggle(o)} className={`rounded-2xl px-4 py-3.5 text-[13.5px] text-left transition-all duration-200 border ${on ? 'bg-[#211C18] text-white border-[#211C18]' : 'bg-white text-[#211C18] border-[#2A2420]/12 hover:border-[#A8874A]'}`}>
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
  const [height, setHeight] = useState('5\'6" – 5\'9"');
  const [shape, setShape] = useState('Hourglass');
  const [fit, setFit] = useState('Tailored & structured');
  const [colors, setColors] = useState(['Cream', 'Camel', 'Black']);
  const [styles, setStyles] = useState(['Minimal', 'Classic']);
  const [form, setForm] = useState({ full_name: '', email: '', referral_source: '' });
  const [err, setErr] = useState({});
  const [loading, setLoading] = useState(false);
  const [joined, setJoined] = useState(false);

  const toggleMulti = (setter, list) => (v) => setter(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const pct = Math.round((step / (STEPS.length - 1)) * 100);
  const next = () => setStep((s) => Math.min(STEPS.length - 1, s + 1));
  const back = () => setStep((s) => Math.max(0, s - 1));

  // ── Analysis derived from the inputs ─────────────────────────────
  const warmScore = colors.filter((c) => WARM.includes(c)).length;
  const coolScore = colors.length - warmScore;
  const pal = warmScore > coolScore + 1 ? PALETTES.warm : coolScore > warmScore + 1 ? PALETTES.cool : PALETTES.soft;
  const primary = styles[0] || 'Minimal';
  const secondary = styles[1] || 'Classic';
  const imageScore = Math.min(96, 78 + goals.length + styles.length + colors.length);
  const keywords = [...new Set([primary, secondary, fit.split(' ')[0], 'Refined'])].slice(0, 4);

  const joinWaitlist = async () => {
    const e = {};
    if (!form.full_name.trim()) e.full_name = 'Enter your name';
    if (!isValidEmail(form.email)) e.email = 'Enter a valid email';
    setErr(e);
    if (Object.keys(e).length) return;
    setLoading(true);
    try {
      const payload = {
        full_name: form.full_name,
        email: form.email,
        referral_source: form.referral_source,
        tags: [...goals, ...styles].join(', '),
        admin_notes: `Height: ${height} · Shape: ${shape} · Fit: ${fit} · Colors: ${colors.join(', ')} · Season: ${pal.season} · Goals: ${goals.join(', ')}`,
      };
      await createWaitlistSignup(buildSignupPayload(payload, 'en', 'onboarding'));
      setJoined(true);
    } catch {
      setErr({ submit: 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4EFE8] font-sans text-[#211C18] antialiased flex flex-col">
      <header className="px-6 sm:px-10 h-[72px] flex items-center justify-between border-b border-[#2A2420]/8">
        <button onClick={() => navigate('/')} className="flex flex-col items-start leading-none">
          <span className="font-serif text-[1.1rem] tracking-[0.2em] uppercase">Agent Tefi</span>
          <span className="text-[8px] tracking-[0.38em] text-[#A8874A] uppercase mt-1">Personal Image Intelligence</span>
        </button>
        <button onClick={() => navigate('/')} className="text-[11px] tracking-[0.12em] uppercase text-[#8C7B6B] hover:text-[#211C18]">Save & Exit</button>
      </header>

      <div className="px-6 sm:px-10 pt-8 max-w-2xl w-full mx-auto">
        <div className="flex justify-between text-[10px] tracking-[0.1em] uppercase text-[#8C7B6B] mb-2">
          <span>Step {step + 1} of {STEPS.length}</span>
          <span>{STEPS[step]}</span>
        </div>
        <div className="h-1.5 rounded-full bg-[#EDE6DB] overflow-hidden">
          <motion.div className="h-full rounded-full bg-[#A8874A]" animate={{ width: `${pct}%` }} transition={{ duration: 0.4 }} />
        </div>
      </div>

      <div className="flex-1 px-6 sm:px-10 py-10 flex items-start justify-center">
        <div className="w-full max-w-2xl">
          {/* keyed by step, enter-only animation — no exit gating, so it always advances */}
          <motion.div key={step} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}
            className="rounded-3xl bg-white border border-[#2A2420]/6 p-8 sm:p-10">

            {step === 0 && (
              <div className="text-center py-6 sm:py-10">
                <span className="flex items-center justify-center w-20 h-20 rounded-full bg-[#211C18] text-[#E7D3CB] mx-auto mb-8"><Sparkles size={32} /></span>
                <p className="text-[11px] tracking-[0.3em] uppercase text-[#A8874A] mb-4">Welcome to AgentTefi</p>
                <h2 className="font-serif text-[2.7rem] sm:text-[3.6rem] leading-[1.03]">Let's build your<br /><span className="italic text-[#A8874A]">image profile.</span></h2>
                <p className="text-[#5A5249] text-[16px] sm:text-[17px] leading-[1.75] mt-7 max-w-lg mx-auto">Answer a few quick questions and AgentTefi composes a comprehensive analysis — your colors, style identity, fit guidance, and first outfit, personalized entirely to you. Takes about a minute.</p>
              </div>
            )}

            {step === 1 && (
              <div>
                <h2 className="font-serif text-[2rem]">Your Goals</h2>
                <p className="text-[#5A5249] text-[14.5px] mt-2 mb-6">What do you want AgentTefi to help you achieve? (Pick all that apply.)</p>
                <Chips options={GOALS} selected={goals} onToggle={toggleMulti(setGoals, goals)} cols="sm:grid-cols-2" />
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 className="font-serif text-[2rem]">Body & Fit</h2>
                <p className="text-[#5A5249] text-[14.5px] mt-2 mb-6">So every recommendation flatters your shape.</p>
                <label className="block text-[11px] tracking-[0.14em] uppercase text-[#8C7B6B] mb-2">Height</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                  {HEIGHTS.map((h) => (
                    <button key={h} onClick={() => setHeight(h)} className={`rounded-2xl px-3 py-3 text-[13px] border transition-all ${height === h ? 'bg-[#211C18] text-white border-[#211C18]' : 'bg-white border-[#2A2420]/12 hover:border-[#A8874A]'}`}>{h}</button>
                  ))}
                </div>
                <label className="block text-[11px] tracking-[0.14em] uppercase text-[#8C7B6B] mb-2">Body shape</label>
                <Chips options={SHAPES} selected={shape} onToggle={setShape} single cols="sm:grid-cols-3" />
                <label className="block text-[11px] tracking-[0.14em] uppercase text-[#8C7B6B] mt-6 mb-2">Fit preference</label>
                <Chips options={FITS} selected={fit} onToggle={setFit} single cols="sm:grid-cols-3" />
              </div>
            )}

            {step === 3 && (
              <div>
                <h2 className="font-serif text-[2rem]">Color Preferences</h2>
                <p className="text-[#5A5249] text-[14.5px] mt-2 mb-6">Colors you love — we'll confirm what truly flatters you.</p>
                <Chips options={LOVE_COLORS} selected={colors} onToggle={toggleMulti(setColors, colors)} cols="sm:grid-cols-4" />
              </div>
            )}

            {step === 4 && (
              <div>
                <h2 className="font-serif text-[2rem]">Style Preferences</h2>
                <p className="text-[#5A5249] text-[14.5px] mt-2 mb-6">Pick the aesthetics that feel like you. (First pick becomes your primary.)</p>
                <Chips options={STYLES} selected={styles} onToggle={toggleMulti(setStyles, styles)} />
              </div>
            )}

            {step === 5 && (
              <div>
                <div className="text-center mb-7">
                  <span className="text-[11px] tracking-[0.22em] uppercase text-[#A8874A]">Your Image Analysis</span>
                  <h2 className="font-serif text-[2.1rem] mt-2">Here's your complete profile.</h2>
                  <p className="text-[#5A5249] text-[13.5px] mt-2">Computed from everything you told us.</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Style DNA */}
                  <div className="rounded-2xl bg-[#211C18] text-white p-5">
                    <p className="text-[10px] tracking-[0.16em] uppercase text-white/45">Style DNA</p>
                    <p className="font-serif text-[1.4rem] mt-1">{primary}</p>
                    <p className="text-[12.5px] text-white/60 mt-0.5">with {secondary} accents</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {keywords.map((k) => <span key={k} className="text-[10.5px] rounded-full border border-white/15 px-2.5 py-1 text-white/70">{k}</span>)}
                    </div>
                  </div>
                  {/* Color season */}
                  <div className="rounded-2xl bg-[#F4EFE8] p-5">
                    <p className="text-[10px] tracking-[0.16em] uppercase text-[#8C7B6B]">Color Season</p>
                    <p className="font-serif text-[1.4rem] mt-1">{pal.season}</p>
                    <div className="flex gap-1.5 mt-3">{pal.neutrals.map((c) => <span key={c} className="w-6 h-6 rounded-full border border-black/5" style={{ background: c }} />)}</div>
                    <div className="flex gap-1.5 mt-2">{pal.power.map((c) => <span key={c} className="w-6 h-6 rounded-full border border-black/5" style={{ background: c }} />)}</div>
                  </div>
                  {/* Body & fit */}
                  <div className="rounded-2xl bg-[#F4EFE8] p-5 sm:col-span-2">
                    <p className="text-[10px] tracking-[0.16em] uppercase text-[#8C7B6B]">Body & Fit — {shape} · {height} · {fit}</p>
                    <p className="text-[14px] text-[#211C18] leading-[1.6] mt-2">{SHAPE_GUIDE[shape]}</p>
                  </div>
                  {/* Priority focus */}
                  <div className="rounded-2xl bg-[#F4EFE8] p-5">
                    <p className="text-[10px] tracking-[0.16em] uppercase text-[#8C7B6B]">Priority Focus</p>
                    <ul className="mt-2 space-y-1.5">
                      {goals.slice(0, 4).map((g) => <li key={g} className="flex items-start gap-2 text-[13px] text-[#211C18]"><Check size={13} className="text-[#A8874A] mt-0.5 shrink-0" />{g}</li>)}
                    </ul>
                  </div>
                  {/* Image score */}
                  <div className="rounded-2xl bg-[#211C18] text-white p-5 flex flex-col justify-between">
                    <p className="text-[10px] tracking-[0.16em] uppercase text-white/45">Image Potential Score</p>
                    <p className="font-serif text-[2.6rem] text-[#E7D3CB] leading-none mt-2">{imageScore}%</p>
                    <p className="text-[12px] text-white/55 mt-2">Your profile is ready to unlock.</p>
                  </div>
                </div>

                {/* Waitlist capture */}
                <div className="mt-6 rounded-2xl border border-[#A8874A]/30 bg-[#FBF8F3] p-6">
                  {!joined ? (
                    <>
                      <p className="font-serif text-[1.4rem] text-[#211C18]">Save your analysis & get early access</p>
                      <p className="text-[13.5px] text-[#5A5249] mt-1">AgentTefi launches soon. Join the waitlist to lock in your full image intelligence.</p>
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
                      <select value={form.referral_source} onChange={(e) => setForm((f) => ({ ...f, referral_source: e.target.value }))}
                        className="w-full rounded-xl bg-white border border-[#2A2420]/15 focus:border-[#A8874A] px-4 py-3 text-[14px] mt-3 focus:outline-none text-[#211C18] appearance-none">
                        <option value="">How did you hear about us?</option>
                        {HEARD.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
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
                        <p className="text-[13px] text-[#5A5249]">We saved your analysis — we'll email you the moment early access opens.</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* nav */}
            <div className="mt-9 flex items-center justify-between">
              <button onClick={back} disabled={step === 0}
                className={`inline-flex items-center gap-2 text-[12px] tracking-[0.1em] uppercase ${step === 0 ? 'opacity-0 pointer-events-none' : 'text-[#8C7B6B] hover:text-[#211C18]'}`}>
                <ArrowLeft size={15} /> Back
              </button>
              {step < STEPS.length - 1 ? (
                <button onClick={next} className="inline-flex items-center gap-2 rounded-full bg-[#211C18] text-white text-[12px] tracking-[0.12em] uppercase font-medium px-7 py-3.5 hover:bg-[#3a322a] transition-colors">
                  {step === 0 ? 'Get Started' : 'Continue'} <ArrowRight size={15} />
                </button>
              ) : (
                <button onClick={() => navigate('/')} className="inline-flex items-center gap-2 rounded-full border border-[#211C18]/25 text-[#211C18] text-[12px] tracking-[0.12em] uppercase font-medium px-7 py-3.5 hover:bg-[#211C18] hover:text-white transition-colors">
                  Back to Home <ArrowRight size={15} />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
