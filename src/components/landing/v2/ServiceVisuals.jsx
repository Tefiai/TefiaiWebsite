import React from 'react';

/*
 * ServiceVisuals — mini product-UI panels for the "services" cards, so each
 * card previews the real feature interface instead of a stock photo. Pure
 * CSS/SVG, brand-styled, animate softly on card hover (parent .group).
 */

const Frame = ({ label, children }) => (
  <div className="w-full h-full bg-gradient-to-b from-[#FBF8F2] to-[#EFE7DA] px-5 py-5 flex flex-col">
    <div className="flex items-center justify-between mb-3">
      <span className="text-[9px] tracking-[0.2em] uppercase text-[#8C7B6B]">{label}</span>
      <span className="w-1.5 h-1.5 rounded-full bg-[#A8874A] animate-pulse-dot" />
    </div>
    <div className="flex-1 min-h-0">{children}</div>
  </div>
);

export function ColorAnalysisMini() {
  const best = ['#E4D2BE', '#CBB08A', '#B8946A', '#9A7748', '#7A5C34', '#D9C7BE', '#B49C92', '#4A5A44'];
  return (
    <Frame label="Color Analysis">
      <div className="rounded-xl bg-white/70 border border-black/5 px-3.5 py-3">
        <div className="text-[10px] text-[#8C7B6B]">Your season</div>
        <div className="font-serif text-[17px] text-[#211C18] leading-tight">Soft Autumn</div>
        <div className="mt-1 text-[9px] tracking-[0.14em] uppercase text-[#A8874A]">Warm · Medium contrast</div>
      </div>
      <div className="mt-3 text-[9px] tracking-[0.16em] uppercase text-[#8C7B6B] mb-1.5">Best colors</div>
      <div className="grid grid-cols-8 gap-1.5">
        {best.map((c, i) => (
          <span key={i} className="aspect-square rounded-md border border-black/5 transition-transform duration-500 group-hover:scale-105" style={{ background: c, transitionDelay: `${i * 30}ms` }} />
        ))}
      </div>
    </Frame>
  );
}

export function TrendMini() {
  const rows = [{ n: 'Quiet Luxury', p: 94 }, { n: 'Soft Tailoring', p: 82 }, { n: 'Warm Neutrals', p: 76 }];
  return (
    <Frame label="Trend Forecast">
      <div className="flex items-end gap-1.5 h-[46px] mb-3">
        {[38, 52, 44, 66, 58, 80, 72, 92].map((h, i) => (
          <span key={i} className="flex-1 rounded-t bg-gradient-to-t from-[#CBB08A] to-[#A8874A] transition-all duration-700 group-hover:opacity-100 opacity-80" style={{ height: `${h}%`, transitionDelay: `${i * 40}ms` }} />
        ))}
      </div>
      <div className="space-y-2">
        {rows.map((r) => (
          <div key={r.n}>
            <div className="flex justify-between text-[10px] text-[#3a332a] mb-0.5"><span>{r.n}</span><span className="text-[#A8874A] tabular-nums">{r.p}%</span></div>
            <span className="block h-1.5 rounded-full bg-[#EDE6DB] overflow-hidden"><span className="block h-full rounded-full bg-[#A8874A]" style={{ width: `${r.p}%` }} /></span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

export function StyleAvatarMini() {
  const dna = [{ n: 'Minimal Luxe', p: 62 }, { n: 'Modern Classic', p: 26 }, { n: 'Soft Feminine', p: 12 }];
  const palette = ['#EFE7DA', '#CBB08A', '#8C7B6B', '#3A342D'];
  return (
    <Frame label="Style DNA">
      <div className="flex items-center gap-3 rounded-xl bg-white/70 border border-black/5 px-3.5 py-3 mb-3">
        <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#B8946A] to-[#7A5C34] flex-shrink-0" />
        <div>
          <div className="font-serif text-[15px] text-[#211C18] leading-none">Your Avatar</div>
          <div className="flex gap-1 mt-1.5">{palette.map((c, i) => <span key={i} className="w-3.5 h-3.5 rounded-full border border-black/5" style={{ background: c }} />)}</div>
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
    </Frame>
  );
}

export function TryOnMini() {
  // A stylized "outfit flatlay" preview built from shapes — the try-on canvas.
  return (
    <Frame label="Virtual Try-On">
      <div className="flex gap-1.5 mb-3">
        {['Tops', 'Dresses', 'Outerwear'].map((t, i) => (
          <span key={t} className={`text-[8.5px] tracking-wide uppercase px-2 py-1 rounded-full ${i === 0 ? 'bg-[#211C18] text-[#F4EFE8]' : 'bg-white/70 text-[#8C7B6B] border border-black/5'}`}>{t}</span>
        ))}
      </div>
      <div className="relative rounded-xl bg-white border border-black/5 flex-1 h-[110px] flex items-center justify-center gap-2.5 px-4">
        {/* corner brackets */}
        <span className="absolute top-2 left-2 w-3 h-3 border-t border-l border-[#A8874A]/60" />
        <span className="absolute top-2 right-2 w-3 h-3 border-t border-r border-[#A8874A]/60" />
        <span className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-[#A8874A]/60" />
        <span className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-[#A8874A]/60" />
        {/* outfit shapes */}
        <span className="w-8 h-16 rounded-md bg-[#CBB08A]" title="blazer" />
        <span className="w-6 h-12 rounded-md bg-[#EFE7DA] border border-black/5" title="top" />
        <span className="w-7 h-16 rounded-md bg-[#B49C92]" title="trouser" />
        <span className="w-5 h-5 rounded-full bg-[#1C1A17] self-end mb-3" title="bag" />
      </div>
      <div className="mt-2.5 flex items-center justify-between text-[9.5px]">
        <span className="text-[#8C7B6B]">Fit · <span className="text-[#211C18]">True to size</span></span>
        <span className="text-[#A8874A]">96% match</span>
      </div>
    </Frame>
  );
}
