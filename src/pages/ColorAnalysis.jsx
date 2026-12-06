import React from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import PageHero from '@/components/landing/v2/PageHero';
import CTASection from '@/components/landing/v2/CTASection';
import { SectionHeading, Reveal } from '@/components/landing/v2/ui';
import { ColorPalette } from '@/components/landing/v2/cards';
import { useLang } from '@/lib/LanguageContext';
import { COLOR_ANALYSIS as CA } from '@/lib/mockData';
import { Gem, Brush, Sparkles, Scissors } from 'lucide-react';

const INTEL_ICONS = [Gem, Brush, Sparkles, Scissors];
const TONE_SWATCH = ['#C8A98A', '#B79A7A', '#5A4636', '#8A6A4F'];
const PAL_COLORS = [CA.bestNeutrals, CA.powerColors, CA.softColors, CA.eveningColors];

const copy = {
  en: {
    heroEyebrow: 'Color Science', heroTitle: 'AI color analysis', heroHighlight: 'for your skin tone.',
    heroSub: 'Discover the colors, metals, makeup tones, and outfit palettes that make you look naturally elevated — decoded from your skin, undertone, and contrast.',
    discover: 'Discover My Colors', seePricing: 'See Pricing',
    labels: [['Skin Tone', 'Medium'], ['Undertone', 'Warm Neutral'], ['Contrast', 'Medium'], ['Season', 'Soft Autumn']],
    toneEyebrow: 'The Read', toneTitle: 'Skin tone & undertone intelligence.', toneSub: 'Four measurements that anchor every recommendation Tefi makes for you.',
    palEyebrow: 'Your palette', palTitle: 'Your best colors.', palSub: 'A curated palette engineered around your season — wear these with total confidence.',
    palTitles: ['Best Neutrals', 'Power Colors', 'Soft Colors', 'Evening Colors'], avoidTitle: 'Colors to avoid.',
    intelEyebrow: 'Finishing touches', intelTitle: 'Jewelry & makeup intelligence.', intelSub: 'The metals and makeup tones that harmonize with your coloring.',
    intel: [
      { label: 'Best Metals', items: ['Gold', 'Rose Gold', 'Champagne'] },
      { label: 'Lip Tones', items: ['Warm Nude', 'Rose Brown', 'Terracotta'] },
      { label: 'Blush Tones', items: ['Peach', 'Soft Rose', 'Warm Coral'] },
      { label: 'Hair Suggestions', items: ['Soft Brunette', 'Caramel', 'Chestnut'] },
    ],
    ctaTitle: 'Your colors are waiting.', ctaSub: 'Run your personal color analysis and unlock the palette that makes you look effortlessly elevated.',
  },
  es: {
    heroEyebrow: 'Ciencia del Color', heroTitle: 'Análisis de color IA', heroHighlight: 'para tu tono de piel.',
    heroSub: 'Descubre los colores, metales, tonos de maquillaje y paletas de outfit que te hacen ver naturalmente elevada — decodificados de tu piel, subtono y contraste.',
    discover: 'Descubrir Mis Colores', seePricing: 'Ver Precios',
    labels: [['Tono de Piel', 'Medio'], ['Subtono', 'Cálido Neutro'], ['Contraste', 'Medio'], ['Estación', 'Otoño Suave']],
    toneEyebrow: 'La Lectura', toneTitle: 'Inteligencia de tono y subtono.', toneSub: 'Cuatro medidas que anclan cada recomendación que Tefi hace para ti.',
    palEyebrow: 'Tu paleta', palTitle: 'Tus mejores colores.', palSub: 'Una paleta curada en torno a tu estación — úsalos con total confianza.',
    palTitles: ['Neutros Ideales', 'Colores Poder', 'Colores Suaves', 'Colores de Noche'], avoidTitle: 'Colores a evitar.',
    intelEyebrow: 'Toques finales', intelTitle: 'Inteligencia de joyas y maquillaje.', intelSub: 'Los metales y tonos de maquillaje que armonizan con tu colorido.',
    intel: [
      { label: 'Mejores Metales', items: ['Oro', 'Oro Rosa', 'Champán'] },
      { label: 'Tonos de Labios', items: ['Nude Cálido', 'Marrón Rosado', 'Terracota'] },
      { label: 'Tonos de Rubor', items: ['Durazno', 'Rosa Suave', 'Coral Cálido'] },
      { label: 'Sugerencias de Cabello', items: ['Castaño Suave', 'Caramelo', 'Castaña'] },
    ],
    ctaTitle: 'Tus colores te esperan.', ctaSub: 'Ejecuta tu análisis de color personal y desbloquea la paleta que te hace ver elevada sin esfuerzo.',
  },
  pt: {
    heroEyebrow: 'Ciência da Cor', heroTitle: 'Análise de cor IA', heroHighlight: 'para o seu tom de pele.',
    heroSub: 'Descubra as cores, metais, tons de maquiagem e paletas de look que fazem você parecer naturalmente elevada — decodificados da sua pele, subtom e contraste.',
    discover: 'Descobrir Minhas Cores', seePricing: 'Ver Preços',
    labels: [['Tom de Pele', 'Médio'], ['Subtom', 'Quente Neutro'], ['Contraste', 'Médio'], ['Estação', 'Outono Suave']],
    toneEyebrow: 'A Leitura', toneTitle: 'Inteligência de tom e subtom.', toneSub: 'Quatro medidas que ancoram cada recomendação que a Tefi faz para você.',
    palEyebrow: 'Sua paleta', palTitle: 'Suas melhores cores.', palSub: 'Uma paleta curada em torno da sua estação — use-as com total confiança.',
    palTitles: ['Neutros Ideais', 'Cores de Impacto', 'Cores Suaves', 'Cores de Noite'], avoidTitle: 'Cores a evitar.',
    intelEyebrow: 'Toques finais', intelTitle: 'Inteligência de joias e maquiagem.', intelSub: 'Os metais e tons de maquiagem que harmonizam com a sua coloração.',
    intel: [
      { label: 'Melhores Metais', items: ['Ouro', 'Ouro Rosa', 'Champanhe'] },
      { label: 'Tons de Lábios', items: ['Nude Quente', 'Marrom Rosado', 'Terracota'] },
      { label: 'Tons de Blush', items: ['Pêssego', 'Rosa Suave', 'Coral Quente'] },
      { label: 'Sugestões de Cabelo', items: ['Castanho Suave', 'Caramelo', 'Castanha'] },
    ],
    ctaTitle: 'Suas cores esperam por você.', ctaSub: 'Faça sua análise de cor pessoal e desbloqueie a paleta que faz você parecer elevada sem esforço.',
  },
};

const POS = ['top-[14%] -left-3 sm:left-3', 'top-[40%] -right-3 sm:right-2', 'bottom-[34%] -left-3 sm:left-2', 'bottom-[16%] right-4 sm:right-6'];

export default function ColorAnalysis() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;

  return (
    <MarketingLayout>
      <PageHero
        eyebrow={t.heroEyebrow} title={t.heroTitle} highlight={t.heroHighlight} sub={t.heroSub}
        primary={{ label: t.discover, to: '/onboarding' }}
        secondary={{ label: t.seePricing, to: '/pricing' }}
        video="/video/color-analysis-v4.mp4"
        analysis
        score={CA.matchScore}
        labels={t.labels.map(([k, v], i) => ({ k, v, pos: POS[i] }))}
      />

      {/* Skin tone & undertone intelligence */}
      <section className="bg-[#FFFFFF] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading eyebrow={t.toneEyebrow} title={t.toneTitle} sub={t.toneSub} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {t.labels.map(([k, v], i) => (
              <Reveal key={k} delay={i * 0.07}>
                <div className="rounded-[6px] bg-white border border-[#1A1918]/6 p-7">
                  <span className="block w-12 h-12 rounded-full mb-5 border border-black/5" style={{ background: TONE_SWATCH[i] }} />
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#807A71]">{k}</p>
                  <p className="font-serif text-[1.6rem] text-[#0E0E0E] mt-1">{v}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Your best colors */}
      <section className="bg-[#F8F3EA] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1100px] mx-auto">
          <SectionHeading eyebrow={t.palEyebrow} title={t.palTitle} sub={t.palSub} />
          <div className="mt-12 space-y-8 bg-white rounded-[6px] border border-[#1A1918]/6 p-8 sm:p-12">
            {t.palTitles.map((title, i) => (
              <ColorPalette key={title} title={title} colors={PAL_COLORS[i]} swatch={52} />
            ))}
            <div className="pt-2 border-t border-[#1A1918]/8">
              <ColorPalette title={t.avoidTitle} colors={CA.avoidColors} muted swatch={52} />
            </div>
          </div>
        </div>
      </section>

      {/* Jewelry & makeup intelligence */}
      <section className="bg-[#FFFFFF] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading eyebrow={t.intelEyebrow} title={t.intelTitle} sub={t.intelSub} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {t.intel.map(({ label, items }, i) => {
              const Icon = INTEL_ICONS[i];
              return (
                <Reveal key={label} delay={i * 0.07}>
                  <div className="rounded-[6px] bg-white border border-[#1A1918]/6 p-7 h-full">
                    <span className="flex items-center justify-center w-11 h-11 rounded-full bg-[#0E0E0E] text-[#E6E0D7] mb-5"><Icon size={18} /></span>
                    <p className="text-[11px] tracking-[0.16em] uppercase text-[#807A71] mb-3">{label}</p>
                    <ul className="space-y-1.5">
                      {items.map((it) => <li key={it} className="text-[14px] text-[#0E0E0E]">{it}</li>)}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection title={t.ctaTitle} sub={t.ctaSub} ctaLabel={t.discover} image="/ui/look-3.jpg" />
    </MarketingLayout>
  );
}
