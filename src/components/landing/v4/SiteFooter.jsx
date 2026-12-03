import React from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';
import { useCopy, signupHref, loginHref } from '@/lib/siteCopy';
import { Lockup, useSectionNav } from './SiteHeader';
import { Container } from './kit';

const linkCls = 'text-[13.5px] leading-[28px] text-[#5C5C5C] hover:text-black hover:underline underline-offset-4 transition-colors duration-200';

export default function SiteFooter() {
  const { lang, setLang } = useLang();
  const t = useCopy(lang).footer;
  const go = useSectionNav();

  const renderLink = ([label, href]) => {
    if (href === 'LOGIN') return <Link to={loginHref('footer')} className={linkCls}>{label}</Link>;
    if (href === 'SIGNUP') return <Link to={signupHref('footer')} className={linkCls}>{label}</Link>;
    if (href.startsWith('mailto:')) return <a href={href} className={linkCls}>{label}</a>;
    if (href.startsWith('/#')) return <a href={href} onClick={go(href.slice(2))} className={linkCls}>{label}</a>;
    return <Link to={href} className={linkCls}>{label}</Link>;
  };

  return (
    <footer className="bg-white border-t border-[#EEEEEE]">
      <Container className="pt-14 lg:pt-16 pb-10">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-2 lg:col-span-5">
            <Link to="/" aria-label="Tefi home" className="inline-block text-black">
              <Lockup markClass="h-[19px]" wordClass="h-[10.5px]" />
            </Link>
            <p className="mt-5 text-[11px] uppercase tracking-[0.25em] text-[#5C5C5C]">{t.tagline}</p>
          </div>
          <nav aria-label="Footer" className="col-span-2 lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-10">
            {t.cols.map((col) => (
              <div key={col.title}>
                <h2 className="text-[13.5px] font-medium text-black">{col.title}</h2>
                <ul className="mt-3">
                  {col.links.map((l) => <li key={l[0]}>{renderLink(l)}</li>)}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 pt-6 border-t border-[#EEEEEE] flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4 text-[12.5px] text-[#707070]">
          <p>© {new Date().getFullYear()} Tefi International, S.A. {t.rights}</p>
          <div className="flex items-center gap-1" role="group" aria-label={t.language}>
            {['en', 'es', 'pt'].map((l) => (
              <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l}
                className={`uppercase h-8 min-w-8 px-2 rounded-full transition-colors ${lang === l ? 'text-black font-medium' : 'hover:text-black'}`}>{l}</button>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
