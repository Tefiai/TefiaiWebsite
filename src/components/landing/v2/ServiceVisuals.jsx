import React from 'react';
import { PEOPLE } from '@/lib/v2assets';

/*
 * ServiceVisuals — mini product-UI panels for the "services" cards. Each card
 * previews the REAL feature interface: actual model imagery, real brand names,
 * real product rows — not abstract shapes. Pure CSS + imgs, brand-styled,
 * animates softly on card hover (parent .group).
 */

const Frame = ({ label, children }) => (
  <div className="w-full h-full bg-gradient-to-b from-[#FBF9F5] to-[#F8F3EA] px-4 py-4 flex flex-col">
    <div className="flex items-center justify-between mb-2.5">
      <span className="text-[9px] tracking-[0.2em] uppercase text-[#807A71]">{label}</span>
      <span className="w-1.5 h-1.5 rounded-full bg-[#A89784]" />
    </div>
    <div className="flex-1 min-h-0 flex flex-col">{children}</div>
  </div>
);

export function ColorAnalysisMini() {
  // Real product video: the AI color-analysis experience, filling the card.
  return (
    <div className="relative w-full h-full overflow-hidden">
      <video
        src="/video/color-analysis-v4.mp4"
        autoPlay muted loop playsInline
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(18,18,17,0.28), transparent 45%)' }} />
      <span className="absolute top-3 left-3 flex items-center gap-1.5 bg-[#0E0E0E]/80 backdrop-blur-sm rounded-full px-2.5 py-1">
        <span className="w-1.5 h-1.5 rounded-full bg-[#A89784]" />
        <span className="text-[8.5px] tracking-[0.16em] uppercase text-[#E6E0D7]">AI Color Analysis</span>
      </span>
    </div>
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
          <span key={i} className="flex-1 rounded-t bg-gradient-to-t from-[#C2BAAE] to-[#6E6457] transition-all duration-700 group-hover:opacity-100 opacity-80" style={{ height: `${h}%`, transitionDelay: `${i * 40}ms` }} />
        ))}
      </div>
      <div className="space-y-2">
        {rows.map((r) => (
          <div key={r.n} className="rounded-lg bg-white/70 border border-black/5 px-2.5 py-1.5">
            <div className="flex justify-between text-[10px] text-[#0E0E0E] font-medium"><span>{r.n}</span><span className="text-[#6E6457] tabular-nums">{r.p}%</span></div>
            <div className="flex justify-between items-center mt-0.5">
              <span className="text-[8.5px] tracking-[0.06em] text-[#807A71]">{r.b}</span>
              <span className="block w-16 h-1 rounded-full bg-[#F8F3EA] overflow-hidden"><span className="block h-full rounded-full bg-[#6E6457]" style={{ width: `${r.p}%` }} /></span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-2 text-[8.5px] tracking-[0.14em] uppercase text-[#807A71]">Rising for your profile ↗</div>
    </Frame>
  );
}

export function StyleAvatarMini() {
  const dna = [{ n: 'Minimal Luxe', p: 62 }, { n: 'Modern Classic', p: 26 }, { n: 'Soft Feminine', p: 12 }];
  const palette = ['#EFE7DA', '#CBB08A', '#8C7B6B', '#3A342D'];
  return (
    <Frame label="Style DNA">
      <div className="flex items-center gap-3 rounded-[3px] bg-white/70 border border-black/5 px-3 py-2.5 mb-2.5">
        <img src={PEOPLE.heroWhiteBlazer} alt="" className="w-10 h-10 rounded-full object-cover object-top ring-2 ring-[#6E6457]/40 flex-shrink-0" />
        <div className="min-w-0">
          <div className="font-serif text-[14px] text-[#0E0E0E] leading-none">Your Avatar</div>
          <div className="flex gap-1 mt-1.5">{palette.map((c, i) => <span key={i} className="w-3 h-3 rounded-full border border-black/5" style={{ background: c }} />)}</div>
        </div>
      </div>
      <div className="space-y-2">
        {dna.map((d) => (
          <div key={d.n}>
            <div className="flex justify-between text-[10px] text-[#2E2D2A] mb-0.5"><span>{d.n}</span><span className="text-[#807A71] tabular-nums">{d.p}%</span></div>
            <span className="block h-1.5 rounded-full bg-[#F8F3EA] overflow-hidden"><span className="block h-full rounded-full bg-gradient-to-r from-[#A89784] to-[#6E6457]" style={{ width: `${d.p}%` }} /></span>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-2 flex items-center gap-1.5">
        <img src={PEOPLE.creamSuit} alt="" className="w-7 h-9 rounded-md object-cover object-top border border-black/5" />
        <img src={PEOPLE.blushMaxi} alt="" className="w-7 h-9 rounded-md object-cover object-top border border-black/5" />
        <img src={PEOPLE.trench} alt="" className="w-7 h-9 rounded-md object-cover object-top border border-black/5" />
        <span className="text-[8.5px] tracking-[0.1em] uppercase text-[#807A71] ml-1">Looks built for you</span>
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
      {/* real try-on canvas: the model wearing the look (HD editorial crop) */}
      <div className="relative rounded-[3px] overflow-hidden h-[108px] mb-2.5">
        <img src="/ui/tryon-mini.jpg" alt="" className="w-full h-full object-cover" />
        <span className="absolute top-1.5 left-1.5 w-3 h-3 border-t border-l border-[#6E6457]" />
        <span className="absolute top-1.5 right-1.5 w-3 h-3 border-t border-r border-[#6E6457]" />
        <span className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b border-l border-[#6E6457]" />
        <span className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b border-r border-[#6E6457]" />
        <span className="absolute top-1.5 left-1/2 -translate-x-1/2 bg-[#0E0E0E]/85 backdrop-blur-sm rounded-full px-2.5 py-0.5 text-[8.5px] tracking-[0.12em] uppercase text-[#E6E0D7]">On you</span>
      </div>
      {/* garment rail — real items, real brands */}
      <div className="space-y-1.5">
        {rail.map((g) => (
          <div key={g.b} className="flex items-center gap-2 rounded-lg bg-white/70 border border-black/5 px-2 py-1">
            <img src={g.img} alt="" className="w-6 h-7 rounded object-cover object-top flex-shrink-0" />
            <div className="flex-1 min-w-0 leading-none">
              <span className="block text-[8px] tracking-[0.14em] uppercase text-[#807A71]">{g.b}</span>
              <span className="block text-[10px] text-[#0E0E0E] mt-0.5">{g.n}</span>
            </div>
            <span className="text-[8px] tracking-[0.1em] uppercase text-[#6E6457]">Try</span>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-1.5 flex items-center justify-between text-[9px]">
        <span className="text-[#807A71]">Fit · <span className="text-[#0E0E0E]">True to size</span></span>
        <span className="text-[#6E6457] font-medium">96% match</span>
      </div>
    </Frame>
  );
}
