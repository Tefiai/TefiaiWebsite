import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import PageHero from '@/components/landing/v2/PageHero';
import CTASection from '@/components/landing/v2/CTASection';
import { SectionHeading, Reveal, Btn, Caption } from '@/components/landing/v2/ui';
import LazyVideo from '@/components/landing/v2/LazyVideo';
import { useLang } from '@/lib/LanguageContext';
import { IMG } from '@/lib/v2assets';
import { ScanLine } from 'lucide-react';

// HD imagery (language-agnostic): garment slices for scanned items, editorial for outfits.
const ITEM_IMGS = ['/ui/product-trouser.jpg', '/ui/product-shirt.jpg', '/ui/product-coat.jpg', '/ui/product-dress.jpg'];
const OUTFIT_IMGS = ['/ui/look-1.jpg', '/ui/look-2.jpg', '/ui/look-3.jpg', '/ui/look-4.jpg'];

const copy = {
  en: {
    heroEyebrow: 'Closet Scanner · AI-First', heroTitle: 'Your closet,', heroHighlight: 'understood by AI.',
    heroSub: 'Scan your wardrobe once. Tefi recognizes every piece, organizes your closet, and builds real outfits from what you already own — understanding first, styling second.',
    scan: 'Scan My Closet', seeHow: 'See How It Works', scanningLive: 'Every piece, recognised', scanned: 'Scanned',
    wfEyebrow: 'The Workflow', wfTitle: 'Understanding first. Then style.', wfSub: "Tefi doesn't just store your clothes — it understands them, so every outfit it builds is grounded in what you actually own.",
    steps: [
      { n: '01', t: 'Snap or upload', d: 'Photograph your closet or drop in a few shots — one piece or a full rail.' },
      { n: '02', t: 'AI recognizes & tags', d: 'Every piece is identified and tagged by color, fabric, category, fit, and season.' },
      { n: '03', t: 'Organizes your closet', d: 'A clean, searchable digital wardrobe — no manual tagging, no spreadsheets.' },
      { n: '04', t: 'Builds your outfits', d: 'AI assembles real outfits from what you own and flags the gaps worth filling.' },
    ],
    recEyebrow: 'Recognition', recTitle: 'AI understands every piece.', recSub: 'Each scan is auto-tagged by color, fabric, category, and season — a structured wardrobe the AI can actually reason about.',
    items: [
      { name: 'Pleated Wide Trouser', tags: ['Espresso', 'Crepe', 'Bottom', 'Tailored'] },
      { name: 'Silk Poplin Shirt', tags: ['Ivory', 'Silk', 'Top', 'Year-round'] },
      { name: 'Longline Wool Coat', tags: ['Camel', 'Wool', 'Outerwear', 'All-season'] },
      { name: 'Draped Evening Dress', tags: ['Black', 'Crepe', 'Dress', 'Evening'] },
    ],
    payEyebrow: 'The Payoff', payTitle: 'From your closet, real outfits.', paySub: 'Tefi assembles complete looks from pieces you already own — styled for the moment, not the storefront.',
    outfits: [{ name: 'Boardroom', p: 6 }, { name: 'Dinner Date', p: 4 }, { name: 'Off-Duty', p: 5 }, { name: 'Evening', p: 3 }],
    pieces: (n) => `${n} pieces you own`,
    ctaTitle: 'Stop owning clothes you forget.', ctaSub: "Scan once and let Tefi turn your closet into outfits you'll actually wear.",
  },
  es: {
    heroEyebrow: 'Escáner de Clóset · IA Primero', heroTitle: 'Tu clóset,', heroHighlight: 'entendido por la IA.',
    heroSub: 'Escanea tu guardarropa una vez. Tefi reconoce cada prenda, organiza tu clóset y crea outfits reales con lo que ya tienes — primero entender, luego estilizar.',
    scan: 'Escanear Mi Clóset', seeHow: 'Ver Cómo Funciona', scanningLive: 'Cada prenda, reconocida', scanned: 'Escaneado',
    wfEyebrow: 'El Proceso', wfTitle: 'Primero entender. Luego, el estilo.', wfSub: 'Tefi no solo guarda tu ropa — la entiende, para que cada outfit que arma se base en lo que realmente tienes.',
    steps: [
      { n: '01', t: 'Fotografía o sube', d: 'Fotografía tu clóset o sube algunas tomas — una prenda o un perchero completo.' },
      { n: '02', t: 'La IA reconoce y etiqueta', d: 'Cada prenda se identifica y etiqueta por color, tela, categoría, ajuste y temporada.' },
      { n: '03', t: 'Organiza tu clóset', d: 'Un guardarropa digital limpio y buscable — sin etiquetado manual, sin hojas de cálculo.' },
      { n: '04', t: 'Crea tus outfits', d: 'La IA arma outfits reales con lo que tienes y señala los huecos que vale la pena llenar.' },
    ],
    recEyebrow: 'Reconocimiento', recTitle: 'La IA entiende cada prenda.', recSub: 'Cada escaneo se etiqueta automáticamente por color, tela, categoría y temporada — un guardarropa estructurado sobre el que la IA puede razonar.',
    items: [
      { name: 'Pantalón Ancho Plisado', tags: ['Espresso', 'Crepé', 'Inferior', 'A medida'] },
      { name: 'Camisa de Popelina de Seda', tags: ['Marfil', 'Seda', 'Superior', 'Todo el año'] },
      { name: 'Abrigo Largo de Lana', tags: ['Camel', 'Lana', 'Abrigo', 'Todas las estaciones'] },
      { name: 'Vestido de Noche Drapeado', tags: ['Negro', 'Crepé', 'Vestido', 'Noche'] },
    ],
    payEyebrow: 'El Resultado', payTitle: 'De tu clóset, outfits reales.', paySub: 'Tefi arma looks completos con prendas que ya tienes — pensados para el momento, no para la tienda.',
    outfits: [{ name: 'Sala de Juntas', p: 6 }, { name: 'Cena', p: 4 }, { name: 'Día Libre', p: 5 }, { name: 'Noche', p: 3 }],
    pieces: (n) => `${n} prendas que ya tienes`,
    ctaTitle: 'Deja de tener ropa que olvidas.', ctaSub: 'Escanea una vez y deja que Tefi convierta tu clóset en outfits que sí usarás.',
  },
  pt: {
    heroEyebrow: 'Scanner de Closet · IA', heroTitle: 'Seu closet,', heroHighlight: 'entendido pela IA.',
    heroSub: 'Escaneie seu guarda-roupa uma vez. A Tefi reconhece cada peça, organiza seu closet e cria looks reais com o que você já tem — primeiro entender, depois estilizar.',
    scan: 'Escanear Meu Closet', seeHow: 'Ver Como Funciona', scanningLive: 'Cada peça, reconhecida', scanned: 'Escaneado',
    wfEyebrow: 'O Processo', wfTitle: 'Primeiro entender. Depois, o estilo.', wfSub: 'A Tefi não só guarda suas roupas — ela as entende, para que cada look que monta se baseie no que você realmente tem.',
    steps: [
      { n: '01', t: 'Fotografe ou envie', d: 'Fotografe seu closet ou envie algumas fotos — uma peça ou uma arara inteira.' },
      { n: '02', t: 'A IA reconhece e etiqueta', d: 'Cada peça é identificada e etiquetada por cor, tecido, categoria, caimento e estação.' },
      { n: '03', t: 'Organiza seu closet', d: 'Um guarda-roupa digital limpo e pesquisável — sem etiquetagem manual, sem planilhas.' },
      { n: '04', t: 'Monta seus looks', d: 'A IA monta looks reais com o que você tem e aponta as lacunas que valem a pena preencher.' },
    ],
    recEyebrow: 'Reconhecimento', recTitle: 'A IA entende cada peça.', recSub: 'Cada leitura é etiquetada automaticamente por cor, tecido, categoria e estação — um guarda-roupa estruturado sobre o qual a IA consegue raciocinar.',
    items: [
      { name: 'Calça Ampla Plissada', tags: ['Espresso', 'Crepe', 'Inferior', 'Sob medida'] },
      { name: 'Camisa de Popeline de Seda', tags: ['Marfim', 'Seda', 'Superior', 'Ano todo'] },
      { name: 'Casaco Longo de Lã', tags: ['Camel', 'Lã', 'Casaco', 'Todas as estações'] },
      { name: 'Vestido de Noite Drapeado', tags: ['Preto', 'Crepe', 'Vestido', 'Noite'] },
    ],
    payEyebrow: 'O Resultado', payTitle: 'Do seu closet, looks reais.', paySub: 'A Tefi monta looks completos com peças que você já tem — pensados para o momento, não para a vitrine.',
    outfits: [{ name: 'Sala de Reunião', p: 6 }, { name: 'Jantar', p: 4 }, { name: 'Dia de Folga', p: 5 }, { name: 'Noite', p: 3 }],
    pieces: (n) => `${n} peças que você já tem`,
    ctaTitle: 'Pare de ter roupas que você esquece.', ctaSub: 'Escaneie uma vez e deixe a Tefi transformar seu closet em looks que você realmente vai usar.',
  },
};

export default function ClosetScanner() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;

  return (
    <MarketingLayout>
      <PageHero
        eyebrow={t.heroEyebrow} title={t.heroTitle} highlight={t.heroHighlight} sub={t.heroSub}
        primary={{ label: t.scan, to: '/onboarding' }}
        secondary={{ label: t.seeHow, to: '/ai-image-consultant' }}
        image={IMG.nothingToWear}
      />

      {/* How the scan works */}
      <section className="bg-[#FFFFFF] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading eyebrow={t.wfEyebrow} title={t.wfTitle} sub={t.wfSub} />

          {/* The scan, live — official product video */}
          <Reveal>
            <div className="mt-12 mx-auto max-w-[840px]">
              <div className="relative rounded-[2px] overflow-hidden bg-[#F8F3EA]" style={{ aspectRatio: '864 / 496' }}>
                <LazyVideo src="/video/closet-scan-v4.mp4" poster="/video/poster-closet-scan-v4.jpg" className="absolute inset-0 w-full h-full object-cover" />
              </div>
              <Caption n="Fig. 01">{t.scanningLive}</Caption>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {t.steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.07}>
                <div className="rounded-[6px] bg-white border border-[#1A1918]/6 p-7 h-full">
                  <span className="font-serif text-[2.4rem] text-[#6E6457]/30 leading-none">{s.n}</span>
                  <h3 className="font-serif text-[1.3rem] text-[#0E0E0E] mt-3">{s.t}</h3>
                  <p className="text-[13.5px] text-[#5E5A54] leading-[1.65] mt-2">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AI understands every piece */}
      <section className="bg-[#121211] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading light eyebrow={t.recEyebrow} title={t.recTitle} sub={t.recSub} />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {t.items.map((it, i) => (
              <Reveal key={it.name} delay={i * 0.07}>
                <div className="rounded-[6px] bg-white/[0.04] border border-white/8 overflow-hidden">
                  <div className="aspect-[4/5] overflow-hidden relative">
                    <img src={ITEM_IMGS[i]} alt={it.name} loading="lazy" className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 flex items-center gap-1.5 bg-[#121211]/75 backdrop-blur-md rounded-full px-3 py-1.5 text-[10px] tracking-[0.1em] uppercase text-[#B5AC9F]"><ScanLine size={12} /> {t.scanned}</span>
                  </div>
                  <div className="p-5">
                    <p className="font-serif text-[16px] text-white">{it.name}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {it.tags.map((tag) => <span key={tag} className="text-[10.5px] rounded-full bg-white/8 px-2.5 py-1 text-white/70">{tag}</span>)}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* From closet to outfits */}
      <section className="bg-[#FFFFFF] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading eyebrow={t.payEyebrow} title={t.payTitle} sub={t.paySub} />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {t.outfits.map((o, i) => (
              <Reveal key={o.name} delay={i * 0.07}>
                <div className="group rounded-[6px] overflow-hidden bg-white border border-[#1A1918]/6 hover:-translate-y-1.5 hover:shadow-[0_28px_56px_-38px_rgba(14,14,14,0.28)] transition-all duration-300">
                  <div className="aspect-[4/5] overflow-hidden relative">
                    <img src={OUTFIT_IMGS[i]} alt={o.name} loading="lazy" className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
                    <span className="absolute bottom-3 left-3 bg-[#FFFFFF]/90 backdrop-blur-md rounded-full px-3 py-1.5 text-[10px] tracking-[0.08em] uppercase text-[#0E0E0E]">{t.pieces(o.p)}</span>
                  </div>
                  <p className="font-serif text-[16px] text-[#0E0E0E] px-5 py-4">{o.name}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center"><Btn to="/onboarding">{t.scan}</Btn></div>
        </div>
      </section>

      <CTASection title={t.ctaTitle} sub={t.ctaSub} ctaLabel={t.scan} image="/ui/look-5.jpg" />
    </MarketingLayout>
  );
}
