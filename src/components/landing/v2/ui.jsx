import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export const ease = [0.16, 1, 0.3, 1];

export function Eyebrow({ children, light = false, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-[11px] tracking-[0.3em] uppercase ${light ? 'text-[#B89A6B]' : 'text-[#A8874A]'} ${className}`}>
      <span className={`w-6 h-px ${light ? 'bg-[#B89A6B]' : 'bg-[#A8874A]'}`} />
      {children}
    </span>
  );
}

export function SectionHeading({ eyebrow, title, sub, light = false, center = true, className = '' }) {
  return (
    <div className={`${center ? 'text-center mx-auto' : ''} max-w-2xl ${className}`}>
      {eyebrow && <div className="mb-4"><Eyebrow light={light}>{eyebrow}</Eyebrow></div>}
      <h2 className={`font-serif leading-[1.08] ${light ? 'text-white' : 'text-[#211C18]'} text-[2rem] sm:text-[2.7rem]`}>{title}</h2>
      {sub && <p className={`mt-5 text-[15px] leading-[1.7] ${light ? 'text-white/55' : 'text-[#5A5249]'}`}>{sub}</p>}
    </div>
  );
}

// Primary / secondary luxury buttons
export function Btn({ children, to, onClick, variant = 'dark', className = '' }) {
  const navigate = useNavigate();
  const handle = () => {
    if (onClick) return onClick();
    if (to) navigate(to);
  };
  const styles = {
    dark: 'bg-[#211C18] text-white hover:bg-[#3a322a]',
    gold: 'bg-[#A8874A] text-[#17140F] hover:bg-[#c0a063] font-semibold',
    outline: 'border border-[#211C18]/30 text-[#211C18] hover:bg-[#211C18] hover:text-white',
    light: 'bg-white text-[#211C18] hover:bg-[#211C18] hover:text-white border border-[#211C18]/10',
    ghostLight: 'border border-white/30 text-white hover:bg-white hover:text-[#211C18]',
  };
  return (
    <button
      onClick={handle}
      className={`inline-flex items-center justify-center rounded-full text-[12px] tracking-[0.12em] uppercase font-medium px-7 py-3.5 transition-all duration-200 hover:-translate-y-0.5 ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

// Animated reveal wrapper
export function Reveal({ children, delay = 0, y = 28, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Conic-gradient progress ring used across dashboard / scores
export function ProgressRing({ value, label, sublabel, size = 132, light = true }) {
  const track = light ? 'rgba(255,255,255,0.10)' : 'rgba(33,28,24,0.10)';
  const valueColor = light ? '#FFFFFF' : '#211C18';
  return (
    <div className="flex flex-col items-center">
      <div
        className="rounded-full grid place-items-center"
        style={{ width: size, height: size, background: `conic-gradient(#A8874A ${value * 3.6}deg, ${track} 0deg)` }}
      >
        <div
          className="rounded-full grid place-items-center"
          style={{ width: size - 22, height: size - 22, background: light ? '#1B1812' : '#FFFFFF' }}
        >
          <span className="font-serif text-[1.9rem]" style={{ color: valueColor }}>{value}%</span>
        </div>
      </div>
      {label && <p className={`mt-4 text-[12px] tracking-[0.14em] uppercase ${light ? 'text-white/75' : 'text-[#211C18]'}`}>{label}</p>}
      {sublabel && <p className={`text-[11px] mt-1 ${light ? 'text-[#B89A6B]' : 'text-[#A8874A]'}`}>{sublabel}</p>}
    </div>
  );
}
