import React, { useEffect, useRef, useState } from 'react';

/*
 * Reveal — cinematic scroll entrance. Sections rise + fade as they enter view.
 * Uses scroll + getBoundingClientRect (not IntersectionObserver) so it fires
 * reliably even in throttled preview tabs; honors prefers-reduced-motion.
 *
 * variant: 'up' (default) | 'left' | 'right' | 'scale'
 */
// Quiet luxury: everything settles gently upward — no slides from the side, no zooms.
const OFFSETS = {
  up: 'translateY(22px)',
  left: 'translateY(22px)',
  right: 'translateY(22px)',
  scale: 'translateY(16px)',
};

export default function Reveal({ children, variant = 'up', delay = 0, className = '', as: Tag = 'div', threshold = 0.86 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setShown(true); return; }
    const el = ref.current;
    if (!el) return;
    let done = false;
    const check = () => {
      if (done) return;
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * threshold && r.bottom > 0) {
        done = true;
        setShown(true);
        window.removeEventListener('scroll', check);
        window.removeEventListener('resize', check);
      }
    };
    check();
    if (!done) {
      window.addEventListener('scroll', check, { passive: true });
      window.addEventListener('resize', check);
    }
    return () => { window.removeEventListener('scroll', check); window.removeEventListener('resize', check); };
  }, [threshold]);

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : OFFSETS[variant],
        transition: `opacity 1.2s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 1.3s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
        willChange: 'opacity, transform',
      }}
    >
      {children}
    </Tag>
  );
}
