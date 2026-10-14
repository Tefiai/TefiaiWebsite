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
    <button onClick={handle} className={`group inline-flex items-center gap-3 text-[11px] tracking-[0.22em] uppercase ${light ? 'text-[#F7F3EC]' : 'text-[#0E0E0E]'} ${className}`}>
      <span className={`pb-1.5 border-b transition-colors duration-300 ${light ? 'border-[#F7F3EC]/40 group-hover:border-[#F7F3EC]' : 'border-[#0E0E0E]/35 group-hover:border-[#0E0E0E]'}`}>{children}</span>
      <ArrowRight size={13} strokeWidth={1.25} className="-mt-1.5 transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
}

// Editorial caption under a film or photograph: number · hairline · line.
export function Caption({ n, children, light = false, className = '' }) {
  return (
    <p className={`mt-4 flex items-center gap-3 text-[10px] tracking-[0.24em] uppercase ${light ? 'text-[#F7F3EC]/50' : 'text-[#807A71]'} ${className}`}>
      {n && <span className={`shrink-0 whitespace-nowrap ${light ? 'text-[#F7F3EC]/80' : 'text-[#0E0E0E]'}`}>{n}</span>}
      <span className={`shrink-0 w-6 h-px ${light ? 'bg-[#F7F3EC]/30' : 'bg-[#0E0E0E]/25'}`} />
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
  const styles = {
    dark: 'bg-[#0E0E0E] text-[#F7F3EC] hover:bg-[#2E2D2A]',
    gold: 'bg-[#F7F3EC] text-[#0E0E0E] hover:bg-white',
    outline: 'border border-[#0E0E0E]/35 text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-[#F7F3EC] hover:border-[#0E0E0E]',
    light: 'bg-white text-[#0E0E0E] hover:bg-[#0E0E0E] hover:text-[#F7F3EC] border border-[#0E0E0E]/10',
    ghostLight: 'border border-[#F7F3EC]/40 text-[#F7F3EC] hover:bg-[#F7F3EC] hover:text-[#0E0E0E]',
  };
  return (
    <button
      onClick={handle}
      className={`inline-flex items-center justify-center rounded-[2px] text-[11px] tracking-[0.22em] uppercase font-medium px-8 py-4 transition-colors duration-300 ${styles[variant]} ${className}`}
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
