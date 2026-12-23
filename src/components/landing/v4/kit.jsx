import React from 'react';
import { Link } from 'react-router-dom';
import { isExternal } from '@/lib/siteCopy';

/*
 * Tefi web kit — the primitives from the laptop mockup v2 (Dec 2026):
 * 1096px container, pill buttons, uppercase eyebrows, sections ruled by a 1px #EEEEEE line.
 */

export const Container = ({ className = '', children }) => (
  <div className={`mx-auto w-full max-w-[1208px] px-5 sm:px-10 lg:px-14 ${className}`}>{children}</div>
);

// Sections sit on white or ivory, ruled by a 1px #EEEEEE line. Desktop padding 80px (88 for the gift).
export function Section({ id, labelledBy, tone = 'white', pad = 'lg:py-20', className = '', children }) {
  const bg = tone === 'alt' ? 'bg-[#F8F3EA]' : 'bg-white';
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${bg} border-t border-[#EEEEEE] py-16 ${pad} scroll-mt-16 lg:scroll-mt-20 ${className}`}>
      {children}
    </section>
  );
}

// Headlines mark one phrase in the copy with *asterisks*. Outfit has no italic, so it stays upright.
export function Accent({ text }) {
  return String(text).split(/(\*[^*]+\*)/).filter(Boolean).map((p, i) =>
    p.startsWith('*') ? <em key={i} className="italic">{p.slice(1, -1)}</em> : <React.Fragment key={i}>{p}</React.Fragment>);
}

export const Eyebrow = ({ children, className = '', light = false }) => (
  <p className={`text-[12px] leading-[1.26] uppercase tracking-[0.3em] ${light ? 'text-[#8A8A8A]' : 'text-[#5C5C5C]'} ${className}`}>{children}</p>
);

// Analytics hook: forwards to a dataLayer if one is ever installed; harmless otherwise.
export function track(event, props = {}) {
  try { (window.dataLayer = window.dataLayer || []).push({ event, ...props }); } catch { /* ignore */ }
}

const VARIANTS = {
  primary: 'bg-black text-white hover:bg-[#262626] hover:text-white',
  secondary: 'bg-white text-black border-[1.5px] border-black hover:bg-black hover:text-white',
  inverted: 'bg-white text-black hover:bg-[#F3EFE9]',
  ghostDark: 'bg-transparent text-white border-[1.5px] border-white hover:bg-white/10 hover:text-white',
};
// [filled, outlined]: in the mockup the outline sits outside the pill, so outlined ones are 2px taller.
const SIZES = {
  sm: ['h-10 px-7 text-[13.5px]', 'h-[42px] px-7 text-[13.5px]'],
  lg: ['h-[52px] px-12 text-[15px]', 'h-[54px] px-12 text-[15px]'],
  card: ['h-[46px] px-6 text-[14px] w-full', 'h-12 px-6 text-[14px] w-full'],
};

// A pill that is a link (every CTA on this page navigates). Internal paths use the router.
export function Pill({ href, variant = 'primary', size = 'lg', className = '', onClick, children, ...rest }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap select-none transition-[background-color,color,border-color,transform] duration-200 ease-out active:scale-[0.98] ${VARIANTS[variant]} ${SIZES[size][variant === 'secondary' || variant === 'ghostDark' ? 1 : 0]} ${className}`;
  if (isExternal(href) || href.startsWith('mailto:')) {
    return <a href={href} className={cls} onClick={onClick} {...rest}>{children}</a>;
  }
  return <Link to={href} className={cls} onClick={onClick} {...rest}>{children}</Link>;
}

export const Check = ({ className = '' }) => (
  <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 6.4 4.7 9 10 3" />
  </svg>
);
