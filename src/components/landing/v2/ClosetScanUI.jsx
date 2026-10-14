import React, { useEffect, useRef, useState } from 'react';
import { ScanLine, Check, Sparkles } from 'lucide-react';

/*
 * ClosetScanUI — a live product-interface panel (not a photo): Tefi's
 * closet scan + organization UI. Animated scan sweep, category breakdown bars
 * that fill on view, a detected color palette, and item chips. Brand-styled,
 * screenshot-safe (mount-triggered CSS transitions).
 */

const CATEGORIES = [
  { label: 'Tops', pct: 25 },
  { label: 'Bottoms', pct: 20 },
  { label: 'Dresses', pct: 15 },
  { label: 'Shoes', pct: 15 },
  { label: 'Outerwear', pct: 10 },
  { label: 'Bags', pct: 8 },
  { label: 'Accessories', pct: 7 },
];

const PALETTE = ['#EFE7DA', '#E4D2BE', '#CBB08A', '#B8946A', '#9A7748', '#7A5C34', '#D9C7BE', '#B49C92', '#8C7B6B', '#5C5147', '#3A342D', '#1C1A17', '#E7D3CB', '#4A5A44', '#2A3340'];

const CHIPS = ['Camel Wool Blazer', 'Ivory Silk Top', 'Espresso Trouser', 'Black Leather Bag'];

export default function ClosetScanUI() {
  const ref = useRef(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let done = false;
    const check = () => {
      if (done) return;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.9 && r.bottom > 0) {
        done = true;
        // small delay so the fill animation reads as "computing"
        setTimeout(() => setLive(true), reduce ? 0 : 250);
        window.removeEventListener('scroll', check);
      }
    };
    check();
    if (!done) window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, []);

  return (
    <div ref={ref} className="relative w-full max-w-[500px] mx-auto lg:ml-auto">
      <div className="rounded-[6px] overflow-hidden border border-[#1A1918]/8 bg-white shadow-[0_28px_56px_-38px_rgba(14,14,14,0.28)]">
        {/* Title bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#121211]">
          <div className="flex items-center gap-2.5">
            <ScanLine size={15} className="text-[#DDD6CB]" />
            <span className="text-[12px] tracking-[0.15em] uppercase text-[#F7F3EC] font-medium">Closet Intelligence</span>
          </div>
          <span className="flex items-center gap-1.5 text-[10px] tracking-[0.12em] uppercase text-[#9FE1CB]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5DCAA5]" /> Live
          </span>
        </div>

        {/* Scan strip */}
        <div className="relative h-[92px] bg-gradient-to-r from-[#EFEAE2] to-[#E2DCD2] overflow-hidden border-b border-[#1A1918]/6">
          <div className="absolute inset-0 flex items-center gap-2 px-5 opacity-70">
            {['#B8946A', '#EFE7DA', '#1C1A17', '#CBB08A', '#5C5147', '#E7D3CB', '#9A7748', '#3A342D', '#D9C7BE'].map((c, i) => (
              <span key={i} className="h-14 rounded-md flex-shrink-0" style={{ width: 26 + (i % 3) * 8, background: c }} />
            ))}
          </div>
          {/* sweeping scan line */}
          <div className="absolute top-0 bottom-0 w-16 animate-scan-x" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.65), transparent)' }} />
          <div className="absolute bottom-2.5 left-5 flex items-center gap-2 text-[10px] text-[#0E0E0E]/70">
            <Sparkles size={11} className="text-[#6E6457]" /> Recognizing garments…
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-5">
          {/* stat row */}
          <div className="flex items-center justify-between mb-5">
            <div>
              <div className="font-serif text-[26px] leading-none text-[#0E0E0E]">432</div>
              <div className="text-[10px] tracking-[0.12em] uppercase text-[#807A71] mt-1">Items detected</div>
            </div>
            <div className="text-right">
              <div className="font-serif text-[26px] leading-none text-[#0E0E0E]">128</div>
              <div className="text-[10px] tracking-[0.12em] uppercase text-[#807A71] mt-1">Outfits built</div>
            </div>
            <div className="text-right">
              <div className="font-serif text-[26px] leading-none text-[#6E6457]">92<span className="text-[15px]">%</span></div>
              <div className="text-[10px] tracking-[0.12em] uppercase text-[#807A71] mt-1">Organized</div>
            </div>
          </div>

          {/* category bars */}
          <div className="text-[10px] tracking-[0.16em] uppercase text-[#807A71] mb-2.5">Wardrobe overview</div>
          <div className="space-y-2 mb-5">
            {CATEGORIES.map((c, i) => (
              <div key={c.label} className="flex items-center gap-3">
                <span className="w-[74px] text-[11px] text-[#2E2D2A] flex-shrink-0">{c.label}</span>
                <span className="flex-1 h-2 rounded-full bg-[#EFEAE2] overflow-hidden">
                  <span
                    className="block h-full rounded-full"
                    style={{
                      width: live ? `${c.pct * 3.4}%` : '0%',
                      background: 'linear-gradient(90deg,#A89784,#6E6457)',
                      transition: `width 1s cubic-bezier(0.16,1,0.3,1) ${0.1 + i * 0.08}s`,
                    }}
                  />
                </span>
                <span className="w-8 text-right text-[11px] text-[#807A71] tabular-nums">{c.pct}%</span>
              </div>
            ))}
          </div>

          {/* palette */}
          <div className="text-[10px] tracking-[0.16em] uppercase text-[#807A71] mb-2.5">Detected palette · 36 colors</div>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {PALETTE.map((c, i) => (
              <span
                key={i}
                className="w-6 h-6 rounded-md border border-black/5"
                style={{ background: c, opacity: live ? 1 : 0, transform: live ? 'scale(1)' : 'scale(0.6)', transition: `all 0.5s cubic-bezier(0.16,1,0.3,1) ${0.3 + i * 0.03}s` }}
              />
            ))}
          </div>

          {/* item chips */}
          <div className="flex flex-wrap gap-2">
            {CHIPS.map((chip, i) => (
              <span
                key={chip}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F3EC] border border-[#1A1918]/8 px-3 py-1.5 text-[11px] text-[#0E0E0E]"
                style={{ opacity: live ? 1 : 0, transform: live ? 'translateY(0)' : 'translateY(6px)', transition: `all 0.5s ease ${0.5 + i * 0.09}s` }}
              >
                <Check size={11} className="text-[#5DCAA5]" /> {chip}
              </span>
            ))}
          </div>
        </div>

        {/* footer */}
        <div className="flex items-center justify-between px-6 py-3.5 bg-[#F7F3EC] border-t border-[#1A1918]/6 text-[11px] text-[#807A71]">
          <span>Scan completed 2 days ago</span>
          <span className="text-[#6E6457]">432 items · fully organized</span>
        </div>
      </div>
    </div>
  );
}
