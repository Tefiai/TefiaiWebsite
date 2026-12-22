import React from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '@/lib/LanguageContext';
import { useCopy } from '@/lib/siteCopy';
import { Lockup } from './SiteHeader';
import { Container } from './kit';

const linkCls = 'text-[13.5px] text-[#5C5C5C] hover:text-[#63252F] transition-colors duration-200';

export default function SiteFooter() {
  const { lang } = useLang();
  const t = useCopy(lang).footer;

  const renderLink = ([label, href]) => {
    if (href.startsWith('mailto:')) return <a href={href} className={linkCls}>{label}</a>;
    return <Link to={href} className={linkCls}>{label}</Link>;
  };

  return (
    <footer className="bg-white">
      <Container className="pt-14 lg:pt-16 pb-16">
        <div className="flex flex-wrap gap-10">
          <div className="flex-[1_1_360px]">
            <Link to="/" aria-label="Tefi home" className="block w-fit text-black">
              <Lockup size="footer" />
            </Link>
            <p className="mt-4 text-[11px] leading-[1.26] uppercase tracking-[0.25em] text-[#5C5C5C]">{t.tagline}</p>
          </div>
          <nav aria-label="Footer" className="flex-[2_1_560px] grid grid-cols-2 sm:flex sm:justify-between gap-x-6 gap-y-10">
            {t.cols.map((col) => (
              <div key={col.title} className="sm:min-w-[120px]">
                <h2 className="text-[13.5px] leading-[17px] font-medium text-black">{col.title}</h2>
                <ul className="mt-[9px] flex flex-col gap-[9px] text-[13.5px] leading-[17px]">
                  {col.links.map((l) => <li key={l[0]}>{renderLink(l)}</li>)}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
