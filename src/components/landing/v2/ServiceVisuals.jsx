import React from 'react';
import { PEOPLE } from '@/lib/v2assets';

/*
 * ServiceVisuals — mini product-UI panels for the "services" cards. Each card
 * previews the REAL feature interface: actual model imagery, real brand names,
 * real product rows — not abstract shapes. Pure CSS + imgs, brand-styled,
 * animates softly on card hover (parent .group).
 */

const Frame = ({ label, children }) => (
  <div className="w-full h-full bg-gradient-to-b from-[#FBF8F2] to-[#EFE7DA] px-4 py-4 flex flex-col">
    <div className="flex items-center justify-between mb-2.5">
      <span className="text-[9px] tracking-[0.2em] uppercase text-[#8C7B6B]">{label}</span>
      <span className="w-1.5 h-1.5 rounded-full bg-[#A8874A] animate-pulse-dot" />
    </div>
    <div className="flex-1 min-h-0 flex flex-col">{children}</div>
  </div>
);

export function ColorAnalysisMini() {
  const best = ['#E4D2BE', '#CBB08A', '#B8946A', '#9A7748', '#7A5C34', '#D9C7BE', '#B49C92', '#4A5A44'];
  return (
    <Frame label="Color Analysis">
      {/* analyzed portrait with scan brackets */}
      <div className="relative rounded-xl overflow-hidden h-[104px] mb-2.5">
        <img src={PEOPLE.beautyHeadshot} alt="" className="w-full h-full object-cover object-top" />
        <span className="absolute top-1.5 left-1.5 w-3 h-3 border-t border-l border-[#A8874A]" />
        <span className="absolute top-1.5 right-1.5 w-3 h-3 border-t border-r border-[#A8874A]" />
        <span className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b border-l border-[#A8874A]" />
        <span className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b border-r border-[#A8874A]" />
        <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 bg-[#211C18]/85 backdrop-blur-sm rounded-full px-2.5 py-0.5 text-[8.5px] tracking-[0.12em] uppercase text-[#E7D3CB]">Analyzing…</span>
      </div>
      <div className="rounded-xl bg-white/70 border border-black/5 px-3 py-2">
        <div className="flex items-baseline justify-between">
          <div className="font-serif text-[15px] text-[#211C18] leading-tight">Soft Autumn</div>
          <div className="text-[8.5px] tracking-[0.12em] uppercase text-[#A8874A]">Warm · Medium</div>
        </div>
      </div>
      <div className="mt-2 text-[8.5px] tracking-[0.16em] uppercase text-[#8C7B6B] mb-1">Your best colors</div>
      <div className="grid grid-cols-8 gap-1">
        {best.map((c, i) => (
          <span key={i} className="aspect-square rounded-md border border-black/5 transition-transform duration-500 group-hover:scale-105" style={{ background: c, transitionDelay: `${i * 30}ms` }} />
        ))}
      </div>
    </Frame>
  );
}

export function TrendMini() {
  const rows = [
    { n: 'Quiet Luxury', b: 'The Row · Totême', p: 94 },
    { n: 'Soft Tailoring', b: 'COS · Max Mara', p: 82 },
    { n: 'Warm Neutrals', b: 'Khaite · Arket', p: 76 },
  ];
  return (
    <Frame label="Trend Forecast">
      <div className="flex items-end gap-1.5 h-[42px] mb-2.5">
        {[38, 52, 44, 66, 58, 80, 72, 92].map((h, i) => (
          <span key={i} className="flex-1 rounded-t bg-gradient-to-t from-[#CBB08A] to-[#A8874A] transition-all duration-700 group-hover:opacity-100 opacity-80" style={{ height: `${h}%`, transitionDelay: `${i * 40}ms` }} />
        ))}
      </div>
      <div className="space-y-2">
        {rows.map((r) => (
          <div key={r.n} className="rounded-lg bg-white/70 border border-black/5 px-2.5 py-1.5">
            <div className="flex justify-between text-[10px] text-[#211C18] font-medium"><span>{r.n}</span><span className="text-[#A8874A] tabular-nums">{r.p}%</span></div>
            <div className="flex justify-between items-center mt-0.5">
              <span className="text-[8.5px] tracking-[0.06em] text-[#8C7B6B]">{r.b}</span>
              <span className="block w-16 h-1 rounded-full bg-[#EDE6DB] overflow-hidden"><span className="block h-full rounded-full bg-[#A8874A]" style={{ width: `${r.p}%` }} /></span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-2 text-[8.5px] tracking-[0.14em] uppercase text-[#8C7B6B]">Rising for your profile ↗</div>
    </Frame>
  );
}

export function StyleAvatarMini() {
  const dna = [{ n: 'Minimal Luxe', p: 62 }, { n: 'Modern Classic', p: 26 }, { n: 'Soft Feminine', p: 12 }];
  const palette = ['#EFE7DA', '#CBB08A', '#8C7B6B', '#3A342D'];
  return (
    <Frame label="Style DNA">
      <div className="flex items-center gap-3 rounded-xl bg-white/70 border border-black/5 px-3 py-2.5 mb-2.5">
        <img src={PEOPLE.heroWhiteBlazer} alt="" className="w-10 h-10 rounded-full object-cover object-top ring-2 ring-[#A8874A]/40 flex-shrink-0" />
        <div className="min-w-0">
          <div className="font-serif text-[14px] text-[#211C18] leading-none">Your Avatar</div>
          <div className="flex gap-1 mt-1.5">{palette.map((c, i) => <span key={i} className="w-3 h-3 rounded-full border border-black/5" style={{ background: c }} />)}</div>
        </div>
      </div>
      <div className="space-y-2">
        {dna.map((d) => (
          <div key={d.n}>
            <div className="flex justify-between text-[10px] text-[#3a332a] mb-0.5"><span>{d.n}</span><span className="text-[#8C7B6B] tabular-nums">{d.p}%</span></div>
            <span className="block h-1.5 rounded-full bg-[#EDE6DB] overflow-hidden"><span className="block h-full rounded-full bg-gradient-to-r from-[#B8946A] to-[#A8874A]" style={{ width: `${d.p}%` }} /></span>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-2 flex items-center gap-1.5">
        <img src={PEOPLE.creamSuit} alt="" className="w-7 h-9 rounded-md object-cover object-top border border-black/5" />
        <img src={PEOPLE.blushMaxi} alt="" className="w-7 h-9 rounded-md object-cover object-top border border-black/5" />
        <img src={PEOPLE.trench} alt="" className="w-7 h-9 rounded-md object-cover object-top border border-black/5" />
        <span className="text-[8.5px] tracking-[0.1em] uppercase text-[#8C7B6B] ml-1">Looks built for you</span>
      </div>
    </Frame>
  );
}

export function TryOnMini() {
  const rail = [
    { img: PEOPLE.beigeBlazer, b: 'Totême', n: 'Blazer' },
    { img: PEOPLE.whiteShirtClassic, b: 'COS', n: 'Silk shirt' },
    { img: PEOPLE.blackBag, b: 'Khaite', n: 'Tote' },
  ];
  return (
    <Frame label="Virtual Try-On">
      {/* real try-on canvas: the model wearing the look */}
      <div className="relative rounded-xl overflow-hidden h-[108px] mb-2.5">
        <img src={PEOPLE.tanWideleg} alt="" className="w-full h-full object-cover object-top" />
        <span className="absolute top-1.5 left-1.5 w-3 h-3 border-t border-l border-[#A8874A]" />
        <span className="absolute top-1.5 right-1.5 w-3 h-3 border-t border-r border-[#A8874A]" />
        <span className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b border-l border-[#A8874A]" />
        <span className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b border-r border-[#A8874A]" />
        <span className="absolute top-1.5 left-1/2 -translate-x-1/2 bg-[#211C18]/85 backdrop-blur-sm rounded-full px-2.5 py-0.5 text-[8.5px] tracking-[0.12em] uppercase text-[#E7D3CB]">On you</span>
      </div>
      {/* garment rail — real items, real brands */}
      <div className="space-y-1.5">
        {rail.map((g) => (
          <div key={g.b} className="flex items-center gap-2 rounded-lg bg-white/70 border border-black/5 px-2 py-1">
            <img src={g.img} alt="" className="w-6 h-7 rounded object-cover object-top flex-shrink-0" />
            <div className="flex-1 min-w-0 leading-none">
              <span className="block text-[8px] tracking-[0.14em] uppercase text-[#8C7B6B]">{g.b}</span>
              <span className="block text-[10px] text-[#211C18] mt-0.5">{g.n}</span>
            </div>
            <span className="text-[8px] tracking-[0.1em] uppercase text-[#A8874A]">Try</span>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-1.5 flex items-center justify-between text-[9px]">
        <span className="text-[#8C7B6B]">Fit · <span className="text-[#211C18]">True to size</span></span>
        <span className="text-[#A8874A] font-medium">96% match</span>
      </div>
    </Frame>
  );
}
