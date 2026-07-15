import React, { useState } from 'react';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import PageHero from '@/components/landing/v2/PageHero';
import CTASection from '@/components/landing/v2/CTASection';
import { SectionHeading, Reveal, Btn } from '@/components/landing/v2/ui';
import { useLang } from '@/lib/LanguageContext';
import { STYLE_DNA } from '@/lib/mockData';

const copy = {
  en: {
    heroEyebrow: 'Style Avatar', heroTitle: 'Build Your', heroHighlight: 'Style Avatar',
    heroSub: 'AgentTefi turns your taste, body, lifestyle, and goals into a personalized style identity — a digital twin that knows exactly what works on you.',
    create: 'Create My Avatar', seeHow: 'See How It Works',
    builderEyebrow: 'The Builder', builderTitle: 'Your Style, Engineered', builderSub: 'Tune the inputs, and AgentTefi composes your Style DNA in real time.',
    twin: 'Your digital twin',
    tabs: {
      'Body & Fit': [['Body shape', 'Hourglass'], ['Height', "5'6\""], ['Fit preference', 'Tailored & structured'], ['Highlight', 'Waist'], ['Balance', 'Shoulders']],
      'Lifestyle': [['Lifestyle', 'Business & Social'], ['Work style', 'Corporate Elegant'], ['Weekend style', 'Relaxed Chic'], ['Travel', 'Frequent']],
      'Style Preferences': [['Aesthetics', 'Minimal · Classic · Luxury'], ['Preferred colors', 'Neutrals · Earthy · Black'], ['Confidence goal', 'Look more polished'], ['Avoid', 'Loud prints']],
    },
    dnaTitle: 'Your Style DNA', primary: 'Primary', secondary: 'Secondary', accent: 'Accent',
    confidence: 'Confidence Score', silhouettesL: 'Best Silhouettes', colorsL: 'Signature Colors',
    dna: { primary: 'Minimal Luxury', secondary: 'Modern Classic', accent: 'Soft Feminine', silhouettes: ['Tailored', 'Structured', 'Clean lines'], keywords: ['Elegant', 'Timeless', 'Refined', 'Polished'] },
    typesEyebrow: 'Starting points', typesTitle: 'Choose Your Avatar Direction', typesSub: 'Ten signature identities to begin with — AgentTefi blends and refines from here.',
    types: ['Minimal Luxury', 'Soft Feminine', 'Old Money', 'Street Chic', 'Corporate Elegant', 'Resort Muse', 'Romantic Classic', 'Clean Girl', 'Creative Director', 'Elevated Casual'],
    ctaTitle: 'Meet the Most Confident Version of You.', ctaSub: 'Build your Style Avatar and let every outfit decision start from a place of certainty.',
  },
  es: {
    heroEyebrow: 'Avatar de Estilo', heroTitle: 'Crea Tu', heroHighlight: 'Avatar de Estilo',
    heroSub: 'AgentTefi convierte tu gusto, cuerpo, estilo de vida y objetivos en una identidad de estilo personalizada — un gemelo digital que sabe exactamente qué te favorece.',
    create: 'Crear Mi Avatar', seeHow: 'Ver Cómo Funciona',
    builderEyebrow: 'El Constructor', builderTitle: 'Tu Estilo, Diseñado', builderSub: 'Ajusta los datos y AgentTefi compone tu ADN de Estilo en tiempo real.',
    twin: 'Tu gemelo digital',
    tabs: {
      'Cuerpo y Talla': [['Forma del cuerpo', 'Reloj de arena'], ['Altura', '1,68 m'], ['Preferencia de ajuste', 'A medida y estructurado'], ['Resaltar', 'Cintura'], ['Equilibrar', 'Hombros']],
      'Estilo de Vida': [['Estilo de vida', 'Negocios y Social'], ['Estilo de trabajo', 'Elegante Corporativo'], ['Estilo de fin de semana', 'Chic Relajado'], ['Viajes', 'Frecuente']],
      'Preferencias de Estilo': [['Estética', 'Minimalista · Clásico · Lujo'], ['Colores preferidos', 'Neutros · Tierra · Negro'], ['Meta de confianza', 'Verse más pulida'], ['Evitar', 'Estampados llamativos']],
    },
    dnaTitle: 'Tu ADN de Estilo', primary: 'Primario', secondary: 'Secundario', accent: 'Acento',
    confidence: 'Puntaje de Confianza', silhouettesL: 'Mejores Siluetas', colorsL: 'Colores Firma',
    dna: { primary: 'Lujo Minimalista', secondary: 'Clásico Moderno', accent: 'Femenino Suave', silhouettes: ['A medida', 'Estructurado', 'Líneas limpias'], keywords: ['Elegante', 'Atemporal', 'Refinado', 'Pulido'] },
    typesEyebrow: 'Puntos de partida', typesTitle: 'Elige la Dirección de Tu Avatar', typesSub: 'Diez identidades distintivas para empezar — AgentTefi mezcla y refina desde aquí.',
    types: ['Lujo Minimalista', 'Femenino Suave', 'Old Money', 'Street Chic', 'Elegante Corporativo', 'Musa Resort', 'Clásico Romántico', 'Clean Girl', 'Directora Creativa', 'Casual Elevado'],
    ctaTitle: 'Conoce la Versión Más Segura de Ti.', ctaSub: 'Crea tu Avatar de Estilo y deja que cada decisión de outfit parta de la certeza.',
  },
  pt: {
    heroEyebrow: 'Avatar de Estilo', heroTitle: 'Crie Seu', heroHighlight: 'Avatar de Estilo',
    heroSub: 'A AgentTefi transforma seu gosto, corpo, estilo de vida e objetivos em uma identidade de estilo personalizada — um gêmeo digital que sabe exatamente o que combina com você.',
    create: 'Criar Meu Avatar', seeHow: 'Ver Como Funciona',
    builderEyebrow: 'O Construtor', builderTitle: 'Seu Estilo, Projetado', builderSub: 'Ajuste os dados e a AgentTefi compõe seu DNA de Estilo em tempo real.',
    twin: 'Seu gêmeo digital',
    tabs: {
      'Corpo e Caimento': [['Formato do corpo', 'Ampulheta'], ['Altura', '1,68 m'], ['Preferência de caimento', 'Sob medida e estruturado'], ['Destacar', 'Cintura'], ['Equilibrar', 'Ombros']],
      'Estilo de Vida': [['Estilo de vida', 'Negócios e Social'], ['Estilo de trabalho', 'Elegante Corporativo'], ['Estilo de fim de semana', 'Chic Relaxado'], ['Viagens', 'Frequente']],
      'Preferências de Estilo': [['Estética', 'Minimalista · Clássico · Luxo'], ['Cores preferidas', 'Neutros · Terrosos · Preto'], ['Meta de confiança', 'Parecer mais polida'], ['Evitar', 'Estampas chamativas']],
    },
    dnaTitle: 'Seu DNA de Estilo', primary: 'Primário', secondary: 'Secundário', accent: 'Acento',
    confidence: 'Pontuação de Confiança', silhouettesL: 'Melhores Silhuetas', colorsL: 'Cores Assinatura',
    dna: { primary: 'Luxo Minimalista', secondary: 'Clássico Moderno', accent: 'Feminino Suave', silhouettes: ['Sob medida', 'Estruturado', 'Linhas limpas'], keywords: ['Elegante', 'Atemporal', 'Refinado', 'Polido'] },
    typesEyebrow: 'Pontos de partida', typesTitle: 'Escolha a Direção do Seu Avatar', typesSub: 'Dez identidades marcantes para começar — a AgentTefi mistura e refina a partir daqui.',
    types: ['Luxo Minimalista', 'Feminino Suave', 'Old Money', 'Street Chic', 'Elegante Corporativo', 'Musa Resort', 'Clássico Romântico', 'Clean Girl', 'Diretora Criativa', 'Casual Elevado'],
    ctaTitle: 'Conheça a Versão Mais Confiante de Você.', ctaSub: 'Crie seu Avatar de Estilo e deixe cada decisão de look partir da certeza.',
  },
};

export default function StyleAvatar() {
  const { lang } = useLang();
  const t = copy[lang] || copy.en;
  // "Your Results" tab is composed live from the DNA, so build the tabs per render
  const resultsLabel = { en: 'Your Results', es: 'Tus Resultados', pt: 'Seus Resultados' }[lang] || 'Your Results';
  const rows = { en: ['Primary style', 'Secondary style', 'Accent style', 'Confidence score'], es: ['Estilo primario', 'Estilo secundario', 'Estilo de acento', 'Puntaje de confianza'], pt: ['Estilo primário', 'Estilo secundário', 'Estilo de acento', 'Pontuação de confiança'] }[lang] || ['Primary style', 'Secondary style', 'Accent style', 'Confidence score'];
  const TABS = { ...t.tabs, [resultsLabel]: [[rows[0], t.dna.primary], [rows[1], t.dna.secondary], [rows[2], t.dna.accent], [rows[3], `${STYLE_DNA.confidence}%`]] };
  const tabKeys = Object.keys(TABS);
  const [tabIdx, setTabIdx] = useState(0);
  const activeKey = tabKeys[Math.min(tabIdx, tabKeys.length - 1)];

  return (
    <MarketingLayout>
      <PageHero
        eyebrow={t.heroEyebrow} title={t.heroTitle} highlight={t.heroHighlight} sub={t.heroSub}
        primary={{ label: t.create, to: '/onboarding' }}
        secondary={{ label: t.seeHow, to: '/ai-image-consultant' }}
        image="/ui/look-1.jpg"
      />

      {/* Builder */}
      <section className="bg-[#EDE6DB] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading eyebrow={t.builderEyebrow} title={t.builderTitle} sub={t.builderSub} />

          {/* the avatar, in motion */}
          <Reveal>
            <div className="mt-12 mx-auto max-w-[820px] relative rounded-[26px] overflow-hidden bg-[#17140F] ring-1 ring-[#211C18]/10 border border-white/50 shadow-[0_50px_100px_-32px_rgba(33,28,24,0.5)]" style={{ aspectRatio: '864 / 496' }}>
              <video src="/video/style-avatar-page.mp4" autoPlay muted loop playsInline preload="auto" className="w-full h-full object-cover" />
              <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(23,20,15,0.28), transparent 55%)' }} />
              <span className="absolute bottom-4 left-5 flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-sm px-4 py-2 shadow-[0_14px_30px_-12px_rgba(0,0,0,0.4)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A8874A] animate-pulse-dot" />
                <span className="text-[10.5px] tracking-[0.16em] uppercase text-[#3a322a] font-medium">{t.twin}</span>
              </span>
            </div>
          </Reveal>

          {/* tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-12">
            {tabKeys.map((k, i) => (
              <button
                key={k}
                onClick={() => setTabIdx(i)}
                className={`rounded-full px-5 py-2.5 text-[12px] tracking-[0.08em] uppercase transition-colors duration-200 ${
                  i === tabIdx ? 'bg-[#211C18] text-white' : 'bg-white text-[#5A5249] border border-[#2A2420]/10 hover:border-[#2A2420]/30'
                }`}
              >
                {k}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-5 mt-10 items-start max-w-[1000px] mx-auto">
            {/* left: inputs */}
            <Reveal>
              <div className="rounded-3xl bg-white border border-[#2A2420]/6 p-7">
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#A8874A] mb-5">{activeKey}</p>
                <div className="space-y-4">
                  {TABS[activeKey].map(([k, v]) => (
                    <div key={k} className="flex items-center justify-between gap-4 pb-4 border-b border-[#2A2420]/8 last:border-0 last:pb-0">
                      <span className="text-[13px] text-[#8C7B6B]">{k}</span>
                      <span className="text-[14px] text-[#211C18] font-medium text-right">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* center: Style DNA */}
            <Reveal delay={0.08}>
              <div className="rounded-3xl bg-[#17140F] text-white p-8 relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(168,135,74,0.18), transparent 70%)' }} />
                <div className="relative">
                  <p className="text-[11px] tracking-[0.22em] uppercase text-[#B89A6B]">{t.dnaTitle}</p>
                  <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                    {[[t.primary, t.dna.primary], [t.secondary, t.dna.secondary], [t.accent, t.dna.accent]].map(([l, v]) => (
                      <div key={l} className="rounded-2xl bg-white/[0.05] border border-white/8 py-4 px-2">
                        <p className="text-[9px] tracking-[0.14em] uppercase text-white/40">{l}</p>
                        <p className="font-serif text-[15px] mt-1.5 leading-tight">{v}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-[12px] text-white/55">{t.confidence}</span>
                    <span className="font-serif text-3xl text-[#E7D3CB]">{STYLE_DNA.confidence}%</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full rounded-full bg-[#A8874A]" style={{ width: `${STYLE_DNA.confidence}%` }} />
                  </div>

                  <p className="text-[11px] tracking-[0.14em] uppercase text-white/40 mt-7 mb-2">{t.silhouettesL}</p>
                  <p className="text-[14px] text-white/80">{t.dna.silhouettes.join(' · ')}</p>

                  <p className="text-[11px] tracking-[0.14em] uppercase text-white/40 mt-5 mb-2">{t.colorsL}</p>
                  <div className="flex gap-2">
                    {STYLE_DNA.colors.map((c) => <span key={c} className="w-7 h-7 rounded-full border border-white/15" style={{ background: c }} />)}
                  </div>

                  <div className="flex flex-wrap gap-2 mt-6">
                    {t.dna.keywords.map((k) => <span key={k} className="text-[11px] rounded-full border border-white/15 px-3 py-1 text-white/70">{k}</span>)}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Avatar types */}
      <section className="bg-[#F4EFE8] py-20 sm:py-24 px-6 sm:px-10">
        <div className="max-w-[1100px] mx-auto text-center">
          <SectionHeading eyebrow={t.typesEyebrow} title={t.typesTitle} sub={t.typesSub} />
          <div className="flex flex-wrap justify-center gap-3 mt-12">
            {t.types.map((name) => (
              <span key={name} className="rounded-full bg-white border border-[#2A2420]/10 px-6 py-3.5 text-[14px] text-[#211C18] hover:border-[#A8874A] hover:text-[#A8874A] transition-colors cursor-default">
                {name}
              </span>
            ))}
          </div>
          <div className="mt-12"><Btn to="/onboarding">{t.create}</Btn></div>
        </div>
      </section>

      <CTASection title={t.ctaTitle} sub={t.ctaSub} ctaLabel={t.create} image="/ui/look-6.jpg" />
    </MarketingLayout>
  );
}
