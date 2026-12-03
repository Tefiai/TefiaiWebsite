import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const ease = [0.16, 1, 0.3, 1];

// Quiet secondary action — an underlined line of tracked capitals, not a button.
export function TextLink({ children, to, onClick, light = false, className = '' }) {
  const navigate = useNavigate();
  const handle = () => {
    if (onClick) return onClick();
    if (to) navigate(to);
  };
  return (
    <button onClick={handle} className={`group inline-flex items-center gap-3 text-[11px] tracking-[0.22em] uppercase ${light ? 'text-[#FFFFFF]' : 'text-[#0E0E0E]'} ${className}`}>
      <span className={`pb-1.5 border-b transition-colors duration-300 ${light ? 'border-[#FFFFFF]/40 group-hover:border-[#FFFFFF]' : 'border-[#0E0E0E]/35 group-hover:border-[#0E0E0E]'}`}>{children}</span>
      <ArrowRight size={13} strokeWidth={1.25} className="-mt-1.5 transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
}

// Editorial caption under a film or photograph: number · hairline · line.
export function Caption({ n, children, light = false, className = '' }) {
  return (
    <p className={`mt-4 flex items-center gap-3 text-[10px] tracking-[0.24em] uppercase ${light ? 'text-[#FFFFFF]/50' : 'text-[#807A71]'} ${className}`}>
      {n && <span className={`shrink-0 whitespace-nowrap ${light ? 'text-[#FFFFFF]/80' : 'text-[#0E0E0E]'}`}>{n}</span>}
      <span className={`shrink-0 w-6 h-px ${light ? 'bg-[#FFFFFF]/30' : 'bg-[#0E0E0E]/25'}`} />
      <span>{children}</span>
    </p>
  );
}

export function Eyebrow({ children, light = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-[11px] tracking-[0.3em] uppercase ${light ? 'text-[#B5AC9F]' : 'text-[#6E6457]'} ${className}`}>
      <span className={`w-6 h-px ${light ? 'bg-[#B5AC9F]' : 'bg-[#6E6457]'}`} />
      {children}
    </span>
  );
}

export function SectionHeading({ eyebrow, title, sub, light = false, center = true, className = '' }) {
  return (
    <div className={`${center ? 'text-center mx-auto' : ''} max-w-2xl ${className}`}>
      {eyebrow && <div className="mb-4"><Eyebrow light={light}>{eyebrow}</Eyebrow></div>}
      <h2 className={`font-serif leading-[1.08] ${light ? 'text-white' : 'text-[#0E0E0E]'} text-[2rem] sm:text-[2.7rem]`}>{title}</h2>
      {sub && <p className={`mt-5 text-[15px] leading-[1.7] ${light ? 'text-white/55' : 'text-[#5E5A54]'}`}>{sub}</p>}
    </div>
  );
}

// Buttons — quiet luxury: near-square, small tracked capitals, no lift.
// `gold` is kept as a name for the on-dark button (now bone on black).
export function Btn({ children, to, onClick, variant = 'dark', className = '' }) {
  const navigate = useNavigate();
  const handle = () => {
    if (onClick) return onClick();
    if (to) navigate(to);
  };
  // Pill buttons, matching the home page (Dec 2026 web v4).
  const styles = {
    dark: 'bg-black text-white border border-black hover:bg-[#262626]',
    gold: 'bg-white text-black border border-white hover:bg-[#F3EFE9] hover:border-[#F3EFE9]',
    outline: 'border-[1.5px] border-black text-black hover:bg-black hover:text-white',
    light: 'bg-white text-black hover:bg-black hover:text-white border-[1.5px] border-black',
    ghostLight: 'border border-white text-white hover:bg-white/10',
  };
  return (
    <button
      onClick={handle}
      className={`inline-flex items-center justify-center gap-2 rounded-full text-[15px] font-medium h-[52px] px-8 whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.98] ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

// Animated reveal wrapper
export function Reveal({ children, delay = 0, y = 18, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 1.1, ease, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Conic-gradient progress ring used across dashboard / scores
export function ProgressRing({ value, label, sublabel, size = 132, light = true }) {
  const track = light ? 'rgba(255,255,255,0.10)' : 'rgba(14,14,14,0.10)';
  const valueColor = light ? '#FFFFFF' : '#0E0E0E';
  return (
    <div className="flex flex-col items-center">
      <div
        className="rounded-full grid place-items-center"
        style={{ width: size, height: size, background: `conic-gradient(#A89784 ${value * 3.6}deg, ${track} 0deg)` }}
      >
        <div
          className="rounded-full grid place-items-center"
          style={{ width: size - 22, height: size - 22, background: light ? '#161514' : '#FFFFFF' }}
        >
          <span className="font-serif text-[1.9rem]" style={{ color: valueColor }}>{value}%</span>
        </div>
      </div>
      {label && <p className={`mt-4 text-[12px] tracking-[0.14em] uppercase ${light ? 'text-white/75' : 'text-[#0E0E0E]'}`}>{label}</p>}
      {sublabel && <p className={`text-[11px] mt-1 ${light ? 'text-[#B5AC9F]' : 'text-[#6E6457]'}`}>{sublabel}</p>}
    </div>
  );
}
