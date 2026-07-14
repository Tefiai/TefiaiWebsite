import React from 'react';
import { motion } from 'framer-motion';
import { Eyebrow, Btn, ease } from './ui';
import ImageAnalysisOverlay from './ImageAnalysisOverlay';

// Reusable product-page hero. `title` may include a `highlight` for the gold italic line.
// Pass `video` (mp4 path) to show a playing product video instead of `image`.
export default function PageHero({
  eyebrow, title, highlight, sub, primary, secondary, image, video, labels, score, analysis = false,
}) {
  return (
    <section className="relative bg-[#F4EFE8] overflow-hidden pt-32 sm:pt-36 pb-16 sm:pb-20 px-6 sm:px-10">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 45% 40% at 82% 18%, rgba(168,135,74,0.10), transparent 70%)' }} />
      <div className="relative max-w-[1320px] mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          {eyebrow && <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-6"><Eyebrow>{eyebrow}</Eyebrow></motion.div>}
          <h1 className="font-serif text-[2.5rem] sm:text-[3.4rem] lg:text-[4rem] leading-[1.04] text-[#211C18]">
            <motion.span initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.1 }} className="block">{title}</motion.span>
            {highlight && <motion.span initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.24 }} className="block italic text-[#A8874A]">{highlight}</motion.span>}
          </h1>
          {sub && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.4 }} className="mt-7 max-w-[480px] text-[15px] sm:text-[16px] leading-[1.75] text-[#5A5249]">{sub}</motion.p>}
          {(primary || secondary) && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55 }} className="mt-9 flex flex-wrap items-center gap-4">
              {primary && <Btn to={primary.to} onClick={primary.onClick}>{primary.label}</Btn>}
              {secondary && <Btn variant="outline" to={secondary.to} onClick={secondary.onClick}>{secondary.label}</Btn>}
            </motion.div>
          )}
        </div>

        <motion.div initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease }} className="relative">
          <div className="relative rounded-[28px] overflow-hidden aspect-[4/5] max-w-[470px] mx-auto lg:ml-auto shadow-[0_40px_80px_-30px_rgba(33,28,24,0.4)]">
            {video
              ? <video src={video} poster={image} autoPlay muted loop playsInline className="w-full h-full object-cover" />
              : <img src={image} alt="" className="w-full h-full object-cover" />}
            {analysis && <ImageAnalysisOverlay labels={labels} score={score} />}
            {!analysis && <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(23,20,15,0.22), transparent 45%)' }} />}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
