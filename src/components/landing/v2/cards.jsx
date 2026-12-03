import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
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
      className={`group bg-white rounded-[6px] overflow-hidden border border-[#1A1918]/6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_56px_-38px_rgba(14,14,14,0.28)] ${to ? 'cursor-pointer' : ''}`}
    >
      {visual && (
        <div className="aspect-[4/5] overflow-hidden relative border-b border-[#1A1918]/6">
          {visual}
          <span className="absolute top-4 right-4 flex items-center justify-center w-9 h-9 rounded-full bg-white/85 text-[#0E0E0E] opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 z-10">
            <ArrowUpRight size={16} />
          </span>
        </div>
      )}
      {img && !visual && (
        <div className="aspect-[4/5] overflow-hidden relative">
          <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          <span className="absolute top-4 right-4 flex items-center justify-center w-9 h-9 rounded-full bg-white/85 text-[#0E0E0E] opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
            <ArrowUpRight size={16} />
          </span>
        </div>
      )}
      <div className="p-6">
        {Icon && !img && (
          <span className="flex items-center justify-center w-11 h-11 rounded-full bg-[#0E0E0E] text-[#E6E0D7] mb-4"><Icon size={18} /></span>
        )}
        <h3 className="font-serif text-[1.35rem] text-[#0E0E0E]">{title}</h3>
        <p className="text-[13.5px] text-[#5E5A54] leading-[1.65] mt-2.5">{desc}</p>
      </div>
    </motion.div>
  );
}

// ── ColorPalette ─────────────────────────────────────────────
export function ColorPalette({ title, colors, muted = false, swatch = 44 }) {
  return (
    <div>
      {title && <p className="text-[11px] tracking-[0.16em] uppercase text-[#807A71] mb-3">{title}</p>}
      <div className="flex flex-wrap gap-2.5">
        {colors.map((c, i) => (
          <div key={`${c}-${i}`} className="flex flex-col items-center gap-1.5">
            <span
              className={`rounded-[3px] border border-black/5 ${muted ? 'opacity-50' : ''}`}
              style={{ width: swatch, height: swatch, background: c }}
            />
            <span className="text-[9px] text-[#807A71] uppercase tracking-wide">{c.replace('#', '')}</span>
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
      className="group bg-white rounded-[6px] overflow-hidden border border-[#1A1918]/6 hover:-translate-y-1.5 hover:shadow-[0_28px_56px_-38px_rgba(14,14,14,0.28)] transition-all duration-300 flex flex-col"
    >
      <div className="aspect-[4/5] overflow-hidden">
        <img src={avatar.img} alt={avatar.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-serif text-[1.3rem] text-[#0E0E0E]">{avatar.name}</h3>
        <p className="text-[13px] text-[#5E5A54] leading-[1.6] mt-2 flex-1">{avatar.description}</p>
        <div className="flex gap-1.5 mt-4">
          {avatar.palette.map((c, i) => <span key={i} className="w-5 h-5 rounded-full border border-black/5" style={{ background: c }} />)}
        </div>
        <button
          onClick={() => navigate(to)}
          className="mt-5 w-full rounded-full border border-[#0E0E0E]/20 text-[11px] tracking-[0.12em] uppercase text-[#0E0E0E] py-3 hover:bg-[#0E0E0E] hover:text-white transition-colors duration-200"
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
      className="group bg-white rounded-[6px] overflow-hidden border border-[#1A1918]/6 hover:-translate-y-1.5 hover:shadow-[0_28px_56px_-38px_rgba(14,14,14,0.28)] transition-all duration-300 flex flex-col"
    >
      <div className="aspect-[4/5] overflow-hidden relative">
        <img src={trend.img} alt={trend.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        <span className="absolute top-4 left-4 bg-[#FFFFFF]/90 backdrop-blur-md rounded-full px-3 py-1.5 text-[11px] font-semibold text-[#0E0E0E]">
          {trend.match}% match
        </span>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-serif text-[1.3rem] text-[#0E0E0E]">{trend.name}</h3>
        <p className="text-[13px] text-[#5E5A54] leading-[1.6] mt-2">{trend.description}</p>
        {detailed && trend.how && (
          <p className="text-[12.5px] text-[#807A71] leading-[1.6] mt-3"><b className="text-[#6E6457]">How to wear it:</b> {trend.how}</p>
        )}
        <div className="mt-4 h-1.5 rounded-full bg-[#FAFAF9] overflow-hidden">
          <div className="h-full rounded-full bg-[#6E6457]" style={{ width: `${trend.match}%` }} />
        </div>
        <button className="mt-5 text-[11px] tracking-[0.14em] uppercase text-[#6E6457] hover:text-[#0E0E0E] transition-colors self-start inline-flex items-center gap-1.5">
          Explore <ArrowUpRight size={14} />
        </button>
      </div>
    </motion.div>
  );
}

// ── DashboardMetricCard ──────────────────────────────────────
export function DashboardMetricCard({ label, value, status, accent = '#6E6457' }) {
  return (
    <div className="rounded-[4px] bg-white/[0.04] border border-white/8 p-5">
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
// Editorial plan column — hairline-ruled, no boxes, no checkmarks. The wrapper draws the
// outer rules; columns after the first add their own left rule. The featured plan is black.
export function PricingCard({ plan, index = 0 }) {
  const dark = plan.highlight;
  const rule = dark ? 'border-[#FFFFFF]/10' : 'border-[#0E0E0E]/10';
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 1.1, ease, delay: index * 0.1 }}
      className={`relative h-full flex flex-col px-7 sm:px-9 pt-9 pb-10 ${index > 0 ? 'border-t md:border-t-0 md:border-l border-[#0E0E0E]/12' : ''} ${dark ? 'bg-[#0E0E0E] text-[#FFFFFF]' : 'text-[#0E0E0E]'}`}
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-[11px] tracking-[0.26em] uppercase">{plan.name}</h3>
        {dark && <span className="text-[9.5px] tracking-[0.24em] uppercase text-[#B5AC9F]">{plan.popular || 'Most Popular'}</span>}
      </div>
      <div className="mt-8 flex items-end gap-2">
        <span className="font-serif text-[3.6rem] leading-[0.9]">{plan.price}</span>
        <span className={`text-[12px] mb-1.5 ${dark ? 'text-[#FFFFFF]/50' : 'text-[#807A71]'}`}>{plan.cadence}</span>
      </div>
      <ul className={`mt-9 flex-1 border-b ${rule}`}>
        {plan.features.map((f) => (
          <li key={f} className={`border-t ${rule} py-3 text-[13.5px] leading-[1.5] ${dark ? 'text-[#FFFFFF]/75' : 'text-[#5E5A54]'}`}>{f}</li>
        ))}
      </ul>
      <div className="mt-9">
        <Btn variant={dark ? 'gold' : 'outline'} to="/onboarding" className="w-full">{plan.cta}</Btn>
      </div>
    </motion.div>
  );
}

// ── StatCard (light, for wardrobe) ───────────────────────────
export function StatCard({ label, value, sub }) {
  return (
    <div className="rounded-[4px] bg-white border border-[#1A1918]/6 p-6 text-center">
      <p className="font-serif text-[2.4rem] text-[#0E0E0E] leading-none">{value}</p>
      <p className="text-[11px] tracking-[0.14em] uppercase text-[#807A71] mt-3">{label}</p>
      {sub && <p className="text-[11px] text-[#6E6457] mt-1">{sub}</p>}
    </div>
  );
}
