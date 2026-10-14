import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { Reveal, Btn } from './ui';
import { SCAN_STEPS } from '@/lib/mockData';

const copy = {
  en: { eyebrow: 'Closet Scanner · AI-First', title: 'Scan your closet. Let AI do the understanding.', sub: 'Tefi recognizes every piece, organizes your wardrobe, and builds real outfits from what you already own — understanding first, styling second.', cta: 'Scan My Closet' },
  es: { eyebrow: 'Escáner de Clóset · IA Primero', title: 'Escanea tu clóset. Deja que la IA lo entienda.', sub: 'Tefi reconoce cada prenda, organiza tu guardarropa y crea outfits reales con lo que ya tienes — primero entender, luego estilizar.', cta: 'Escanear Mi Clóset' },
  pt: { eyebrow: 'Scanner de Guarda-Roupa · IA', title: 'Escaneie seu closet. A IA entende o resto.', sub: 'A Tefi reconhece cada peça, organiza seu guarda-roupa e monta looks reais com o que você já tem — entender primeiro, estilizar depois.', cta: 'Escanear Meu Closet' },
};

export default function ClosetScannerSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;

  return (
    <section id="closet" className="bg-[#F7F3EC] py-20 sm:py-28 px-6 sm:px-10">
      <div className="max-w-[1320px] mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <Reveal>
          <span className="inline-flex items-center gap-2.5 text-[11px] tracking-[0.3em] uppercase text-[#6E6457]"><span className="w-6 h-px bg-[#6E6457]" />{t.eyebrow}</span>
          <h2 className="font-serif text-[2rem] sm:text-[2.7rem] leading-[1.1] text-[#0E0E0E] mt-4">{t.title}</h2>
          <p className="text-[#5E5A54] text-[15px] leading-[1.7] mt-5 max-w-[460px]">{t.sub}</p>
          <div className="mt-7 space-y-3">
            {SCAN_STEPS.slice(0, 3).map((s) => (
              <div key={s.n} className="flex items-start gap-3.5">
                <span className="font-serif text-[15px] text-[#6E6457] mt-0.5">{s.n}</span>
                <p className="text-[14px] text-[#0E0E0E]"><b>{s.title}.</b> <span className="text-[#5E5A54]">{s.desc}</span></p>
              </div>
            ))}
          </div>
          <div className="mt-8"><Btn to="/closet-scanner">{t.cta}</Btn></div>
        </Reveal>

        <Reveal delay={0.1}>
          {/* The scan, live — official product video: AI recognizing every piece in a real closet */}
          <div className="relative rounded-[6px] overflow-hidden border border-[#1A1918]/10 shadow-[0_28px_56px_-38px_rgba(14,14,14,0.28)]">
            <video src="/video/closet-scan-v3.mp4" poster="/ui/closet-scan.jpg" autoPlay muted loop playsInline preload="none" className="w-full h-auto" />
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(18,18,17,0.12), transparent 45%)' }} />
            <span className="absolute top-4 left-4 flex items-center gap-1.5 bg-[#0E0E0E]/80 backdrop-blur-sm rounded-full px-3 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A89784]" />
              <span className="text-[9px] tracking-[0.16em] uppercase text-[#E6E0D7]">Scanning live</span>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
