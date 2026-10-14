import React from 'react';
import { useLang } from '@/lib/LanguageContext';
import { FeatureCard } from './cards';
import { ColorAnalysisMini, TrendMini, StyleAvatarMini, TryOnMini } from './ServiceVisuals';

const copy = {
  en: {
    eyebrow: 'Science meets style',
    title: 'Your Image. Your Intelligence. Your Advantage.',
    sub: 'Every feature is engineered to make you look intentional — turning guesswork into a system you can trust.',
    cards: [
      { title: 'Color Analysis', desc: 'Discover your most flattering colors using advanced skin, undertone, and contrast analysis.', to: '/color-analysis' },
      { title: 'Trend Forecasting', desc: 'Stay ahead with AI-powered trend insights tailored to your personal style and lifestyle.', to: '/trends' },
      { title: 'Style Avatar', desc: 'Build your digital style identity based on your taste, lifestyle, body, and goals.', to: '/style-avatar' },
      { title: 'Virtual Try-On', desc: 'See how outfits look on you before you wear them, buy them, or pack them.', to: '/virtual-try-on' },
    ],
  },
  es: {
    eyebrow: 'Ciencia y estilo',
    title: 'Tu Imagen. Tu Inteligencia. Tu Ventaja.',
    sub: 'Cada función está diseñada para que te veas intencional — convirtiendo la duda en un sistema en el que confiar.',
    cards: [
      { title: 'Análisis de Color', desc: 'Descubre tus colores más favorecedores con análisis avanzado de piel, subtono y contraste.', to: '/color-analysis' },
      { title: 'Pronóstico de Tendencias', desc: 'Adelántate con tendencias impulsadas por IA adaptadas a tu estilo y vida.', to: '/trends' },
      { title: 'Avatar de Estilo', desc: 'Crea tu identidad de estilo según tu gusto, vida, cuerpo y objetivos.', to: '/style-avatar' },
      { title: 'Prueba Virtual', desc: 'Ve cómo lucen los outfits en ti antes de usarlos, comprarlos o empacarlos.', to: '/virtual-try-on' },
    ],
  },
  pt: {
    eyebrow: 'Ciência e estilo',
    title: 'Sua Imagem. Sua Inteligência. Sua Vantagem.',
    sub: 'Cada recurso é projetado para você parecer intencional — transformando dúvida em um sistema confiável.',
    cards: [
      { title: 'Análise de Cor', desc: 'Descubra suas cores mais favoráveis com análise avançada de pele, subtom e contraste.', to: '/color-analysis' },
      { title: 'Previsão de Tendências', desc: 'Saia na frente com tendências por IA adaptadas ao seu estilo e vida.', to: '/trends' },
      { title: 'Avatar de Estilo', desc: 'Crie sua identidade de estilo com base no seu gosto, vida, corpo e objetivos.', to: '/style-avatar' },
      { title: 'Prova Virtual', desc: 'Veja como os looks ficam em você antes de usar, comprar ou empacotar.', to: '/virtual-try-on' },
    ],
  },
};

const VISUALS = [<ColorAnalysisMini />, <TrendMini />, <StyleAvatarMini />, <TryOnMini />];

export default function AdvantageSection() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;

  return (
    <section id="advantage" className="bg-[#F7F3EC] py-20 sm:py-28 px-6 sm:px-10">
      <div className="max-w-[1320px] mx-auto">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-[11px] tracking-[0.3em] uppercase text-[#6E6457]">{t.eyebrow}</span>
          <h2 className="font-serif text-[2.1rem] sm:text-[3rem] leading-[1.08] text-[#0E0E0E] mt-4">{t.title}</h2>
          <p className="text-[#5E5A54] text-[15px] leading-[1.7] mt-5">{t.sub}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
          {t.cards.map((card, i) => (
            <FeatureCard key={card.title} visual={VISUALS[i]} title={card.title} desc={card.desc} to={card.to} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
