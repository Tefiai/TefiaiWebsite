import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';
import { useCopy, signupHref } from '@/lib/siteCopy';
import { createWaitlistSignup, buildSignupPayload, getWaitlistCount } from '@/lib/signupUtils';
import ColorWheel, { DEFAULT_SEASON } from './ColorWheel';
import { Container, Section, Accent, track } from './kit';

/*
 * 3 · Free color analysis (mockup v2, Dec 2026): "Unlock your colors." The black unlock
 * button starts the selfie analysis (/onboarding); the waitlist form saves a spot for
 * launch (the working Base44 WaitlistSignup write, email only). Right: the interactive
 * 12-season wheel, auto-rotating every 2.6 s until the visitor touches it.
 */

const STORE_KEY = 'tefi_waitlist';
const SHOW_COUNT_FROM = 100; // below this a number is not social proof, so the row hides
// The mockup's "[1,284]" is a placeholder: it shows on the local dev server only, never on a deployed build.
const LOCAL_PLACEHOLDER = import.meta.env.DEV ? '[1,284]' : null;
const ROTATE_MS = 2600;
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const LockOpen = ({ size = 14, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 7.75-1.4" />
  </svg>
);
const CheckIcon = ({ size = 12, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
    <path d="M5 12.5 10 17.5 19 7" />
  </svg>
);
const Chevron = ({ dir }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={dir === 'left' ? 'M15 5 8 12l7 7' : 'M9 5l7 7-7 7'} />
  </svg>
);

/* ── Waitlist ─────────────────────────────────────────────────────────── */
function Waitlist({ t, lang }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(() => {
    try { return localStorage.getItem(STORE_KEY) === '1'; } catch { return false; }
  });

  const submit = async (e) => {
    e.preventDefault();
    const clean = email.trim().toLowerCase();
    if (!isEmail(clean)) { setError(t.wlInvalid); return; }
    setBusy(true); setError('');
    track('waitlist_submit', { source: 'color-analysis' });
    try {
      await createWaitlistSignup(buildSignupPayload({ email: clean, tags: 'waitlist:color-analysis' }, lang, 'other'));
      finish();
    } catch (err) {
      // Already on the list counts as success; anything else lets them retry.
      if (/\((409|422)\)/.test(String(err?.message))) { finish(); return; }
      track('waitlist_error', { error: String(err?.message || 'unknown') });
      setError(t.wlError);
      setBusy(false);
    }
  };
  const finish = () => {
    try { localStorage.setItem(STORE_KEY, '1'); } catch { /* private mode */ }
    track('waitlist_success', {});
    setDone(true);
    setBusy(false);
  };

  if (done) {
    return (
      <div role="status" className="mt-8 max-w-[500px] flex items-center gap-3.5 rounded-[20px] bg-[#63252F] text-white px-6 py-5">
        <span className="shrink-0 w-9 h-9 rounded-full bg-white text-[#63252F] inline-flex items-center justify-center"><CheckIcon size={16} /></span>
        <span>
          <span className="block text-[16px] font-semibold leading-snug">{t.wlDoneTitle}</span>
          <span className="block mt-1 text-[13px] text-[#E6D3D6]">{t.wlDoneSub}</span>
        </span>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="mt-6 max-w-[500px]">
      <label htmlFor="wl-email" className="block mb-2 text-[13px] leading-[1.26] font-medium text-black">{t.wlLabel}</label>
      <div className="flex flex-col gap-2.5 min-[760px]:flex-row min-[760px]:gap-0 min-[760px]:items-center min-[760px]:h-[58px] min-[760px]:rounded-full min-[760px]:border-[1.5px] min-[760px]:border-black min-[760px]:bg-white min-[760px]:pl-[22px] min-[760px]:pr-1.5 min-[760px]:focus-within:outline min-[760px]:focus-within:outline-2 min-[760px]:focus-within:outline-offset-2 min-[760px]:focus-within:outline-black">
        <input
          id="wl-email"
          type="email"
          name="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder={t.wlPlaceholder}
          value={email}
          disabled={busy}
          onChange={(e) => { setEmail(e.target.value); if (error) setError(''); }}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? 'wl-error' : undefined}
          className="h-[52px] px-[22px] rounded-full border-[1.5px] border-black bg-white min-[760px]:h-full min-[760px]:flex-1 min-[760px]:min-w-0 min-[760px]:px-0 min-[760px]:border-0 min-[760px]:rounded-none min-[760px]:bg-transparent text-[15px] text-black placeholder:text-[#8A8A8A] outline-none min-[760px]:focus-visible:outline-none disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={busy}
          className="relative shrink-0 h-[52px] min-[760px]:h-11 px-6 rounded-full bg-[#63252F] text-white text-[15px] font-medium transition-colors hover:bg-[#511E27] disabled:cursor-wait"
        >
          <span className={busy ? 'invisible' : ''}>{t.wlButton}</span>
          {busy && (
            <span className="absolute inset-0 flex items-center justify-center" role="status" aria-label={t.wlSending}>
              <span className="w-5 h-5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
            </span>
          )}
        </button>
      </div>
      {error && <p id="wl-error" className="mt-2 text-[13px] text-[#B3261E]">{error}</p>}
    </form>
  );
}

function SocialProof({ t }) {
  const [n, setN] = useState(null);
  useEffect(() => {
    let alive = true;
    getWaitlistCount().then((c) => { if (alive && typeof c === 'number') setN(c); });
    return () => { alive = false; };
  }, []);
  const count = n != null && n >= SHOW_COUNT_FROM ? n.toLocaleString('en-US') : LOCAL_PLACEHOLDER;
  if (!count) return null;
  const [strong, rest] = t.proof(count);
  return (
    <div className="mt-[18px] flex items-center gap-3">
      <span className="flex" aria-hidden="true">
        {['#D5C4A1', '#C08A2E', '#8B4022', '#5C1B3B'].map((c, i) => (
          <span key={c} className={`w-8 h-8 rounded-full border-2 border-white ${i ? '-ml-[9px]' : ''}`} style={{ background: c }} />
        ))}
      </span>
      <p className="text-[13px] leading-[1.26] text-[#5C5C5C]"><strong className="font-semibold text-black">{strong}</strong>{rest}</p>
    </div>
  );
}

/* ── Section ──────────────────────────────────────────────────────────── */
export default function ColorAnalysis() {
  const { lang } = useLang();
  const t = useCopy(lang).color;
  const names = t.seasons.map((s) => s[0]);

  const [sel, setSel] = useState(DEFAULT_SEASON);
  const [touched, setTouched] = useState(false); // first interaction stops auto-rotation for good
  const wheelRef = useRef(null);

  // Auto-rotate only while the wheel is on screen and the tab is visible.
  useEffect(() => {
    if (touched || reduceMotion()) return undefined;
    const el = wheelRef.current;
    let inView = false;
    let timer = null;
    const sync = () => {
      const run = inView && document.visibilityState === 'visible';
      if (run && !timer) timer = setInterval(() => setSel((i) => (i + 1) % 12), ROTATE_MS);
      if (!run && timer) { clearInterval(timer); timer = null; }
    };
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }, { threshold: 0.25 });
    if (el) io.observe(el);
    document.addEventListener('visibilitychange', sync);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', sync); if (timer) clearInterval(timer); };
  }, [touched]);

  const touchedRef = useRef(false);
  const pick = useCallback((i, method) => {
    const n = ((i % 12) + 12) % 12;
    setSel(n);
    if (!touchedRef.current) {
      touchedRef.current = true;
      setTouched(true);
      track('season_explore', { method, season: t.seasons[n][0].join(' ') });
    }
  }, [t.seasons]);
  const step = (d) => pick(sel + d, 'arrow');
  const onArrowKey = (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  };

  const [[w1, w2], caption] = t.seasons[sel];

  return (
    <Section id="color-analysis" labelledBy="color-title" pad="lg:py-[88px]">
      <Container>
        <div className="flex flex-wrap items-center gap-14">
          {/* Left: the offer */}
          <div className="flex-[1_1_440px] min-w-0">
            <span className="inline-flex items-center gap-2 h-8 px-3.5 rounded-full bg-[#F6ECEE] text-[#63252F] text-[12px] font-semibold uppercase tracking-[0.08em]">
              <LockOpen size={14} />{t.badge}
            </span>
            <h2 id="color-title" className="font-serif mt-5 text-[36px] min-[760px]:text-[52px] leading-[1.06] text-black"><Accent text={t.title} /></h2>
            <p className="mt-5 max-w-[470px] text-[17px] leading-[1.6] text-[#5C5C5C]">{t.body}</p>

            <ul className="mt-7 max-w-[500px] grid grid-cols-1 min-[760px]:grid-cols-2 gap-2.5">
              {t.perks.map((p) => (
                <li key={p} className="flex items-center gap-2.5 rounded-[14px] bg-[#F8F3EA] border border-[#EEEEEE] px-3.5 py-3 text-[14px] font-medium text-black">
                  <span className="shrink-0 w-[22px] h-[22px] rounded-full bg-[#63252F] text-white inline-flex items-center justify-center"><CheckIcon size={12} /></span>
                  {p}
                </li>
              ))}
            </ul>

            <Link
              to={signupHref('color-analysis', { intent: 'color-analysis' })}
              onClick={() => track('unlock_colors_click', { source: 'color-analysis' })}
              className="mt-7 inline-flex items-center justify-center gap-2.5 h-[58px] px-[30px] w-full min-[760px]:w-auto rounded-full bg-black text-white text-[16px] font-medium shadow-[0_10px_24px_rgba(99,37,47,0.28)] transition-[background-color,transform] duration-200 hover:bg-[#262626] hover:text-white active:scale-[0.98]"
            >
              <LockOpen size={18} />{t.cta}
            </Link>

            <Waitlist t={t} lang={lang} />
            <SocialProof t={t} />
            <p className="mt-3.5 text-[13px] leading-[1.26] text-[#707070]">{t.reassure.join(' · ')}</p>
          </div>

          {/* Right: the wheel */}
          <div ref={wheelRef} className="flex-[1_1_420px] min-w-0 flex flex-col items-center gap-[18px]">
            <div className="w-full max-w-[340px] min-[760px]:max-w-[480px]">
              <ColorWheel sel={sel} onPick={pick} names={names} could={t.could} pill={t.pill} live={touched} />
            </div>
            <div className="flex items-center justify-center gap-3.5 w-full">
              <button type="button" onClick={() => step(-1)} onKeyDown={onArrowKey} aria-label={t.prev}
                className="shrink-0 w-10 h-10 rounded-full border-[1.5px] border-black bg-white text-black inline-flex items-center justify-center transition-colors hover:bg-black hover:text-white">
                <Chevron dir="left" />
              </button>
              <p className="min-w-0 min-[760px]:min-w-[250px] text-center text-[14px] leading-[1.26] text-[#5C5C5C]">
                <span className="font-semibold text-black">{w1} {w2}</span> · {caption}
              </p>
              <button type="button" onClick={() => step(1)} onKeyDown={onArrowKey} aria-label={t.next}
                className="shrink-0 w-10 h-10 rounded-full border-[1.5px] border-black bg-white text-black inline-flex items-center justify-center transition-colors hover:bg-black hover:text-white">
                <Chevron dir="right" />
              </button>
            </div>
            <p className="text-[12.5px] leading-[1.26] text-[#707070] text-center">{t.explore}</p>
          </div>
        </div>
      </Container>
    </Section>
  );
}

