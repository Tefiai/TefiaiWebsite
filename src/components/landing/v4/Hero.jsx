import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Maximize2 } from 'lucide-react';
import TefiLogo from '@/components/brand/TefiLogo';
import { useLang } from '@/lib/LanguageContext';
import { useCopy, signupHref, loginHref } from '@/lib/siteCopy';
import HeroChat from './HeroChat';
import { Container, Eyebrow, Pill, Accent, track } from './kit';
import { SEASONS, DEFAULT_SEASON } from './ColorWheel';

const ease = [0.16, 1, 0.3, 1];
const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function useDesktop() {
  const q = '(min-width: 1024px)';
  const [d, setD] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = (e) => setD(e.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return d;
}
const fmt = (s) => { const t = Math.max(0, Math.floor(s || 0)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };

/*
 * The Tefi film, now a player of its own beside the words (Diego, Dec 6: "put it on the
 * side so the video is playable"). It is a different film from the background one (Diego, Dec 6: "only one of the videos playing" when both showed the same film): the power-dressing cut, 0–8.7s, upscaled to 1168×672, the title cleaned off. Shown in a 4:5 frame at no more
 * than its native height, so it stays crisp. It plays muted while on screen, pauses when
 * scrolled away, and never starts on its own under reduced motion or after a pause.
 */
function HeroFilm({ t }) {
  const frameRef = useRef(null);
  const videoRef = useRef(null);
  const barRef = useRef(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(8.7);

  const play = useCallback(() => { const p = videoRef.current?.play(); if (p && p.catch) p.catch(() => {}); }, []);
  const toggle = () => {
    const v = videoRef.current; if (!v) return;
    if (v.paused) { userPaused.current = false; play(); track('hero_film', { action: 'play' }); }
    else { userPaused.current = true; v.pause(); track('hero_film', { action: 'pause' }); }
  };

  useEffect(() => {
    const el = frameRef.current; if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => {
      const v = videoRef.current; if (!v) return;
      if (e.isIntersecting && !userPaused.current && !reduceMotion()) play();
      if (!e.isIntersecting && !v.paused && !document.fullscreenElement) v.pause();
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [play]);

  const seekTo = (clientX) => {
    const r = barRef.current.getBoundingClientRect();
    const v = videoRef.current; if (!v) return;
    v.currentTime = Math.min(Math.max((clientX - r.left) / r.width, 0), 0.999) * (v.duration || dur);
  };
  const onBarDown = (e) => {
    e.preventDefault();
    seekTo(e.clientX);
    const move = (ev) => seekTo(ev.clientX);
    const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  const onBarKey = (e) => {
    const v = videoRef.current; if (!v) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); v.currentTime = Math.min(v.currentTime + 2, v.duration || dur); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); v.currentTime = Math.max(v.currentTime - 2, 0); }
  };
  const fullscreen = () => {
    const v = videoRef.current; const f = frameRef.current; if (!f) return;
    if (document.fullscreenElement) { document.exitFullscreen?.(); return; }
    if (f.requestFullscreen) f.requestFullscreen(); else if (v?.webkitEnterFullscreen) v.webkitEnterFullscreen();
  };

  const pct = dur ? (time / dur) * 100 : 0;
  const season = SEASONS[DEFAULT_SEASON];

  return (
    <div className="relative w-full max-w-[420px] sm:max-w-[460px] lg:max-w-[400px] xl:max-w-[500px] mx-auto lg:mr-0">
      <div
        ref={frameRef}
        role="region"
        aria-label={t.filmName}
        className="on-dark group relative aspect-[4/5] max-h-[672px] rounded-[28px] overflow-hidden bg-[#F3EFE9] [&:fullscreen]:rounded-none [&:fullscreen]:max-h-none [&:fullscreen]:aspect-auto [&:fullscreen]:bg-black"
      >
        <video
          ref={videoRef}
          src="/video/hero-side-film.mp4"
          poster="/video/poster-hero-side-film.jpg"
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onClick={toggle}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onLoadedMetadata={(e) => setDur(e.currentTarget.duration || 8.7)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          className="absolute inset-0 w-full h-full object-cover cursor-pointer"
        />

        <span className="absolute top-4 left-4 inline-flex items-center gap-2 h-8 px-3.5 rounded-full bg-white/95 text-[12.5px] text-black pointer-events-none">
          <TefiLogo variant="mark" title="" className="w-[18px] h-auto" />{t.filmLabel} · {fmt(dur)}
        </span>

        {!playing && (
          <button type="button" onClick={toggle} aria-label={t.play}
            className="absolute inset-0 m-auto w-[84px] h-[84px] rounded-full bg-black border-[3px] border-white text-white flex items-center justify-center transition-transform duration-300 hover:scale-105">
            <Play className="w-7 h-7 translate-x-[2px]" fill="currentColor" strokeWidth={0} />
          </button>
        )}

        {/* control bar */}
        <div className="absolute inset-x-0 bottom-0 pt-16 pb-4 px-4 bg-gradient-to-t from-black/60 via-black/25 to-transparent text-white flex items-center gap-3">
          <button type="button" onClick={toggle} aria-label={playing ? t.pause : t.play}
            className="shrink-0 w-10 h-10 rounded-full bg-white text-black inline-flex items-center justify-center hover:bg-[#F3EFE9] transition-colors">
            {playing ? <Pause size={16} fill="currentColor" strokeWidth={0} /> : <Play size={16} fill="currentColor" strokeWidth={0} className="translate-x-[1px]" />}
          </button>
          <div
            ref={barRef}
            role="slider"
            tabIndex={0}
            aria-label={t.filmLabel}
            aria-valuemin={0}
            aria-valuemax={Math.round(dur)}
            aria-valuenow={Math.round(time)}
            aria-valuetext={`${fmt(time)} / ${fmt(dur)}`}
            onPointerDown={onBarDown}
            onKeyDown={onBarKey}
            className="relative flex-1 h-8 flex items-center cursor-pointer touch-none"
          >
            <div className="relative w-full h-[3px] rounded-full bg-white/35">
              <div className="absolute inset-y-0 left-0 rounded-full bg-white" style={{ width: `${pct}%` }} />
              <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-white" style={{ left: `${pct}%` }} aria-hidden="true" />
            </div>
          </div>
          <span className="shrink-0 text-[12px] tabular whitespace-nowrap">{fmt(time)} / {fmt(dur)}</span>
          <button type="button" onClick={fullscreen} aria-label={t.fullscreen}
            className="shrink-0 w-9 h-9 rounded-full inline-flex items-center justify-center hover:bg-white/15 transition-colors">
            <Maximize2 size={16} strokeWidth={1.8} />
          </button>
        </div>
      </div>

      {/* A glimpse of the app beside the film: the season card */}
      <div aria-hidden="true" className="hidden xl:block absolute -left-12 top-[22%] w-[208px] rounded-[18px] bg-white p-4 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.35)] border border-[#EEEEEE]">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#5C5C5C]">{t.seasonCard}</p>
        <p className="mt-1.5 font-serif text-[26px] leading-none text-black">{t.seasonName}</p>
        <div className="mt-3 flex gap-1">
          {season.inner.slice(0, 6).map((c) => <span key={c} className="flex-1 h-6 rounded-[6px]" style={{ background: c }} />)}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const { lang } = useLang();
  const t = useCopy(lang).hero;
  const desktop = useDesktop();
  const rise = (delay) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease, delay } });

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-white pt-16 lg:pt-20">
      {/* Phone: the editorial still, edge to edge (unchanged picture) */}
      <div className="lg:hidden relative aspect-[4/5] max-h-[72vh] w-full overflow-hidden bg-[#F3EFE9]">
        <img src="/ui/hero-mobile.jpg" alt="" fetchpriority="high" className="w-full h-full object-cover object-top" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent pointer-events-none" />
      </div>

      {/* Laptop: the film plays behind the whole hero again (Diego, Dec 6: "the video still in
          the background"), under a veil that is near-white behind the words and lighter on the
          player side. Desktop only, so phones never download it. */}
      {desktop && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <video src="/video/hero-bg-v4.mp4" poster="/video/poster-hero-bg-v4.jpg" autoPlay={!reduceMotion()} muted loop playsInline preload="auto" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.84) 38%, rgba(255,255,255,0.55) 62%, rgba(255,255,255,0.3) 100%)' }} />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/80 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />
        </div>
      )}

      <Container className="relative z-10 pt-2 pb-16 lg:pt-16 lg:pb-20">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] xl:grid-cols-[minmax(0,1fr)_minmax(0,500px)] gap-12 lg:gap-14 items-center">
          <div className="text-center lg:text-left">
            <motion.div {...rise(0)}><Eyebrow>{t.eyebrow}</Eyebrow></motion.div>
            <motion.h1 {...rise(0.06)} id="hero-title" className="font-serif mt-5 text-[46px] sm:text-[60px] lg:text-[64px] xl:text-[80px] leading-[0.98] text-black text-balance">
              <Accent text={t.title} />
            </motion.h1>
            <motion.p {...rise(0.12)} className="mt-5 lg:mt-6 mx-auto lg:mx-0 max-w-[520px] text-[16px] lg:text-[17px] leading-[1.6] text-[#5C5C5C] text-pretty">
              {t.sub}
            </motion.p>

            <motion.div {...rise(0.2)} className="mt-8 lg:mt-9 lg:[&>div]:mx-0">
              <HeroChat />
            </motion.div>

            <motion.div {...rise(0.28)} className="mt-7 lg:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
              <Pill href={signupHref('hero')} className="sm:!px-14" onClick={() => track('cta_click', { location: 'hero', label: 'signup' })}>{t.signup}</Pill>
              <Pill href={loginHref('hero')} variant="secondary" className="sm:!px-12" onClick={() => track('cta_click', { location: 'hero', label: 'login' })}>{t.login}</Pill>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.15 }}>
            <HeroFilm t={t} />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
