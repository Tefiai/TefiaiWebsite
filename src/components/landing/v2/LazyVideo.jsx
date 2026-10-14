import React, { useEffect, useRef, useState } from 'react';

/*
 * LazyVideo — a muted loop that only downloads when it is about to be seen,
 * and pauses when it leaves the screen. The poster (its own first frame) shows
 * instantly, so the frame is never empty or soft while the film loads.
 * Uses scroll + getBoundingClientRect like Reveal, so it also fires in throttled tabs.
 */
export default function LazyVideo({ src, poster, className = '', style, margin = 400, ...rest }) {
  const ref = useRef(null);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    let raf = null;
    const check = () => {
      raf = null;
      const r = v.getBoundingClientRect();
      const near = r.top < window.innerHeight + margin && r.bottom > -margin;
      if (near) {
        setArmed(true);
        if (v.paused && v.src) v.play().catch(() => {});
      } else if (!v.paused) {
        v.pause();
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const t = setTimeout(check, 600); // safety net for throttled frames
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, [margin]);

  useEffect(() => {
    if (armed) ref.current?.play().catch(() => {});
  }, [armed]);

  return (
    <video
      ref={ref}
      src={armed ? src : undefined}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay={armed}
      preload={armed ? 'auto' : 'none'}
      className={className}
      style={style}
      {...rest}
    />
  );
}
