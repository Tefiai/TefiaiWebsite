import React, { useCallback, useEffect, useRef, useState } from 'react';
import TefiLogoV2 from '@/components/brand/TefiLogoV2';
import { useLang } from '@/lib/LanguageContext';
import { useCopy, CHAPTERS, TOUR_TOTAL } from '@/lib/siteCopy';
import AppTour, { STAGE } from './AppTour';
import { Container, Section, Eyebrow, Accent, track } from './kit';

/*
 * 2 · "How it works" (laptop mockup v2): the 90-second app tour in a video-style player, with
 * four chapters. There is no video file yet: AppTour draws the picture from the app screens and
 * this component is the clock and the controls. At rest it shows the mockup's frame, paused
 * at 0:12; the first play starts from 0:00. When a real film exists, replace AppTour with a <video>.
 */
const REST_AT = 12;
const fmt = (s) => { const t = Math.max(0, Math.floor(s)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
const chapterAt = (s) => CHAPTERS.reduce((c, ch, i) => (s >= ch.start ? i : c), 0);
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

const Icon = ({ size, children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const PlayIcon = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l14 8-14 8z" /></svg>;
const PauseIcon = ({ size }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z" /></svg>;
// Icon-sized in the layout (as in the mockup) with a finger-sized hit area around it.
const barBtn = "relative shrink-0 inline-flex items-center justify-center before:absolute before:-inset-3 before:content-['']";

export default function HowItWorks() {
  const { lang } = useLang();
  const copy = useCopy(lang);
  const t = copy.how;

  const wrapRef = useRef(null);
  const stageRef = useRef(null);
  const barRef = useRef(null);
  const [time, setTime] = useState(REST_AT);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false); // false = the mockup's resting frame
  const [cc, setCc] = useState(false);
  const [fs, setFs] = useState(false);
  const [hoverT, setHoverT] = useState(null);
  const [box, setBox] = useState({ w: STAGE.w, h: STAGE.h });

  const play = useCallback((from) => {
    setTime((s) => (from != null ? from : !started || s >= TOUR_TOTAL ? 0 : s));
    setStarted(true);
    setPlaying(true);
  }, [started]);
  const toggle = useCallback(() => {
    if (playing) setPlaying(false);
    else { track('video_play'); play(); }
  }, [playing, play]);
  const seek = useCallback((s) => { setStarted(true); setTime(clamp(s, 0, TOUR_TOTAL)); }, []);

  // The clock
  useEffect(() => {
    if (!playing) return undefined;
    let last = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      const d = Math.min(now - last, 500) / 1000; // a throttled tab pauses rather than jumps
      last = now;
      setTime((s) => Math.min(s + d, TOUR_TOTAL));
    }, 80);
    return () => clearInterval(id);
  }, [playing]);
  useEffect(() => { if (playing && time >= TOUR_TOTAL) setPlaying(false); }, [playing, time]);

  // Off screen → pause
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !playing) return undefined;
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting && !document.fullscreenElement) setPlaying(false); });
    io.observe(el);
    return () => io.disconnect();
  }, [playing]);

  // The stage is drawn at the mockup's size and scaled to fit
  useEffect(() => {
    const el = stageRef.current;
    const ro = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const compact = box.w < 700;
  const scale = fs ? Math.min(box.w / (compact ? 420 : STAGE.w), box.h / STAGE.h) : compact ? 0.68 : Math.min(1, box.w / STAGE.w);

  useEffect(() => {
    const on = () => setFs(document.fullscreenElement === wrapRef.current);
    document.addEventListener('fullscreenchange', on);
    return () => document.removeEventListener('fullscreenchange', on);
  }, []);
  const toggleFs = () => {
    const el = wrapRef.current;
    if (document.fullscreenElement) document.exitFullscreen?.();
    else (el.requestFullscreen || el.webkitRequestFullscreen)?.call(el);
  };

  // Scrubber: click, drag, arrow keys (±5 s)
  const fromPointer = (x) => {
    const r = barRef.current.getBoundingClientRect();
    return clamp((x - r.left) / r.width, 0, 1) * TOUR_TOTAL;
  };
  const onBarDown = (e) => {
    e.preventDefault();
    seek(fromPointer(e.clientX));
    const move = (ev) => seek(fromPointer(ev.clientX));
    const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  const onKey = (e) => {
    const k = e.key.toLowerCase();
    if (k === 'k' || (k === ' ' && e.target === wrapRef.current)) { e.preventDefault(); toggle(); }
    else if (k === 'arrowright') { e.preventDefault(); seek(time + 5); }
    else if (k === 'arrowleft') { e.preventDefault(); seek(time - 5); }
    else if (k === 'f') { e.preventDefault(); toggleFs(); }
    else if (k === 'c') { e.preventDefault(); setCc((c) => !c); }
  };

  const idx = chapterAt(time);
  const pct = (time / TOUR_TOTAL) * 100;

  return (
    <Section id="how-it-works" labelledBy="how-title" tone="alt">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <div>
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h2 id="how-title" className="font-serif mt-4 text-[32px] sm:text-[38px] lg:text-[42px] leading-[1.15] text-black text-balance"><Accent text={t.title} /></h2>
          </div>
          <p className="lg:text-right text-[14px] leading-[1.7] text-[#5C5C5C]">
            {t.sub1}<br className="hidden lg:block" /> {t.sub2}
          </p>
        </div>

        {/* Player */}
        <div
          ref={wrapRef}
          tabIndex={0}
          onKeyDown={onKey}
          role="region"
          aria-label={`${t.videoName}, ${fmt(TOUR_TOTAL)}`}
          className={`mt-8 lg:mt-9 overflow-hidden bg-black ${fs ? 'flex h-full flex-col' : 'rounded-[18px] lg:rounded-[24px] border border-[#E6E6E6]'}`}
        >
          <div
            ref={stageRef}
            onClick={toggle}
            className={`relative cursor-pointer overflow-hidden bg-[#F3EFE9] ${fs ? 'flex-1' : ''}`}
            style={fs ? undefined : { height: STAGE.h * scale }}
          >
            <div className="absolute left-1/2 top-1/2 origin-center" style={{ width: STAGE.w, height: STAGE.h, transform: `translate(-50%, -50%) scale(${scale})` }}>
              <AppTour t={time} resting={!started} compact={compact} how={t} chat={copy.chat} color={copy.color} chapter={idx} />
            </div>

            <span className={`absolute left-3 top-3 z-10 inline-flex h-8 items-center gap-2 rounded-full bg-white px-3.5 text-[12.5px] text-black transition-opacity duration-300 sm:left-6 sm:top-[22px] ${compact && started ? 'opacity-0' : ''}`}>
              <TefiLogoV2 variant="mark" title="" className="w-5 h-auto" />{t.label} · {fmt(TOUR_TOTAL)}
            </span>

            {!playing && (
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); toggle(); }}
                aria-label={t.play}
                className="absolute left-1/2 top-1/2 z-10 -ml-9 -mt-9 inline-flex h-[72px] w-[72px] items-center justify-center rounded-full border-[3px] border-white bg-black text-white transition-transform duration-300 ease-out hover:scale-105 sm:-ml-[50px] sm:-mt-[50px] sm:h-[100px] sm:w-[100px]"
              >
                <PlayIcon size={34} />
              </button>
            )}

            {cc && started && (
              <p className="absolute bottom-3 left-1/2 z-10 w-[min(88%,620px)] -translate-x-1/2 rounded-[8px] bg-black/80 px-3 py-2 text-center text-[13px] leading-snug text-white sm:bottom-5 sm:text-[15px]" aria-live="polite">
                {t.chapters[idx].caption}
              </p>
            )}
          </div>

          {/* Control bar */}
          <div className="on-dark flex h-14 items-center gap-3.5 bg-black px-4 text-white sm:gap-[18px] sm:px-6">
            <button type="button" onClick={toggle} aria-label={playing ? t.pause : t.play} className={barBtn}>
              {playing ? <PauseIcon size={16} /> : <PlayIcon size={16} />}
            </button>
            <span className="min-w-[55px] shrink-0 whitespace-nowrap text-[12.5px]">{fmt(time)} / {fmt(TOUR_TOTAL)}</span>

            <div
              ref={barRef}
              role="slider"
              tabIndex={0}
              aria-label={t.seek}
              aria-valuemin={0}
              aria-valuemax={TOUR_TOTAL}
              aria-valuenow={Math.round(time)}
              aria-valuetext={`${fmt(time)} / ${fmt(TOUR_TOTAL)}`}
              onPointerDown={onBarDown}
              onPointerMove={(e) => setHoverT(fromPointer(e.clientX))}
              onPointerLeave={() => setHoverT(null)}
              className="group relative flex h-8 min-w-0 flex-1 cursor-pointer touch-none items-center"
            >
              <div className="relative h-[2px] w-full bg-[#444444]">
                <div className="absolute inset-y-0 left-0 bg-white" style={{ width: `${pct}%` }} />
                <span className="absolute top-1/2 h-[14px] w-[14px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white transition-transform duration-150 group-hover:scale-110" style={{ left: `${pct}%` }} aria-hidden="true" />
              </div>
              {hoverT != null && (
                <span className="pointer-events-none absolute -top-8 hidden -translate-x-1/2 rounded-[6px] bg-white px-2 py-1 text-[11px] text-black sm:block" style={{ left: `${(hoverT / TOUR_TOTAL) * 100}%` }}>{fmt(hoverT)}</span>
              )}
            </div>

            <button type="button" onClick={() => setCc((c) => !c)} aria-pressed={cc} aria-label={t.cc}
              className={`${barBtn} h-[17px] w-[25px] rounded-[4px] border border-white text-[10px] font-medium leading-none transition-colors ${cc ? 'bg-white text-black' : 'text-white'}`}>CC</button>
            {/* In the mockup, but the tour has no soundtrack yet, so it says so instead of pretending. */}
            <button type="button" aria-disabled="true" aria-label={t.noSound} title={t.noSound} className={`${barBtn} hidden cursor-default sm:inline-flex`}>
              <Icon size={18}><path d="M4 9h4l5-4v14l-5-4H4zM17 9a4 4 0 0 1 0 6" /></Icon>
            </button>
            <button type="button" onClick={toggleFs} aria-label={fs ? t.exitFullscreen : t.fullscreen} className={barBtn}>
              <Icon size={16}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></Icon>
            </button>
          </div>
        </div>

        {/* Chapters */}
        <ol className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.chapters.map((c, i) => (
            <li key={c.title}>
              <button
                type="button"
                onClick={() => { track('chapter_click', { index: i + 1 }); play(CHAPTERS[i].start); }}
                aria-current={i === idx ? 'true' : undefined}
                className={`flex h-full w-full items-center gap-3.5 rounded-[16px] border bg-white p-3 text-left transition-[border-color] duration-200 ${i === idx ? 'border-black' : 'border-[#EEEEEE] hover:border-black/40'}`}
              >
                <span className="h-[98px] w-[68px] min-w-0 overflow-hidden rounded-[6px] border border-[#E3E3E3]">
                  <img src={CHAPTERS[i].screen} alt="" width="600" height="1302" className="block h-auto w-full" />
                </span>
                <span className="flex min-w-0 flex-col gap-[3px]">
                  <span className="text-[11px] leading-[1.26] text-[#8A8A8A]">{fmt(CHAPTERS[i].start)} · {t.chapter} {i + 1}</span>
                  <span className="text-[15px] font-medium leading-[1.26] text-black">{c.title}</span>
                  <span className="text-[12px] leading-[1.33] text-[#5C5C5C]">{c.desc}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
