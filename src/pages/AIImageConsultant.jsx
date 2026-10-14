import React from 'react';
import { useNavigate } from 'react-router-dom';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import PageHero from '@/components/landing/v2/PageHero';
import CTASection from '@/components/landing/v2/CTASection';
import { SectionHeading, Reveal, Btn } from '@/components/landing/v2/ui';
import { useLang } from '@/lib/LanguageContext';
import { Palette, Sparkles, ScanLine, Shirt, TrendingUp, ArrowUpRight, Check, Sun, Luggage, CalendarDays, Briefcase, Plane } from 'lucide-react';

const PILLAR_ICONS = [Palette, Sparkles, ScanLine, Shirt, TrendingUp];
// Color/Style/Closet are live menu pages → clickable. Try-On & Trends are
// included capabilities without a standalone polished page yet → descriptive only.
const PILLAR_LINKS = ['/color-analysis', '/style-avatar', '/closet-scanner', null, null];
const OCC_ICONS = [Sun, Luggage, CalendarDays, Briefcase, TrendingUp, Plane];

const copy = {
  en: {
    heroEyebrow: 'AI Image Consultant · Flagship', heroTitle: 'Your Personal', heroHighlight: 'Image Consultant',
    heroSub: "The one intelligence that ties it all together — face, colour, body, style, and goals — into a single, confident verdict on how you present to the world. This is Tefi's flagship.",
    getStarted: 'Get Started', seeSuite: 'See the Suite',
    consEyebrow: 'The Consultation', consTitle: 'One Consultant. Your Entire Image.',
    consSub: 'Not five tools you juggle — one consultant that sees the whole picture and gives you the answer. Colour, cut, closet, and trend, resolved together.',
    liveChip: 'Live consultation',
    promise: ['Face & colour analysis', 'Body & fit mapping', 'Daily outfit direction', 'Shopping that completes gaps', 'Event & travel styling', 'Trend-matched to you'],
    occEyebrow: 'Whatever the occasion', occTitle: 'It Organises Your Whole Image — For Life',
    occSub: 'It knows trends and it knows your style, then organises it for every moment you dress for: the everyday, the trip, the event, the room, the season.',
    occFoot: 'Daily life, travel, work, events, seasons — one consultant, every occasion you need.',
    occasions: [
      { t: 'Everyday Style', d: "The morning 'what do I wear' — answered before your coffee, every single day." },
      { t: 'Travel & Packing', d: 'A capsule packing list built for your trip, climate and itinerary — nothing forgotten, nothing extra.' },
      { t: 'Events & Occasions', d: 'Weddings, galas, dinners, dates — dressed exactly right for the moment and the room.' },
      { t: 'Work & Interviews', d: 'Show up with authority. Polished looks tuned to your role, industry and the impression you need.' },
      { t: 'Trend Radar', d: "What's rising this season — filtered to only what genuinely suits you." },
      { t: 'Life & Seasons', d: 'New city, new job, new season, new you — your image plan evolves as your life does.' },
    ],
    pilEyebrow: 'Everything, in one intelligence', pilTitle: 'Five Disciplines, One Verdict',
    pilSub: 'Your consultant runs the full stack of image science — and reconciles it into a single answer you can act on.',
    pillars: [
      { t: 'Colour Analysis', d: 'Your season, undertone and exact palette — decoded.' },
      { t: 'Style Avatar', d: 'A living digital twin of your taste, body and lifestyle.' },
      { t: 'Closet Intelligence', d: 'Every piece you own, understood and turned into outfits.' },
      { t: 'Virtual Try-On', d: 'See any look on someone real before you commit.' },
      { t: 'Trend Forecast', d: "What's rising — filtered to what actually suits you." },
    ],
    umbLabel: 'The umbrella', umbText: 'All of it, reconciled into one recommendation.', umbCta: 'Start My Consultation',
    stepEyebrow: 'The Workflow', stepTitle: 'From Photos to Verdict',
    stepSub: 'No stylist appointment, no guesswork. The consultation runs in minutes and stays with you.',
    steps: [
      { t: 'Share yourself', d: 'A few photos and a short intake — face, colouring, body, lifestyle and goals.' },
      { t: 'AI reads everything', d: 'Colour science, silhouette, proportion and taste are analysed in one pass.' },
      { t: 'Your consultant decides', d: 'One clear verdict: what to wear, what to buy, what to skip — and why.' },
      { t: 'You show up right', d: 'Every morning, every event, every trip — dressed with certainty.' },
    ],
    ctaTitle: 'Meet the Most Considered Version of You.',
    ctaSub: 'Your AI Image Consultant is ready the moment you are — colour, style, and confidence, handled.',
  },
  es: {
    heroEyebrow: 'Consultor de Imagen IA · Insignia', heroTitle: 'Tu Consultor de', heroHighlight: 'Imagen Personal',
    heroSub: 'La inteligencia que lo une todo — rostro, color, cuerpo, estilo y objetivos — en un veredicto único y seguro sobre cómo te presentas al mundo. Este es el producto insignia de Tefi.',
    getStarted: 'Empezar', seeSuite: 'Ver la Suite',
    consEyebrow: 'La Consulta', consTitle: 'Un Consultor. Toda Tu Imagen.',
    consSub: 'No cinco herramientas que malabareas — un consultor que ve todo el panorama y te da la respuesta. Color, corte, clóset y tendencia, resueltos juntos.',
    liveChip: 'Consulta en vivo',
    promise: ['Análisis de rostro y color', 'Mapa de cuerpo y talla', 'Dirección de outfit diaria', 'Compras que completan huecos', 'Estilo para eventos y viajes', 'Tendencias a tu medida'],
    occEyebrow: 'Sea cual sea la ocasión', occTitle: 'Organiza Toda Tu Imagen — Para la Vida',
    occSub: 'Conoce las tendencias y conoce tu estilo, y luego lo organiza para cada momento en que te vistes: el día a día, el viaje, el evento, la sala, la temporada.',
    occFoot: 'Día a día, viajes, trabajo, eventos, temporadas — un consultor, cada ocasión que necesites.',
    occasions: [
      { t: 'Estilo Diario', d: "El '¿qué me pongo?' de la mañana — resuelto antes del café, cada día." },
      { t: 'Viajes y Maleta', d: 'Una lista de maleta cápsula según tu viaje, clima e itinerario — nada olvidado, nada de más.' },
      { t: 'Eventos y Ocasiones', d: 'Bodas, galas, cenas, citas — vestida perfecta para el momento y el lugar.' },
      { t: 'Trabajo y Entrevistas', d: 'Preséntate con autoridad. Looks pulidos según tu rol, industria y la impresión que necesitas.' },
      { t: 'Radar de Tendencias', d: 'Lo que sube esta temporada — filtrado solo a lo que de verdad te favorece.' },
      { t: 'Vida y Temporadas', d: 'Nueva ciudad, nuevo trabajo, nueva temporada, nueva tú — tu plan de imagen evoluciona con tu vida.' },
    ],
    pilEyebrow: 'Todo, en una inteligencia', pilTitle: 'Cinco Disciplinas, Un Veredicto',
    pilSub: 'Tu consultor ejecuta toda la ciencia de imagen — y la reconcilia en una sola respuesta accionable.',
    pillars: [
      { t: 'Análisis de Color', d: 'Tu estación, subtono y paleta exacta — decodificados.' },
      { t: 'Avatar de Estilo', d: 'Un gemelo digital vivo de tu gusto, cuerpo y estilo de vida.' },
      { t: 'Inteligencia de Clóset', d: 'Cada prenda que tienes, entendida y convertida en outfits.' },
      { t: 'Prueba Virtual', d: 'Ve cualquier look en alguien real antes de decidir.' },
      { t: 'Pronóstico de Tendencias', d: 'Lo que sube — filtrado a lo que de verdad te favorece.' },
    ],
    umbLabel: 'El paraguas', umbText: 'Todo, reconciliado en una sola recomendación.', umbCta: 'Iniciar Mi Consulta',
    stepEyebrow: 'El Proceso', stepTitle: 'De Fotos a Veredicto',
    stepSub: 'Sin cita con estilista, sin adivinar. La consulta corre en minutos y se queda contigo.',
    steps: [
      { t: 'Compártete', d: 'Unas fotos y un breve cuestionario — rostro, colorido, cuerpo, estilo de vida y objetivos.' },
      { t: 'La IA lee todo', d: 'Ciencia del color, silueta, proporción y gusto se analizan de una vez.' },
      { t: 'Tu consultor decide', d: 'Un veredicto claro: qué ponerte, qué comprar, qué evitar — y por qué.' },
      { t: 'Te presentas bien', d: 'Cada mañana, cada evento, cada viaje — vestida con certeza.' },
    ],
    ctaTitle: 'Conoce la Versión Más Cuidada de Ti.',
    ctaSub: 'Tu Consultor de Imagen IA está listo cuando tú lo estés — color, estilo y confianza, resueltos.',
  },
  pt: {
    heroEyebrow: 'Consultor de Imagem IA · Destaque', heroTitle: 'Seu Consultor de', heroHighlight: 'Imagem Pessoal',
    heroSub: 'A inteligência que une tudo — rosto, cor, corpo, estilo e objetivos — em um veredito único e seguro sobre como você se apresenta ao mundo. Este é o carro-chefe da Tefi.',
    getStarted: 'Começar', seeSuite: 'Ver a Suíte',
    consEyebrow: 'A Consultoria', consTitle: 'Um Consultor. Toda a Sua Imagem.',
    consSub: 'Não cinco ferramentas para equilibrar — um consultor que vê o quadro completo e te dá a resposta. Cor, corte, closet e tendência, resolvidos juntos.',
    liveChip: 'Consultoria ao vivo',
    promise: ['Análise de rosto e cor', 'Mapa de corpo e caimento', 'Direção de look diária', 'Compras que preenchem lacunas', 'Estilo para eventos e viagens', 'Tendências sob medida'],
    occEyebrow: 'Seja qual for a ocasião', occTitle: 'Organiza Toda a Sua Imagem — Para a Vida',
    occSub: 'Conhece as tendências e conhece o seu estilo, e organiza tudo para cada momento em que você se veste: o dia a dia, a viagem, o evento, a sala, a estação.',
    occFoot: 'Dia a dia, viagens, trabalho, eventos, estações — um consultor, cada ocasião que você precisar.',
    occasions: [
      { t: 'Estilo do Dia a Dia', d: "O 'o que eu visto?' da manhã — resolvido antes do café, todos os dias." },
      { t: 'Viagens e Mala', d: 'Uma lista de mala cápsula para sua viagem, clima e itinerário — nada esquecido, nada a mais.' },
      { t: 'Eventos e Ocasiões', d: 'Casamentos, galas, jantares, encontros — vestida perfeita para o momento e o lugar.' },
      { t: 'Trabalho e Entrevistas', d: 'Chegue com autoridade. Looks impecáveis ajustados ao seu cargo, setor e à impressão que precisa.' },
      { t: 'Radar de Tendências', d: 'O que está em alta nesta estação — filtrado só para o que realmente combina com você.' },
      { t: 'Vida e Estações', d: 'Nova cidade, novo emprego, nova estação, nova você — seu plano de imagem evolui com a sua vida.' },
    ],
    pilEyebrow: 'Tudo, em uma inteligência', pilTitle: 'Cinco Disciplinas, Um Veredito',
    pilSub: 'Seu consultor executa toda a ciência de imagem — e a reconcilia em uma única resposta acionável.',
    pillars: [
      { t: 'Análise de Cor', d: 'Sua estação, subtom e paleta exata — decodificados.' },
      { t: 'Avatar de Estilo', d: 'Um gêmeo digital vivo do seu gosto, corpo e estilo de vida.' },
      { t: 'Inteligência de Closet', d: 'Cada peça que você tem, entendida e transformada em looks.' },
      { t: 'Prova Virtual', d: 'Veja qualquer look em alguém real antes de decidir.' },
      { t: 'Previsão de Tendências', d: 'O que está em alta — filtrado ao que realmente combina com você.' },
    ],
    umbLabel: 'O guarda-chuva', umbText: 'Tudo, reconciliado em uma única recomendação.', umbCta: 'Iniciar Minha Consultoria',
    stepEyebrow: 'O Processo', stepTitle: 'De Fotos a Veredito',
    stepSub: 'Sem hora marcada com estilista, sem achismo. A consultoria roda em minutos e fica com você.',
    steps: [
      { t: 'Compartilhe-se', d: 'Algumas fotos e um breve questionário — rosto, coloração, corpo, estilo de vida e objetivos.' },
      { t: 'A IA lê tudo', d: 'Ciência da cor, silhueta, proporção e gosto são analisados de uma vez.' },
      { t: 'Seu consultor decide', d: 'Um veredito claro: o que vestir, o que comprar, o que evitar — e por quê.' },
      { t: 'Você chega certo', d: 'Toda manhã, todo evento, toda viagem — vestida com certeza.' },
    ],
    ctaTitle: 'Conheça a Versão Mais Cuidada de Você.',
    ctaSub: 'Seu Consultor de Imagem IA está pronto quando você estiver — cor, estilo e confiança, resolvidos.',
  },
};

export default function AIImageConsultant() {
  const navigate = useNavigate();
  const { lang } = useLang();
  const t = copy[lang] || copy.en;

  return (
    <MarketingLayout>
      <PageHero
        eyebrow={t.heroEyebrow} title={t.heroTitle} highlight={t.heroHighlight} sub={t.heroSub}
        primary={{ label: t.getStarted, to: '/onboarding' }}
        secondary={{ label: t.seeSuite, to: '/pricing' }}
        image="/ui/look-2.jpg"
      />

      {/* The consultant, in motion — flagship video */}
      <section className="bg-[#121211] py-20 sm:py-28 px-6 sm:px-10 overflow-hidden">
        <div className="max-w-[1100px] mx-auto text-center">
          <span className="text-[11px] tracking-[0.3em] uppercase text-[#B5AC9F]">{t.consEyebrow}</span>
          <h2 className="font-serif text-[2.1rem] sm:text-[3rem] leading-[1.08] text-white mt-4">{t.consTitle}</h2>
          <p className="text-white/55 text-[15px] leading-[1.7] mt-5 max-w-2xl mx-auto">{t.consSub}</p>
        </div>
        <Reveal>
          <div className="mt-12 mx-auto max-w-[864px] relative rounded-[6px] overflow-hidden bg-[#0B0B0A] ring-1 ring-white/15 border border-white/15 shadow-[0_28px_56px_-36px_rgba(0,0,0,0.55)]" style={{ aspectRatio: '16 / 9' }}>
            <video src="/video/consultant-v4.mp4" poster="/video/poster-consultant-v4.jpg" autoPlay muted loop playsInline preload="none" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(12,12,11,0.35), transparent 55%)' }} />
            <span className="absolute top-4 left-4 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DDD6CB]" />
              <span className="text-[9px] tracking-[0.16em] uppercase text-[#DDD6CB]">{t.liveChip}</span>
            </span>
          </div>
        </Reveal>
        <div className="mt-10 mx-auto max-w-[820px] grid sm:grid-cols-2 gap-x-10 gap-y-3">
          {t.promise.map((p) => (
            <div key={p} className="flex items-center gap-3">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#DDD6CB] text-[#121211] flex-shrink-0"><Check size={12} /></span>
              <span className="text-[13.5px] text-white/80">{p}</span>
            </div>
          ))}
        </div>
      </section>

      {/* For every occasion — the breadth */}
      <section className="bg-[#EFEAE2] py-20 sm:py-28 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading eyebrow={t.occEyebrow} title={t.occTitle} sub={t.occSub} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
            {t.occasions.map((o, i) => {
              const Icon = OCC_ICONS[i];
              return (
                <Reveal key={o.t} delay={i * 0.05}>
                  <div className="h-full rounded-[6px] bg-white border border-[#1A1918]/6 p-7 hover:-translate-y-1.5 hover:shadow-[0_28px_56px_-38px_rgba(14,14,14,0.28)] transition-all duration-300">
                    <span className="flex items-center justify-center w-12 h-12 rounded-[4px] bg-[#6E6457]/12 text-[#5E554A]"><Icon size={20} /></span>
                    <h3 className="font-serif text-[1.3rem] text-[#0E0E0E] mt-5">{o.t}</h3>
                    <p className="text-[13.5px] text-[#5E5A54] leading-[1.65] mt-2">{o.d}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <p className="text-center text-[13px] text-[#807A71] mt-10 italic">{t.occFoot}</p>
        </div>
      </section>

      {/* What it orchestrates */}
      <section className="bg-[#F7F3EC] py-20 sm:py-28 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading eyebrow={t.pilEyebrow} title={t.pilTitle} sub={t.pilSub} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
            {t.pillars.map((p, i) => {
              const Icon = PILLAR_ICONS[i];
              const link = PILLAR_LINKS[i];
              return (
                <Reveal key={p.t} delay={i * 0.06}>
                  <div {...(link ? { onClick: () => navigate(link) } : {})} className={`group h-full rounded-[6px] bg-white border border-[#1A1918]/6 p-7 transition-all duration-300 ${link ? 'cursor-pointer hover:-translate-y-1.5 hover:shadow-[0_28px_56px_-38px_rgba(14,14,14,0.28)]' : ''}`}>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center justify-center w-12 h-12 rounded-[4px] bg-[#0E0E0E] text-[#DDD6CB]"><Icon size={20} /></span>
                      {link && <ArrowUpRight size={18} className="text-[#6E6457] opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 transition-all duration-300" />}
                    </div>
                    <h3 className="font-serif text-[1.4rem] text-[#0E0E0E] mt-5">{p.t}</h3>
                    <p className="text-[13.5px] text-[#5E5A54] leading-[1.65] mt-2">{p.d}</p>
                  </div>
                </Reveal>
              );
            })}
            <Reveal delay={0.3}>
              <div className="h-full rounded-[6px] bg-[#0E0E0E] text-white p-7 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] tracking-[0.24em] uppercase text-[#DDD6CB]">{t.umbLabel}</p>
                  <h3 className="font-serif text-[1.5rem] mt-3 leading-tight">{t.umbText}</h3>
                </div>
                <Btn to="/onboarding" variant="gold" className="mt-6 self-start">{t.umbCta}</Btn>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[#EFEAE2] py-20 sm:py-28 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading eyebrow={t.stepEyebrow} title={t.stepTitle} sub={t.stepSub} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {t.steps.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.07}>
                <div className="rounded-[6px] bg-white border border-[#1A1918]/6 p-7 h-full">
                  <span className="font-serif text-[2.4rem] text-[#6E6457]/30 leading-none">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-serif text-[1.3rem] text-[#0E0E0E] mt-3">{s.t}</h3>
                  <p className="text-[13.5px] text-[#5E5A54] leading-[1.65] mt-2">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center"><Btn to="/onboarding">{t.getStarted}</Btn></div>
        </div>
      </section>

      <CTASection title={t.ctaTitle} sub={t.ctaSub} ctaLabel={t.getStarted} image="/ui/look-6.jpg" />
    </MarketingLayout>
  );
}
