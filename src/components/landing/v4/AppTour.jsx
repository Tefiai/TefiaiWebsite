import React from 'react';
import TefiLogoV2 from '@/components/brand/TefiLogoV2';
import ColorWheel from './ColorWheel';

/*
 * The picture inside the "How it works" player: a 90-second app tour drawn from the five app
 * screens in the laptop mockup v2. Everything on screen is a function of the clock `t`
 * (seconds), so scrubbing always lands on the right frame. Coordinates are mockup pixels
 * on a 1094×520 stage, measured from its top centre; the parent scales the whole stage.
 */
export const STAGE = { w: 1094, h: 520 };
const SCREENS = ['ask', 'home', 'avatar', 'color', 'closet'];
const IMG_W = 300; // laid-out width of a phone; the rest is transform, so moves stay smooth

// The resting frame, exactly as in the mockup: [left, top, width, opacity]
const TRIO = {
  ask: [-406, 76, 232, 1], home: [-126, -7, 252, 1], avatar: [174, 76, 232, 1],
  color: [174, 76, 232, 0], closet: [-406, 76, 232, 0],
};
// Which phone leads, and when it starts to scroll down.
const LEADS = [
  { from: 4, to: 14, screen: 'ask', scroll: 6.5 },
  { from: 14, to: 24, screen: 'home', scroll: 19 },
  { from: 24, to: 48, screen: 'color', scroll: 34 },
  { from: 48, to: 70, screen: 'avatar', scroll: 59 },
  { from: 70, to: 86, screen: 'closet', scroll: 77 },
];
const leadAt = (t) => LEADS.find((l) => t >= l.from && t < l.to) || null;

const SWATCHES = ['#AB8E5F', '#AA5B38', '#64252F', '#717B5C', '#EFE9E2', '#BE9B4B', '#473129', '#395959'];
const CARE = ['#EEC9DC', '#2754F2', '#BCC8D6'];
// Pieces cut from the app screens: [screen, x, y, w, h] in the screen's own 600×1302 pixels
const CROPS = {
  face: ['avatar', 218, 262, 135, 135],
  lookA: ['avatar', 145, 262, 280, 590],
  lookB: ['home', 88, 343, 140, 295],
  overshirt: ['closet', 60, 508, 226, 220],
  anorak: ['closet', 316, 508, 226, 220],
  skirt: ['closet', 60, 872, 226, 214],
  jeans: ['closet', 316, 872, 226, 214],
};
const COMBOS = [['overshirt', 'skirt'], ['anorak', 'jeans'], ['overshirt', 'jeans'], ['anorak', 'skirt']];

function Crop({ name, width, className = '' }) {
  const [screen, x, y, w, h] = CROPS[name];
  const s = width / w;
  return (
    <span
      className={`block bg-no-repeat ${className}`}
      style={{ width, height: h * s, backgroundImage: `url(/ui/app/${screen}.webp)`, backgroundSize: `${600 * s}px auto`, backgroundPosition: `${-x * s}px ${-y * s}px` }}
    />
  );
}

/* ── What happens beside the phone, chapter by chapter ─────────────────── */
function Chat({ t, from, user, reply }) {
  const typing = t >= from + 2.2 && t < from + 4;
  return (
    <div className="flex flex-col gap-3">
      {t >= from && <p className="tour-in self-end max-w-[330px] rounded-[16px] rounded-br-[4px] bg-black px-4 py-3 text-[15px] leading-[1.4] text-white">{user}</p>}
      {(typing || t >= from + 4) && (
        <div className="tour-in flex items-end gap-2.5">
          <TefiLogoV2 variant="mark" title="" className="mb-1 w-[26px] h-auto shrink-0" />
          <p className="max-w-[360px] rounded-[16px] rounded-bl-[4px] bg-white px-4 py-3 text-[15px] leading-[1.4]">
            {typing
              ? <span className="flex h-[21px] items-center gap-1">{[0, 1, 2].map((i) => <span key={i} className="tefi-dot h-1.5 w-1.5 rounded-full bg-black/60" />)}</span>
              : reply}
          </p>
        </div>
      )}
    </div>
  );
}

function Wheel({ t, color }) {
  // Steps once round the seasons and lands on Warm Autumn (index 1).
  const step = Math.min(12, Math.max(0, Math.floor((t - 25) / 0.55)));
  const sel = (1 + step) % 12;
  return (
    <div className="tour-in pointer-events-none w-[290px]">
      <ColorWheel sel={sel} onPick={() => {}} names={color.seasons.map((s) => s[0])} could={color.could} pill={color.pill} />
    </div>
  );
}

function Palette({ t, tour, season }) {
  return (
    <div className="tour-in">
      <p className="text-[13px] text-[#5C5C5C]">{tour.season}</p>
      <p className="mt-1 text-[26px] font-medium leading-[1.1] tracking-[-0.02em]">{season}</p>
      <ul className="mt-5 grid grid-cols-4 gap-2.5">
        {SWATCHES.map((c, i) => (
          <li key={c} className={t >= 35 + i * 0.45 ? 'tour-in' : 'opacity-0'}>
            <span className="block h-[52px] rounded-[14px] border border-black/5" style={{ background: c }} />
            <span className="mt-1.5 block text-[11.5px] text-[#5C5C5C]">{tour.swatches[i]}</span>
          </li>
        ))}
      </ul>
      <p className={`mt-4 flex items-center gap-2.5 text-[12.5px] text-[#5C5C5C] ${t >= 40.5 ? 'tour-in' : 'opacity-0'}`}>
        {tour.care}{CARE.map((c) => <span key={c} className="h-[18px] w-[18px] rounded-full" style={{ background: c }} />)}
      </p>
    </div>
  );
}

function Avatar({ t, tour }) {
  const pct = Math.round(97 * Math.min(1, Math.max(0, (t - 50.5) / 4)));
  const active = t >= 63 ? 1 : 0;
  return (
    <div>
      <div className="tour-in flex items-center gap-4">
        <Crop name="face" width={84} className="rounded-full" />
        <div className="flex-1">
          <p className="text-[26px] font-medium leading-none tracking-[-0.02em] tabular-nums">{tour.match.replace('97', String(pct))}</p>
          <span className="mt-3 block h-1.5 overflow-hidden rounded-full bg-black/10"><span className="block h-full rounded-full bg-[#63252F]" style={{ width: `${pct}%` }} /></span>
        </div>
      </div>
      <div className="mt-5 flex gap-3">
        {['lookA', 'lookB'].map((k, i) => (
          <span key={k} className={`overflow-hidden rounded-[16px] border-[1.5px] bg-[#EFE9E2] transition-colors duration-300 ${active === i ? 'border-black' : 'border-transparent'} ${t >= 57 + i ? 'tour-in' : 'opacity-0'}`}>
            <Crop name={k} width={104} />
          </span>
        ))}
      </div>
    </div>
  );
}

function Mix({ t, tour }) {
  const combo = COMBOS[Math.min(COMBOS.length - 1, Math.max(0, Math.floor((t - 72) / 3)))];
  const looks = Math.round(31 * Math.min(1, Math.max(0, (t - 72) / 11)));
  return (
    <div>
      <div className="tour-in flex items-center gap-3">
        {combo.map((k, i) => (
          <React.Fragment key={i}>
            {i === 1 && <span className="text-[24px] font-medium" aria-hidden="true">+</span>}
            <span key={k} className="tour-in overflow-hidden rounded-[18px] border border-[#E6E6E6] bg-[#F3EFE9]"><Crop name={k} width={170} /></span>
          </React.Fragment>
        ))}
      </div>
      <p className="tour-in mt-5 inline-flex h-11 items-center gap-2.5 rounded-full bg-black px-5 text-[14px] text-white tabular-nums">
        <TefiLogoV2 variant="mark" title="" className="w-[22px] h-auto" />{tour.looks.replace('31', String(looks))}
      </p>
    </div>
  );
}

export default function AppTour({ t, resting, compact, how, chat, color, chapter }) {
  const lead = resting ? null : leadAt(t);
  const place = (s) => {
    // On small screens the trio sits lower, so the "App demo" label clears the first phone.
    if (!lead) return compact ? [TRIO[s][0], TRIO[s][1] + 74, TRIO[s][2], TRIO[s][3]] : TRIO[s];
    const x = compact ? -150 : -372;
    if (s !== lead.screen) return [x, 60, 276, 0];
    return [x, t < lead.scroll ? 28 : STAGE.h - 651 - 24, IMG_W, 1];
  };

  return (
    <div className="absolute left-1/2 top-0 h-full w-0" aria-hidden="true">
      {SCREENS.map((s) => {
        const [x, y, w, o] = place(s);
        const scrolling = lead && s === lead.screen && t >= lead.scroll;
        return (
          <img
            key={s}
            src={`/ui/app/${s}.webp`}
            alt=""
            width="600"
            height="1302"
            draggable="false"
            className="absolute left-0 top-0 max-w-none select-none"
            style={{
              width: IMG_W, height: 'auto', transformOrigin: '0 0', opacity: o,
              transform: `translate(${x}px, ${y}px) scale(${w / IMG_W})`,
              transition: `transform ${scrolling ? '3.6s cubic-bezier(.45,0,.2,1)' : '.9s cubic-bezier(.16,1,.3,1)'}, opacity .5s ease`,
            }}
          />
        );
      })}

      {lead && !compact && (
        <div key={chapter} className="tour-in absolute left-[8px] top-0 flex h-full w-[460px] flex-col justify-center text-left text-black">
          <p className="text-[12px] text-[#5C5C5C]">{how.chapter} {chapter + 1}</p>
          <p className="mt-1.5 text-[34px] font-medium leading-[1.1] tracking-[-0.025em]">{how.chapters[chapter].title}</p>
          <p className="mt-2 text-[15px] text-[#5C5C5C]">{how.chapters[chapter].desc}</p>
          <div className="mt-6" key={lead.screen + (t >= 34 && t < 48 ? 'b' : '')}>
            {lead.screen === 'ask' && <Chat t={t} from={5} user={how.tour.ask[0]} reply={how.tour.ask[1]} />}
            {lead.screen === 'home' && <Chat t={t} from={15} user={chat.sample[0].content} reply={chat.sample[1].content} />}
            {lead.screen === 'color' && (t < 34 ? <Wheel t={t} color={color} /> : <Palette t={t} tour={how.tour} season={color.seasons[1][0].join(' ')} />)}
            {lead.screen === 'avatar' && <Avatar t={t} tour={how.tour} />}
            {lead.screen === 'closet' && <Mix t={t} tour={how.tour} />}
          </div>
        </div>
      )}
    </div>
  );
}
