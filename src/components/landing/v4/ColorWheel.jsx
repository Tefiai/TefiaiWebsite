import React, { useRef } from 'react';

/*
 * The 12-season colour wheel (mockup v2, Dec 2026). SVG on a 480×480 box, centre 240,240,
 * angles from 12 o'clock clockwise. Outer ring: the 12 seasons, 30° each (season i spans
 * (i−1)·30° → i·30°, so Warm Autumn sits just right of 12). The selected wedge pops out
 * (220 → 230) and a black arc frames it. Inner ring: the selected season's 8 colours.
 * The wedges are mouse/tap shortcuts only (aria-hidden); the prev/next buttons in
 * ColorAnalysis carry the accessible path.
 */
export const SEASONS = [
  { sig: '#B08A62', inner: ['#B08A62', '#99A680', '#C9A98C', '#8A8A4A', '#D5C4A1', '#7E6B5A', '#A07A6A', '#6F7E62'] }, // Soft Autumn
  { sig: '#C08A2E', inner: ['#D5C4A1', '#AB521C', '#8B4022', '#C08A2E', '#505D38', '#1C4350', '#5A372A', '#6F3330'] }, // Warm Autumn
  { sig: '#8B4022', inner: ['#57160B', '#B22B14', '#5D4E17', '#6F4128', '#847530', '#701939', '#AFA857', '#3B2A1E'] }, // Deep Autumn
  { sig: '#5C1B3B', inner: ['#4D303F', '#2F2A35', '#5C1B3B', '#990000', '#1C1A24', '#2E3D4A', '#E8E4EC', '#3B1A2E'] }, // Deep Winter
  { sig: '#3D4E7A', inner: ['#3D4E7A', '#863C57', '#4E6A8A', '#1C2A3A', '#6F5A8A', '#E6E8EE', '#5C1B3B', '#2E5E6B'] }, // Cool Winter
  { sig: '#B0123F', inner: ['#B0123F', '#1B3F8B', '#0E6E6B', '#E6D389', '#6A2C8F', '#111111', '#F4F2F6', '#C2185B'] }, // Bright Winter
  { sig: '#E8604A', inner: ['#F0563E', '#F7C531', '#00A091', '#49B25A', '#F26B8A', '#2F7FD9', '#FFF0D2', '#FF8A3D'] }, // Bright Spring
  { sig: '#E0A04A', inner: ['#E6A04A', '#E6D389', '#D2693F', '#9AAE55', '#3A9A8C', '#C98A55', '#F5E3C3', '#E07A5F'] }, // Warm Spring
  { sig: '#F2C9A8', inner: ['#FDDCBF', '#F6C6A8', '#F0DFA0', '#BFD9B0', '#B5D7E0', '#F3C9CF', '#EBDDC2', '#FFF1DF'] }, // Light Spring
  { sig: '#C9D6E8', inner: ['#C9D6E8', '#E7C9D2', '#AEC7E0', '#D8CDE0', '#BFD8D0', '#F3E6EA', '#9BB5BD', '#E6E1EA'] }, // Light Summer
  { sig: '#7D93A8', inner: ['#6F86A8', '#8E6F8A', '#9BB5BD', '#863C57', '#4E6A7A', '#B9A3B8', '#7D93A8', '#5E7E7A'] }, // Cool Summer
  { sig: '#A3949C', inner: ['#8C8F9E', '#A3949C', '#99A680', '#C9BFB5', '#7A8590', '#9B8A93', '#D4CDC6', '#6E7A72'] }, // Soft Summer
];
export const DEFAULT_SEASON = 1; // Warm Autumn

const P = (r, a) => {
  const t = (a * Math.PI) / 180;
  return `${(240 + r * Math.sin(t)).toFixed(2)} ${(240 - r * Math.cos(t)).toFixed(2)}`;
};
function sector(r0, r1, a0, a1) {
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M${P(r1, a0)} A${r1} ${r1} 0 ${large} 1 ${P(r1, a1)} L${P(r0, a1)} A${r0} ${r0} 0 ${large} 0 ${P(r0, a0)} Z`;
}
// The arc drawn once around season 0's wedge, then rotated to the selection.
const ARC = `M${P(236, -34)} A236 236 0 0 1 ${P(236, 4)}`;

// Rotation that always takes the short way round (11 → 0 steps forward, not back 330°).
function useShortRotation(sel) {
  const ref = useRef({ sel, deg: sel * 30 });
  if (ref.current.sel !== sel) {
    let d = (sel - ref.current.sel) % 12;
    if (d > 6) d -= 12;
    if (d < -6) d += 12;
    ref.current = { sel, deg: ref.current.deg + d * 30 };
  }
  return ref.current.deg;
}

export default function ColorWheel({ sel, onPick, names, could, pill, live }) {
  const rot = useShortRotation(sel);
  const s = SEASONS[sel];
  const [w1, w2] = names[sel];

  return (
    <div className="relative w-[480px] max-w-full aspect-square mx-auto" style={{ containerType: 'inline-size' }}>
      <svg viewBox="0 0 480 480" className="w-full h-full overflow-visible" aria-hidden="true">
        {SEASONS.map((x, i) => {
          const d = sector(158, i === sel ? 230 : 220, (i - 1) * 30, i * 30);
          return (
            <path
              key={i}
              d={d}
              fill={x.sig}
              stroke="#FFF"
              strokeWidth="3"
              className="cursor-pointer"
              style={{ d: `path('${d}')`, transition: 'd .3s ease' }}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') onPick(i, 'hover'); }}
              onClick={() => onPick(i, 'click')}
            />
          );
        })}
        {s.inner.map((c, j) => (
          <path key={j} d={sector(92, 150, j * 45, (j + 1) * 45)} fill={c} stroke="#FFF" strokeWidth="3" style={{ transition: 'fill .45s ease' }} />
        ))}
        <g style={{ transformOrigin: '240px 240px', transform: `rotate(${rot}deg)`, transition: 'transform .45s cubic-bezier(.2,.8,.2,1)' }}>
          <path d={ARC} fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>

      {/* Centre: white disc, 36% of the box */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[36%] aspect-square rounded-full bg-white flex flex-col items-center justify-center text-center pointer-events-none">
        <span className="uppercase text-[#5C5C5C] leading-none" style={{ fontSize: 'clamp(8px, 2.3cqw, 11px)', letterSpacing: '0.28em', marginRight: '-0.28em' }}>{could}</span>
        <span aria-live={live ? 'polite' : 'off'} className="mt-2 font-medium text-black leading-[1.05] tracking-[-0.02em]" style={{ fontSize: 'clamp(19px, 6.25cqw, 30px)' }}>
          {w1}<br />{w2}
        </span>
      </div>

      {/* "One of 12 seasons", bordered in the selected season's colour */}
      <span
        className="absolute top-[22px] right-[-6px] inline-flex items-center h-10 px-[18px] rounded-full bg-white text-[14px] text-black whitespace-nowrap shadow-[0_6px_18px_rgba(0,0,0,0.08)] max-[480px]:h-8 max-[480px]:px-3 max-[480px]:text-[12.5px] max-[480px]:top-0 max-[480px]:right-0"
        style={{ border: `1.5px solid ${s.sig}`, transition: 'border-color .4s' }}
      >
        {pill}
      </span>
    </div>
  );
}
