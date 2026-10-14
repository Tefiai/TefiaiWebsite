import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { Reveal, TextLink, Caption } from './ui';
import LazyVideo from './LazyVideo';
import { SCAN_STEPS } from '@/lib/mockData';

const copy = {
  en: { eyebrow: 'Closet Scanner', title: 'Scan your closet. Let AI do the understanding.', sub: 'Tefi recognizes every piece, organizes your wardrobe, and builds real outfits from what you already own — understanding first, styling second.', cta: 'Scan my closet', caption: 'Every piece, recognised' },
  es: { eyebrow: 'Escáner de Clóset', title: 'Escanea tu clóset. Deja que la IA lo entienda.', sub: 'Tefi reconoce cada prenda, organiza tu guardarropa y crea outfits reales con lo que ya tienes — primero entender, luego estilizar.', cta: 'Escanear mi clóset', caption: 'Cada prenda, reconocida' },
  pt: { eyebrow: 'Scanner de Closet', title: 'Escaneie seu closet. A IA entende o resto.', sub: 'A Tefi reconhece cada peça, organiza seu guarda-roupa e monta looks reais com o que você já tem — entender primeiro, estilizar depois.', cta: 'Escanear meu closet', caption: 'Cada peça, reconhecida' },
};

export default function ClosetScannerSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;

  return (
    <section id="closet" className="bg-[#F7F3EC] py-24 sm:py-32 px-6 sm:px-10">
      <div className="max-w-[1320px] mx-auto grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <Reveal>
          <p className="flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-[#6E6457]">
            <span className="text-[#0E0E0E]">02</span><span className="w-6 h-px bg-[#0E0E0E]/30" />{t.eyebrow}
          </p>
          <h2 className="font-serif text-[2.1rem] sm:text-[2.9rem] leading-[1.08] text-[#0E0E0E] mt-6 text-balance">{t.title}</h2>
          <p className="text-[#5E5A54] text-[15px] leading-[1.75] mt-6 max-w-[460px]">{t.sub}</p>
          <ol className="mt-9 max-w-[480px] border-b border-[#0E0E0E]/10">
            {SCAN_STEPS.slice(0, 3).map((s) => (
              <li key={s.n} className="grid grid-cols-[36px_1fr] gap-3 border-t border-[#0E0E0E]/10 py-4">
                <span className="font-serif text-[15px] text-[#6E6457] leading-[1.5]">{s.n}</span>
                <p className="text-[14px] leading-[1.6] text-[#0E0E0E]">{s.title}. <span className="text-[#5E5A54]">{s.desc}</span></p>
              </li>
            ))}
          </ol>
          <div className="mt-9"><TextLink to="/closet-scanner">{t.cta}</TextLink></div>
        </Reveal>

        <Reveal delay={0.1}>
          {/* The scan, live — official product film: AI recognizing every piece in a real closet */}
          <div className="relative rounded-[2px] overflow-hidden bg-[#EFEAE2]" style={{ aspectRatio: '864 / 496' }}>
            <LazyVideo src="/video/closet-scan-v4.mp4" poster="/video/poster-closet-scan-v4.jpg" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          <Caption n="Fig. 02">{t.caption}</Caption>
        </Reveal>
      </div>
    </section>
  );
}
