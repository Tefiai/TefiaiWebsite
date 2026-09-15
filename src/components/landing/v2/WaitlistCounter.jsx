import React, { useEffect, useState } from 'react';
import { getWaitlistCount } from '@/lib/signupUtils';
import { useLang } from '@/lib/LanguageContext';

const LABEL = { en: 'joined the waitlist', es: 'ya en la lista de espera', pt: 'já na lista de espera' };

// A live number is social proof only once it is a crowd. Below this it does the
// opposite — the pill stays hidden until the real count clears it.
const SHOW_FROM = 100;

// Live count of real signups, animated up. Reads the true backend number
// (ids only — no emails). Renders nothing until the count loads.
export default function WaitlistCounter() {
  const { lang } = useLang();
  const [target, setTarget] = useState(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    let alive = true;
    getWaitlistCount().then((c) => { if (alive && typeof c === 'number') setTarget(c); });
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    if (target == null) return;
    let raf; const dur = 1400; let t0 = null;
    const tick = (t) => {
      if (t0 == null) t0 = t;
      const p = Math.min(1, (t - t0) / dur);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // safety net: guarantee the final number shows even if rAF is throttled
    const done = setTimeout(() => setN(target), dur + 250);
    return () => { cancelAnimationFrame(raf); clearTimeout(done); };
  }, [target]);

  if (target == null || target < SHOW_FROM) return null;

  return (
    <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#C9A76A]/40 bg-white/[0.06] backdrop-blur-sm px-5 py-3">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#D9B978] opacity-70 animate-ping" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E8D4A8]" />
      </span>
      <span className="font-serif text-[1.6rem] text-white leading-none tabular-nums">{n.toLocaleString()}</span>
      <span className="text-[11px] tracking-[0.18em] uppercase text-white/70">{LABEL[lang] || LABEL.en}</span>
    </div>
  );
}
