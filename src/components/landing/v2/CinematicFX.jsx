import React, { useEffect, useRef } from 'react';

/*
 * CinematicFX — the atmosphere layer: editorial film grain over everything,
 * and a soft gold light that follows the cursor (desktop only). Pure CSS/DOM,
 * no framer infinite loops (keeps preview screenshots working).
 */

function CursorGlow() {
  const ref = useRef(null);

  useEffect(() => {
    // Desktop pointers only — no glow on touch devices.
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const el = ref.current;
    if (!el) return;
    let raf = null;
    let x = -600, y = -600;
    const move = (e) => {
      x = e.clientX; y = e.clientY;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          el.style.transform = `translate(${x - 300}px, ${y - 300}px)`;
          raf = null;
        });
      }
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => { window.removeEventListener('pointermove', move); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="hidden md:block fixed top-0 left-0 w-[600px] h-[600px] pointer-events-none z-[60]"
      style={{
        transform: 'translate(-600px, -600px)',
        background: 'radial-gradient(circle, rgba(168,135,74,0.07) 0%, rgba(168,135,74,0.03) 35%, transparent 65%)',
      }}
    />
  );
}

export default function CinematicFX() {
  return (
    <>
      <div className="film-grain" aria-hidden="true" />
      <CursorGlow />
    </>
  );
}
