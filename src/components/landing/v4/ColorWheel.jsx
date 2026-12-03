import React, { useEffect, useState } from 'react';

/*
 * The season wheel (SVG, decorative). Outer ring: 24 hue wedges, saturated across the top
 * half, pastel across the bottom. Inner ring: the 8-colour palette of the season shown in
 * the centre. The black arc marks the season's home on the hue ring; it travels as the
 * wheel cycles through four of the 12 seasons (static under reduced motion).
 */
const SIZE = 390;
const C = SIZE / 2;
const R_OUT = 186, R_MID = 132, R_IN_OUT = 126, R_IN = 84;

const SEASONS = [
  { accent: '#C78441', arc: [0, 60], palette: ['#AB8E5F', '#A95B38', '#63252F', '#727B5D', '#EEE9E2', '#BE9B4C', '#463128', '#395959'] },
  { accent: '#6B5BB5', arc: [200, 260], palette: ['#1B1B3A', '#8E1F4E', '#2E5E8C', '#0E0E0E', '#B5B9C4', '#5B2C6F', '#0F6B5C', '#C4C9D6'] },
  { accent: '#C7B441', arc: [45, 105], palette: ['#F4C9A8', '#F2A88C', '#F6E08C', '#A8D5A2', '#8FC7E0', '#F5E9D3', '#E79AA5', '#C7B37A'] },
  { accent: '#7FA8B8', arc: [120, 180], palette: ['#9AA6B8', '#B79BAE', '#A7B7A3', '#8D8A99', '#D9C7C2', '#6E7F8E', '#C3A4A8', '#E6E1DC'] },
];

// angle 0 = 12 o'clock, clockwise, degrees
const pt = (r, a) => { const rad = ((a - 90) * Math.PI) / 180; return [C + r * Math.cos(rad), C + r * Math.sin(rad)]; };
function wedge(r1, r2, a1, a2) {
  const [x1, y1] = pt(r2, a1), [x2, y2] = pt(r2, a2), [x3, y3] = pt(r1, a2), [x4, y4] = pt(r1, a1);
  const large = a2 - a1 > 180 ? 1 : 0;
  return `M${x1} ${y1} A${r2} ${r2} 0 ${large} 1 ${x2} ${y2} L${x3} ${y3} A${r1} ${r1} 0 ${large} 0 ${x4} ${y4} Z`;
}
function arcPath(r, a1, a2) {
  const [x1, y1] = pt(r, a1), [x2, y2] = pt(r, a2);
  return `M${x1} ${y1} A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${x2} ${y2}`;
}

// 24 hue wedges; wedge 0 starts at 9 o'clock (-90°) and runs clockwise.
const HUES = Array.from({ length: 24 }, (_, i) => {
  const a1 = -90 + i * 15;
  const hue = (270 + i * 15) % 360; // red at 12, orange at 1 o'clock
  const top = i < 12; // 9 → 12 → 3 o'clock
  return { a1, a2: a1 + 15, fill: top ? `hsl(${hue} 54% 52%)` : `hsl(${hue} 58% 82%)` };
});

export function useSeasonCycle(count, ms = 3600) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % count), ms);
    return () => clearInterval(t);
  }, [count, ms]);
  return i;
}

export default function ColorWheel({ season, labels, could, pill }) {
  const s = SEASONS[season % SEASONS.length];
  const [line1, line2] = labels[season % labels.length];
  const midArc = (s.arc[0] + s.arc[1]) / 2;

  return (
    <div className="relative w-full max-w-[390px] aspect-square mx-auto">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="w-full h-full overflow-visible" aria-hidden="true">
        {HUES.map((h, i) => (
          <path key={i} d={wedge(R_MID, R_OUT, h.a1, h.a2)} fill={h.fill} stroke="#fff" strokeWidth="2" />
        ))}
        {s.palette.map((c, i) => (
          <path key={i} d={wedge(R_IN, R_IN_OUT, -90 + i * 45, -45 + i * 45)} fill={c} stroke="#fff" strokeWidth="2" style={{ transition: 'fill 700ms ease' }} />
        ))}
        <circle cx={C} cy={C} r={R_IN - 1} fill="#fff" />
        {/* the season's home on the hue ring */}
        <g style={{ transformOrigin: `${C}px ${C}px`, transform: `rotate(${midArc - 30}deg)`, transition: 'transform 900ms cubic-bezier(0.16,1,0.3,1)' }}>
          <path d={arcPath(R_OUT + 7, 0, 60)} fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>

      {/* centre label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
        <span className="text-[9.5px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#707070]">{could}</span>
        <span key={season} className="mt-1.5 sm:mt-2 font-serif text-[19px] sm:text-[24px] leading-[1.1] text-black">
          {line1}<br />{line2}
        </span>
      </div>

      {/* season pill, riding the end of the arc */}
      <span
        className="absolute right-[2%] top-[9%] sm:right-[-2%] inline-flex items-center h-8 px-3.5 rounded-full bg-white text-[12px] text-black whitespace-nowrap shadow-[0_2px_10px_rgba(0,0,0,0.06)]"
        style={{ border: `1px solid ${s.accent}`, transition: 'border-color 700ms ease' }}
      >
        {pill}
      </span>
    </div>
  );
}
