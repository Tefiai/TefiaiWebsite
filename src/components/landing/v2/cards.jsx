import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ease, Btn } from './ui';

// ── FeatureCard ──────────────────────────────────────────────
export function FeatureCard({ img, visual, icon: Icon, title, desc, to, index = 0 }) {
  const navigate = useNavigate();
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease, delay: index * 0.08 }}
      onClick={() => to && navigate(to)}
      className={`group bg-white rounded-3xl overflow-hidden border border-[#2A2420]/6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(33,28,24,0.35)] ${to ? 'cursor-pointer' : ''}`}
    >
      {visual && (
        <div className="aspect-[4/5] overflow-hidden relative border-b border-[#2A2420]/6">
          {visual}
          <span className="absolute top-4 right-4 flex items-center justify-center w-9 h-9 rounded-full bg-white/85 text-[#211C18] opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 z-10">
            <ArrowUpRight size={16} />
          </span>
        </div>
      )}
      {img && !visual && (
        <div className="aspect-[4/5] overflow-hidden relative">
          <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          <span className="absolute top-4 right-4 flex items-center justify-center w-9 h-9 rounded-full bg-white/85 text-[#211C18] opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
            <ArrowUpRight size={16} />
          </span>
        </div>
      )}
      <div className="p-6">
        {Icon && !img && (
          <span className="flex items-center justify-center w-11 h-11 rounded-full bg-[#211C18] text-[#E7D3CB] mb-4"><Icon size={18} /></span>
        )}
        <h3 className="font-serif text-[1.35rem] text-[#211C18]">{title}</h3>
        <p className="text-[13.5px] text-[#5A5249] leading-[1.65] mt-2.5">{desc}</p>
      </div>
    </motion.div>
  );
}

// ── ColorPalette ─────────────────────────────────────────────
export function ColorPalette({ title, colors, muted = false, swatch = 44 }) {
  return (
    <div>
      {title && <p className="text-[11px] tracking-[0.16em] uppercase text-[#8C7B6B] mb-3">{title}</p>}
      <div className="flex flex-wrap gap-2.5">
        {colors.map((c, i) => (
          <div key={`${c}-${i}`} className="flex flex-col items-center gap-1.5">
            <span
              className={`rounded-xl border border-black/5 ${muted ? 'opacity-50' : ''}`}
              style={{ width: swatch, height: swatch, background: c }}
            />
            <span className="text-[9px] text-[#8C7B6B] uppercase tracking-wide">{c.replace('#', '')}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── StyleAvatarCard ──────────────────────────────────────────
export function StyleAvatarCard({ avatar, index = 0, ctaLabel = 'Build My Style Avatar', to = '/style-avatar' }) {
  const navigate = useNavigate();
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease, delay: index * 0.07 }}
      className="group bg-white rounded-3xl overflow-hidden border border-[#2A2420]/6 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(33,28,24,0.35)] transition-all duration-300 flex flex-col"
    >
      <div className="aspect-[4/5] overflow-hidden">
        <img src={avatar.img} alt={avatar.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-serif text-[1.3rem] text-[#211C18]">{avatar.name}</h3>
        <p className="text-[13px] text-[#5A5249] leading-[1.6] mt-2 flex-1">{avatar.description}</p>
        <div className="flex gap-1.5 mt-4">
          {avatar.palette.map((c, i) => <span key={i} className="w-5 h-5 rounded-full border border-black/5" style={{ background: c }} />)}
        </div>
        <button
          onClick={() => navigate(to)}
          className="mt-5 w-full rounded-full border border-[#211C18]/20 text-[11px] tracking-[0.12em] uppercase text-[#211C18] py-3 hover:bg-[#211C18] hover:text-white transition-colors duration-200"
        >
          {ctaLabel}
        </button>
      </div>
    </motion.div>
  );
}

// ── TrendCard ────────────────────────────────────────────────
export function TrendCard({ trend, index = 0, detailed = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease, delay: index * 0.07 }}
      className="group bg-white rounded-3xl overflow-hidden border border-[#2A2420]/6 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(33,28,24,0.35)] transition-all duration-300 flex flex-col"
    >
      <div className="aspect-[4/5] overflow-hidden relative">
        <img src={trend.img} alt={trend.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        <span className="absolute top-4 left-4 bg-[#F4EFE8]/92 backdrop-blur-md rounded-full px-3 py-1.5 text-[11px] font-semibold text-[#211C18]">
          {trend.match}% match
        </span>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-serif text-[1.3rem] text-[#211C18]">{trend.name}</h3>
        <p className="text-[13px] text-[#5A5249] leading-[1.6] mt-2">{trend.description}</p>
        {detailed && trend.how && (
          <p className="text-[12.5px] text-[#8C7B6B] leading-[1.6] mt-3"><b className="text-[#A8874A]">How to wear it:</b> {trend.how}</p>
        )}
        <div className="mt-4 h-1.5 rounded-full bg-[#EDE6DB] overflow-hidden">
          <div className="h-full rounded-full bg-[#A8874A]" style={{ width: `${trend.match}%` }} />
        </div>
        <button className="mt-5 text-[11px] tracking-[0.14em] uppercase text-[#A8874A] hover:text-[#211C18] transition-colors self-start inline-flex items-center gap-1.5">
          Explore <ArrowUpRight size={14} />
        </button>
      </div>
    </motion.div>
  );
}

// ── DashboardMetricCard ──────────────────────────────────────
export function DashboardMetricCard({ label, value, status, accent = '#A8874A' }) {
  return (
    <div className="rounded-2xl bg-white/[0.04] border border-white/8 p-5">
      <p className="text-[11px] tracking-[0.14em] uppercase text-white/45">{label}</p>
      <p className="font-serif text-[2.1rem] text-white mt-2 leading-none">{value}</p>
      {status && (
        <span className="inline-flex items-center gap-1.5 mt-3 text-[11px]" style={{ color: accent }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: accent }} />{status}
        </span>
      )}
    </div>
  );
}

// ── PricingCard ──────────────────────────────────────────────
export function PricingCard({ plan, index = 0 }) {
  const dark = plan.highlight;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease, delay: index * 0.1 }}
      className={`relative rounded-3xl p-8 flex flex-col ${dark ? 'bg-[#17140F] text-white shadow-[0_40px_80px_-30px_rgba(33,28,24,0.6)] lg:-translate-y-4' : 'bg-white text-[#211C18] border border-[#2A2420]/8'}`}
    >
      {dark && <span className="absolute top-6 right-6 text-[9px] tracking-[0.18em] uppercase bg-[#A8874A] text-[#17140F] px-3 py-1 rounded-full font-semibold">{plan.popular || 'Most Popular'}</span>}
      <h3 className="font-serif text-[1.6rem]">{plan.name}</h3>
      <div className="mt-4 flex items-end gap-1">
        <span className="font-serif text-[3rem] leading-none">{plan.price}</span>
        <span className={`text-[13px] mb-2 ${dark ? 'text-white/50' : 'text-[#8C7B6B]'}`}>{plan.cadence}</span>
      </div>
      <ul className="mt-7 space-y-3 flex-1">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-[13.5px]">
            <Check size={16} className={`mt-0.5 shrink-0 ${dark ? 'text-[#B89A6B]' : 'text-[#A8874A]'}`} />
            <span className={dark ? 'text-white/75' : 'text-[#5A5249]'}>{f}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <Btn variant={dark ? 'gold' : 'outline'} to="/onboarding" className="w-full">{plan.cta}</Btn>
      </div>
    </motion.div>
  );
}

// ── StatCard (light, for wardrobe) ───────────────────────────
export function StatCard({ label, value, sub }) {
  return (
    <div className="rounded-2xl bg-white border border-[#2A2420]/6 p-6 text-center">
      <p className="font-serif text-[2.4rem] text-[#211C18] leading-none">{value}</p>
      <p className="text-[11px] tracking-[0.14em] uppercase text-[#8C7B6B] mt-3">{label}</p>
      {sub && <p className="text-[11px] text-[#A8874A] mt-1">{sub}</p>}
    </div>
  );
}
