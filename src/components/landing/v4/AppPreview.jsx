import React, { useState } from 'react';
import { useLang } from '@/lib/LanguageContext';
import { useCopy } from '@/lib/siteCopy';
import { Container, Section, Eyebrow, Accent, track } from './kit';
import { SEASONS, DEFAULT_SEASON } from './ColorWheel';

/*
 * "Inside the app" — what members will see, in four tabs. Real photography with the app's
 * own cards set on top in code, clearly labelled as a preview with sample content.
 * Brand names in the shop tab are product context, not partnerships.
 */
const PRODUCTS = [
  { img: '/ui/product-coat.jpg', brand: 'Max Mara', name: 'Wool-blend coat', price: '$1,290', match: 96 },
  { img: '/ui/product-shirt.jpg', brand: 'COS', name: 'Satin shirt', price: '$95', match: 93 },
  { img: '/ui/product-dress.jpg', brand: 'Massimo Dutti', name: 'Draped midi dress', price: '$149', match: 91 },
  { img: '/ui/product-trouser.jpg', brand: '& Other Stories', name: 'Wide-leg trousers', price: '$119', match: 94 },
];
const TRENDS = ['/ui/trend-ballet-c.jpg', '/ui/trend-wideleg-c.jpg', '/ui/trend-brown-c.jpg'];
const CHECK = <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7" /></svg>;

const Card = ({ className = '', children }) => (
  <div className={`absolute rounded-[18px] bg-white/95 backdrop-blur-md border border-white p-4 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.4)] ${className}`}>{children}</div>
);
const Label = ({ children }) => <p className="text-[11px] uppercase tracking-[0.2em] text-[#5C5C5C]">{children}</p>;

function Closet({ t }) {
  const bars = [92, 74, 66, 58, 40];
  return (
    <div className="absolute inset-0">
      <img src="/ui/cta-closet.jpg" alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover object-[50%_30%]" />
      <Card className="left-4 right-4 bottom-4 sm:left-auto sm:right-6 sm:bottom-6 sm:w-[300px]">
        <div className="flex items-center justify-between">
          <Label>{t.label}</Label>
          <span className="inline-flex items-center gap-1 text-[11.5px] text-[#63252F] font-medium">{CHECK}{t.done}</span>
        </div>
        <div className="mt-3 flex items-baseline gap-5">
          <p><span className="font-serif text-[34px] leading-none text-black">128</span> <span className="text-[12.5px] text-[#5C5C5C]">{t.pieces}</span></p>
          <p><span className="font-serif text-[34px] leading-none text-black">36</span> <span className="text-[12.5px] text-[#5C5C5C]">{t.outfits}</span></p>
        </div>
        <ul className="mt-3 space-y-1.5">
          {t.cats.map((c, i) => (
            <li key={c} className="flex items-center gap-3 text-[12px] text-black">
              <span className="w-[74px] shrink-0">{c}</span>
              <span className="flex-1 h-[5px] rounded-full bg-[#F3EFE9] overflow-hidden"><span className="block h-full rounded-full bg-black" style={{ width: `${bars[i]}%` }} /></span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function TryOn({ t }) {
  const s = SEASONS[DEFAULT_SEASON];
  return (
    <div className="absolute inset-0">
      <img src="/ui/tryon-1.jpg" alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover object-[50%_12%]" />
      <Card className="left-4 top-4 sm:left-6 sm:top-6 w-[230px]">
        <Label>{t.label}</Label>
        <p className="mt-1.5 text-[15px] font-medium text-black leading-snug">{t.look}</p>
        <div className="mt-3 flex items-center gap-2">
          <span className="w-[22px] h-[22px] rounded-full bg-[#63252F] text-white inline-flex items-center justify-center">{CHECK}</span>
          <span className="text-[13px] text-black">{t.fit}</span>
        </div>
      </Card>
      <Card className="right-4 bottom-4 sm:right-6 sm:bottom-6 w-[210px]">
        <Label>{t.palette}</Label>
        <div className="mt-2.5 grid grid-cols-4 gap-1">
          {s.inner.map((c) => <span key={c} className="h-6 rounded-[6px]" style={{ background: c }} />)}
        </div>
      </Card>
    </div>
  );
}

function Shop({ t }) {
  return (
    <div className="absolute inset-0 bg-[#F3EFE9] p-4 sm:p-6 flex flex-col">
      <Label>{t.label}</Label>
      <ul className="mt-3 grid grid-cols-2 gap-3 flex-1 min-h-0">
        {PRODUCTS.map((p, i) => (
          <li key={p.brand} className="relative rounded-[16px] overflow-hidden bg-white flex flex-col min-h-0">
            <div className="relative flex-1 min-h-0">
              <img src={p.img} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
              <span className="absolute top-2 left-2 inline-flex items-center h-6 px-2 rounded-full bg-white/95 text-[11px] text-black tabular">{p.match}% {t.match}</span>
            </div>
            <div className="p-2.5 sm:p-3">
              <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#5C5C5C] truncate">{p.brand}</p>
              <p className="mt-0.5 text-[13px] font-medium text-black truncate">{p.name}</p>
              <p className="mt-0.5 flex items-center justify-between gap-2 text-[12px]"><span className="text-[#63252F] truncate">{t.why[i]}</span><span className="text-black tabular shrink-0">{p.price}</span></p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Trends({ t }) {
  return (
    <div className="absolute inset-0 bg-black p-4 sm:p-6 flex flex-col on-dark">
      <p className="text-[11px] uppercase tracking-[0.2em] text-white/70">{t.label}</p>
      <ul className="mt-3 grid grid-cols-3 gap-3 flex-1 min-h-0">
        {t.items.map(([name, why], i) => (
          <li key={name} className="relative rounded-[16px] overflow-hidden min-h-0">
            <img src={TRENDS[i]} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 p-3 pt-12 bg-gradient-to-t from-black/80 to-transparent text-white">
              <p className="font-serif text-[20px] sm:text-[24px] leading-[1.05]">{name}</p>
              <p className="mt-1 text-[11.5px] text-white/80">{why}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const PANES = { closet: Closet, tryon: TryOn, shop: Shop, trends: Trends };

export default function AppPreview() {
  const { lang } = useLang();
  const t = useCopy(lang).app;
  const [active, setActive] = useState(0);
  const key = t.tabs[active].key;
  const Pane = PANES[key];

  const onKey = (e) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1;
    const n = (active + d + t.tabs.length) % t.tabs.length;
    setActive(n);
    document.getElementById(`app-tab-${n}`)?.focus();
  };

  return (
    <Section id="inside-the-app" labelledBy="app-title">
      <Container>
        <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-10 lg:gap-16 items-center">
          <div>
            <Eyebrow>{t.eyebrow}</Eyebrow>
            <h2 id="app-title" className="font-serif mt-4 text-[38px] sm:text-[46px] lg:text-[54px] leading-[1.02] text-black text-balance"><Accent text={t.title} /></h2>
            <p className="mt-4 max-w-[440px] text-[16px] leading-[1.6] text-[#5C5C5C]">{t.sub}</p>

            <div role="tablist" aria-label={t.eyebrow} aria-orientation="vertical" onKeyDown={onKey} className="mt-8 flex flex-col gap-2">
              {t.tabs.map((tab, i) => {
                const on = i === active;
                return (
                  <button
                    key={tab.key}
                    id={`app-tab-${i}`}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls="app-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => { setActive(i); track('app_tab', { tab: tab.key }); }}
                    className={`group text-left rounded-[16px] px-5 py-4 border transition-colors duration-200 ${on ? 'bg-[#F8F3EA] border-[#E6E6E6]' : 'bg-white border-transparent hover:bg-[#FBF8F3]'}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={`tabular text-[12px] ${on ? 'text-[#63252F]' : 'text-[#8A8A8A]'}`}>0{i + 1}</span>
                      <span className="text-[16px] font-medium text-black">{tab.title}</span>
                    </span>
                    <span className={`block pl-[30px] text-[13.5px] leading-[1.5] text-[#5C5C5C] overflow-hidden transition-[max-height,opacity,margin] duration-300 ${on ? 'max-h-12 opacity-100 mt-1' : 'max-h-0 opacity-0'}`}>{tab.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div id="app-panel" role="tabpanel" aria-labelledby={`app-tab-${active}`} className="relative aspect-[4/5] sm:aspect-[5/5] lg:aspect-[4/4.4] max-h-[640px] w-full rounded-[28px] overflow-hidden bg-[#F3EFE9]">
              <div key={key} className="absolute inset-0 tefi-fade"><Pane t={t[key]} /></div>
            </div>
            <p className="mt-3 text-center lg:text-right text-[12px] text-[#8A8A8A]">{t.preview}</p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
