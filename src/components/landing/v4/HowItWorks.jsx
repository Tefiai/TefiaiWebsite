import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, Maximize2, Minimize2 } from 'lucide-react';
import TefiLogo from '@/components/brand/TefiLogo';
import { useLang } from '@/lib/LanguageContext';
import { useCopy, CHAPTERS } from '@/lib/siteCopy';
import { Container, Section, Eyebrow, track } from './kit';

/*
 * "How it works" — the four Tefi product films played back to back as one chaptered demo.
 * One <video>; the chapter decides the file, a shared timeline maps global ↔ local time.
 * The films are silent, so there is no volume control. It starts muted on its own once
 * half of it is on screen (never under reduced motion, never again after a manual pause).
 */
const STARTS = CHAPTERS.reduce((a, c, i) => (i === 0 ? [0] : [...a, a[i - 1] + CHAPTERS[i - 1].duration]), []);
const TOTAL = STARTS[STARTS.length - 1] + CHAPTERS[CHAPTERS.length - 1].duration;
const fmt = (s) => { const t = Math.max(0, Math.floor(s)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
const chapterAt = (g) => { let i = 0; for (let k = 0; k < STARTS.length; k++) if (g >= STARTS[k]) i = k; return i; };
const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function HowItWorks() {
  const { lang } = useLang();
  const t = useCopy(lang).how;

  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const barRef = useRef(null);
  const pendingSeek = useRef(0);
  const wantPlay = useRef(false);
  const userPaused = useRef(false);
  const autoStarted = useRef(false);

  const [idx, setIdx] = useState(0);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [cc, setCc] = useState(false);
  const [fs, setFs] = useState(false);
  const [armed, setArmed] = useState(false);
  const [hoverT, setHoverT] = useState(null);

  const play = useCallback(() => {
    const v = videoRef.current; if (!v) return;
    setArmed(true); wantPlay.current = true; setStarted(true);
    const p = v.play(); if (p && p.catch) p.catch(() => {});
  }, []);
  const pause = useCallback(() => { wantPlay.current = false; videoRef.current?.pause(); }, []);
  const toggle = useCallback(() => {
    const v = videoRef.current; if (!v) return;
    if (v.paused) { userPaused.current = false; track('video_play'); play(); } else { userPaused.current = true; pause(); }
  }, [play, pause]);

  const seek = useCallback((g, { andPlay } = {}) => {
    const clamped = Math.min(Math.max(g, 0), TOTAL - 0.05);
    const i = chapterAt(clamped);
    const local = clamped - STARTS[i];
    setTime(clamped);
    if (andPlay) wantPlay.current = true;
    if (i === idx) { if (videoRef.current) videoRef.current.currentTime = local; if (andPlay) play(); }
    else { pendingSeek.current = local; setArmed(true); setIdx(i); }
  }, [idx, play]);

  // A new chapter file: land on the pending offset, keep playing if we were.
  useEffect(() => {
    const v = videoRef.current; if (!v || !armed) return;
    v.load();
     
  }, [idx]);

  const onLoadedMeta = () => {
    const v = videoRef.current; if (!v) return;
    if (pendingSeek.current) { v.currentTime = pendingSeek.current; pendingSeek.current = 0; }
    if (wantPlay.current) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
  };
  const onEnded = () => {
    if (idx < CHAPTERS.length - 1) { wantPlay.current = true; setIdx(idx + 1); setTime(STARTS[idx + 1]); }
    else { wantPlay.current = false; setPlaying(false); setStarted(false); pendingSeek.current = 0; setIdx(0); setTime(0); }
  };

  // Muted autoplay once it is half on screen.
  useEffect(() => {
    const el = wrapRef.current; if (!el || reduceMotion()) return;
    let raf = null;
    const check = () => {
      raf = null;
      const r = el.getBoundingClientRect();
      const vis = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
      if (r.top < window.innerHeight + 300) setArmed(true);
      if (!autoStarted.current && vis > r.height * 0.5) { autoStarted.current = true; if (!userPaused.current) play(); }
      if (vis <= 0 && videoRef.current && !videoRef.current.paused && !document.fullscreenElement) videoRef.current.pause();
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener('scroll', on, { passive: true });
    const tm = setInterval(check, 1000);
    return () => { window.removeEventListener('scroll', on); clearInterval(tm); if (raf) cancelAnimationFrame(raf); };
  }, [play]);

  useEffect(() => {
    const on = () => setFs(document.fullscreenElement === wrapRef.current);
    document.addEventListener('fullscreenchange', on);
    return () => document.removeEventListener('fullscreenchange', on);
  }, []);
  const toggleFs = () => {
    const el = wrapRef.current; if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen?.();
    else (el.requestFullscreen || el.webkitRequestFullscreen)?.call(el);
  };

  // Scrubber: click, drag, arrow keys (±5 s)
  const fromPointer = (clientX) => {
    const r = barRef.current.getBoundingClientRect();
    return ((clientX - r.left) / r.width) * TOTAL;
  };
  const onBarDown = (e) => {
    e.preventDefault();
    barRef.current.setPointerCapture?.(e.pointerId);
    seek(fromPointer(e.clientX));
    const move = (ev) => seek(fromPointer(ev.clientX));
    const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  const onKey = (e) => {
    if (e.target.closest('[data-chapters]')) return;
    const k = e.key.toLowerCase();
    if (k === 'k' || (k === ' ' && e.target === wrapRef.current)) { e.preventDefault(); toggle(); }
    else if (k === 'arrowright') { e.preventDefault(); seek(time + 5); }
    else if (k === 'arrowleft') { e.preventDefault(); seek(time - 5); }
    else if (k === 'f') { e.preventDefault(); toggleFs(); }
    else if (k === 'c') { e.preventDefault(); setCc((c) => !c); }
  };

  const pct = (time / TOTAL) * 100;
  const label = `${t.label} · ${fmt(TOTAL)}`;
  const chapterProgress = useMemo(() => (time - STARTS[idx]) / CHAPTERS[idx].duration, [time, idx]);

  return (
    <Section id="how-it-works" labelledBy="how-title" tone="alt">
      <Container>
        <div className="grid lg:grid-cols-12 gap-5 lg:gap-8 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow light>{t.eyebrow}</Eyebrow>
            <h2 id="how-title" className="font-serif mt-4 lg:mt-5 text-[32px] sm:text-[38px] lg:text-[42px] leading-[1.15] text-black text-balance">{t.title}</h2>
          </div>
          <p className="lg:col-span-4 lg:text-right text-[14px] leading-[1.5] text-[#5C5C5C] lg:pb-1.5">
            {t.sub1}<br className="hidden lg:block" /> {t.sub2}
          </p>
        </div>

        {/* Player */}
        <div
          ref={wrapRef}
          tabIndex={0}
          onKeyDown={onKey}
          role="region"
          aria-label={`${t.videoName}, ${fmt(TOTAL)}`}
          className={`mt-8 lg:mt-9 overflow-hidden bg-black ${fs ? 'flex flex-col h-full rounded-none' : 'rounded-[18px] lg:rounded-[24px]'}`}
        >
          <div className={`relative bg-[#F3EFE9] flex items-center justify-center ${fs ? 'flex-1 p-0 bg-black' : 'px-3 py-12 sm:px-10 sm:py-14 lg:py-[52px]'}`}>
            {/* label pill */}
            {!fs && (
              <span className="absolute top-3 left-3 sm:top-5 sm:left-5 z-10 inline-flex items-center gap-2 h-8 px-3.5 rounded-full bg-white text-[12.5px] text-black shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
                <TefiLogo variant="mark" title="" className="w-[15px] h-auto" />{label}
              </span>
            )}

            <div className={`relative w-full overflow-hidden ${fs ? 'h-full' : 'max-w-[864px] aspect-[864/496] rounded-[10px] sm:rounded-[14px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]'}`}>
              <video
                ref={videoRef}
                src={armed ? CHAPTERS[idx].src : undefined}
                poster={CHAPTERS[idx].poster}
                muted
                playsInline
                preload={armed ? 'auto' : 'none'}
                aria-label={`${t.videoName} — ${t.chapter} ${idx + 1}: ${t.chapters[idx].title}`}
                onClick={toggle}
                onLoadedMetadata={onLoadedMeta}
                onTimeUpdate={(e) => setTime(STARTS[idx] + e.currentTarget.currentTime)}
                onPlay={() => { setPlaying(true); setError(false); }}
                onPause={() => setPlaying(false)}
                onWaiting={() => setLoading(true)}
                onPlaying={() => setLoading(false)}
                onCanPlay={() => setLoading(false)}
                onError={() => { if (armed) { setError(true); setLoading(false); } }}
                onEnded={onEnded}
                className={`absolute inset-0 w-full h-full cursor-pointer ${fs ? 'object-contain' : 'object-cover'}`}
              />

              {/* big play */}
              {!playing && !error && (
                <button type="button" onClick={toggle} aria-label={t.play}
                  className="group absolute inset-0 m-auto w-[72px] h-[72px] sm:w-[100px] sm:h-[100px] rounded-full bg-black/90 text-white flex items-center justify-center transition-transform duration-300 ease-out hover:scale-105">
                  <span className="absolute inset-[5px] sm:inset-[7px] rounded-full border border-white/45" aria-hidden="true" />
                  <Play className="w-6 h-6 sm:w-8 sm:h-8 translate-x-[2px]" fill="currentColor" strokeWidth={0} />
                </button>
              )}

              {loading && playing && (
                <span className="absolute inset-0 m-auto w-9 h-9 rounded-full border-2 border-white/40 border-t-white animate-spin" aria-hidden="true" />
              )}

              {error && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/60 text-white text-[14px]">
                  <p>{t.error}</p>
                  <button type="button" onClick={() => { setError(false); videoRef.current?.load(); play(); }} className="h-9 px-4 rounded-full border border-white hover:bg-white/10">{t.retry}</button>
                </div>
              )}

              {cc && started && (
                <p className="absolute left-1/2 -translate-x-1/2 bottom-3 sm:bottom-5 w-[min(88%,620px)] text-center text-[13px] sm:text-[15px] leading-snug text-white bg-black/75 rounded-[8px] px-3 py-2" aria-live="polite">
                  {t.chapters[idx].caption}
                </p>
              )}
            </div>
          </div>

          {/* Control bar */}
          <div className="on-dark h-14 bg-black text-white flex items-center gap-3 sm:gap-5 px-3 sm:px-6">
            <button type="button" onClick={toggle} aria-label={playing ? t.pause : t.play} className="w-9 h-9 shrink-0 inline-flex items-center justify-center rounded-full hover:bg-white/10">
              {playing ? <Pause size={17} fill="currentColor" strokeWidth={0} /> : <Play size={17} fill="currentColor" strokeWidth={0} className="translate-x-[1px]" />}
            </button>
            <span className="text-[12.5px] tabular-nums whitespace-nowrap shrink-0">{fmt(time)} <span className="text-white/55">/ {fmt(TOTAL)}</span></span>

            <div
              ref={barRef}
              role="slider"
              tabIndex={0}
              aria-label={t.seek}
              aria-valuemin={0}
              aria-valuemax={Math.round(TOTAL)}
              aria-valuenow={Math.round(time)}
              aria-valuetext={`${fmt(time)} / ${fmt(TOTAL)}`}
              onPointerDown={onBarDown}
              onPointerMove={(e) => setHoverT(fromPointer(e.clientX))}
              onPointerLeave={() => setHoverT(null)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); seek(time + 5); }
                if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); seek(time - 5); }
              }}
              className="group relative flex-1 h-8 flex items-center cursor-pointer touch-none"
            >
              <div className="relative w-full h-[2px] bg-[#444444] rounded-full">
                {STARTS.slice(1).map((s) => (
                  <span key={s} className="absolute top-1/2 -translate-y-1/2 w-[2px] h-[6px] bg-black" style={{ left: `${(s / TOTAL) * 100}%` }} aria-hidden="true" />
                ))}
                <div className="absolute inset-y-0 left-0 bg-white rounded-full" style={{ width: `${pct}%` }} />
                <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-[14px] h-[14px] rounded-full bg-white shadow transition-transform duration-150 group-hover:scale-110" style={{ left: `${pct}%` }} aria-hidden="true" />
              </div>
              {hoverT != null && (
                <span className="hidden sm:block absolute -top-8 -translate-x-1/2 px-2 py-1 rounded-[6px] bg-white text-black text-[11px] tabular-nums pointer-events-none" style={{ left: `${(Math.min(Math.max(hoverT, 0), TOTAL) / TOTAL) * 100}%` }}>
                  {fmt(hoverT)}
                </span>
              )}
            </div>

            <button type="button" onClick={() => setCc((c) => !c)} aria-pressed={cc} aria-label={t.cc}
              className={`shrink-0 h-[22px] px-1.5 rounded-[4px] border text-[10px] font-medium tracking-wide transition-colors ${cc ? 'bg-white text-black border-white' : 'border-white/80 text-white hover:bg-white/10'}`}>CC</button>
            <button type="button" onClick={toggleFs} aria-label={fs ? t.exitFullscreen : t.fullscreen} className="w-9 h-9 shrink-0 inline-flex items-center justify-center rounded-full hover:bg-white/10">
              {fs ? <Minimize2 size={16} strokeWidth={1.7} /> : <Maximize2 size={16} strokeWidth={1.7} />}
            </button>
          </div>
        </div>

        {/* Chapters */}
        <ol data-chapters className="mt-4 flex lg:grid lg:grid-cols-4 gap-3 sm:gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-pl-5 sm:scroll-pl-10 lg:scroll-pl-0 -mx-5 px-5 sm:-mx-10 sm:px-10 lg:mx-0 lg:px-0 pb-1 lg:overflow-visible">
          {t.chapters.map((c, i) => {
            const active = i === idx;
            return (
              <li key={c.title} className="snap-start shrink-0 w-[78%] sm:w-[46%] lg:w-auto">
                <button
                  type="button"
                  onClick={() => { track('chapter_click', { index: i + 1 }); userPaused.current = false; seek(STARTS[i], { andPlay: true }); }}
                  aria-current={active ? 'true' : undefined}
                  className={`relative w-full h-[122px] text-left flex gap-3.5 p-3 rounded-[16px] bg-white overflow-hidden transition-[border-color,box-shadow] duration-200 ${active ? 'border-[1.5px] border-black' : 'border border-[#EEEEEE] hover:border-black/40 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]'}`}
                >
                  <img src={CHAPTERS[i].thumb} alt="" loading="lazy" className="w-[78px] h-[96px] shrink-0 object-cover rounded-[6px] border border-[#E3E3E3]" />
                  <span className="min-w-0 flex flex-col pt-0.5">
                    <span className="text-[11px] text-[#707070] tabular-nums">{fmt(STARTS[i])} · {t.chapter} {i + 1}</span>
                    <span className="mt-1.5 text-[15px] font-medium leading-[1.3] text-black">{c.title}</span>
                    <span className="mt-1 text-[12px] leading-[1.33] text-[#5C5C5C] line-clamp-2">{c.desc}</span>
                  </span>
                  {active && started && (
                    <span className="absolute left-0 bottom-0 h-[2px] bg-black transition-[width] duration-300 ease-linear" style={{ width: `${Math.min(Math.max(chapterProgress, 0), 1) * 100}%` }} aria-hidden="true" />
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}
