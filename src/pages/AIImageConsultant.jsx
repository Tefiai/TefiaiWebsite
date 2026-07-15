import React from 'react';
import { useNavigate } from 'react-router-dom';
import MarketingLayout from '@/components/landing/v2/MarketingLayout';
import PageHero from '@/components/landing/v2/PageHero';
import CTASection from '@/components/landing/v2/CTASection';
import { SectionHeading, Reveal, Btn } from '@/components/landing/v2/ui';
import { Palette, Sparkles, ScanLine, Shirt, TrendingUp, ArrowUpRight, Check, Sun, Luggage, CalendarDays, Briefcase, Plane } from 'lucide-react';

// AgentTefi's flagship: the AI Image Consultant is the umbrella intelligence
// that orchestrates colour, style, closet, try-on and trends into one verdict.
const PILLARS = [
  { icon: Palette, title: 'Colour Analysis', desc: 'Your season, undertone and exact palette — decoded.', to: '/color-analysis' },
  { icon: Sparkles, title: 'Style Avatar', desc: 'A living digital twin of your taste, body and lifestyle.', to: '/style-avatar' },
  { icon: ScanLine, title: 'Closet Intelligence', desc: 'Every piece you own, understood and turned into outfits.', to: '/closet-scanner' },
  { icon: Shirt, title: 'Virtual Try-On', desc: 'See any look on someone real before you commit.', to: '/virtual-try-on' },
  { icon: TrendingUp, title: 'Trend Forecast', desc: "What's rising — filtered to what actually suits you.", to: '/trends' },
];

const STEPS = [
  { n: '01', title: 'Share yourself', desc: 'A few photos and a short intake — face, colouring, body, lifestyle and goals.' },
  { n: '02', title: 'AI reads everything', desc: 'Colour science, silhouette, proportion and taste are analysed in one pass.' },
  { n: '03', title: 'Your consultant decides', desc: 'One clear verdict: what to wear, what to buy, what to skip — and why.' },
  { n: '04', title: 'You show up right', desc: 'Every morning, every event, every trip — dressed with certainty.' },
];

const PROMISE = ['Face & colour analysis', 'Body & fit mapping', 'Daily outfit direction', 'Shopping that completes gaps', 'Event & travel styling', 'Trend-matched to you'];

// It knows trends and style, and organises your image for every part of life.
const OCCASIONS = [
  { icon: Sun, title: 'Everyday Style', desc: "The morning 'what do I wear' — answered before your coffee, every single day." },
  { icon: Luggage, title: 'Travel & Packing', desc: 'A capsule packing list built for your trip, climate and itinerary — nothing forgotten, nothing extra.' },
  { icon: CalendarDays, title: 'Events & Occasions', desc: 'Weddings, galas, dinners, dates — dressed exactly right for the moment and the room.' },
  { icon: Briefcase, title: 'Work & Interviews', desc: 'Show up with authority. Polished looks tuned to your role, industry and the impression you need.' },
  { icon: TrendingUp, title: 'Trend Radar', desc: "What's rising this season — filtered to only what genuinely suits you." },
  { icon: Plane, title: 'Life & Seasons', desc: 'New city, new job, new season, new you — your image plan evolves as your life does.' },
];

export default function AIImageConsultant() {
  const navigate = useNavigate();
  return (
    <MarketingLayout>
      <PageHero
        eyebrow="AI Image Consultant · Flagship"
        title="Your Personal"
        highlight="Image Consultant"
        sub="The one intelligence that ties it all together — face, colour, body, style, and goals — into a single, confident verdict on how you present to the world. This is AgentTefi's flagship."
        primary={{ label: 'Get Started', to: '/onboarding' }}
        secondary={{ label: 'See the Suite', to: '/pricing' }}
        image="/ui/look-2.jpg"
      />

      {/* The consultant, in motion — flagship video */}
      <section className="bg-[#17140F] py-20 sm:py-28 px-6 sm:px-10 overflow-hidden">
        <div className="max-w-[1100px] mx-auto text-center">
          <span className="text-[11px] tracking-[0.3em] uppercase text-[#B89A6B]">The Consultation</span>
          <h2 className="font-serif text-[2.1rem] sm:text-[3rem] leading-[1.08] text-white mt-4">One Consultant. Your Entire Image.</h2>
          <p className="text-white/55 text-[15px] leading-[1.7] mt-5 max-w-2xl mx-auto">Not five tools you juggle — one consultant that sees the whole picture and gives you the answer. Colour, cut, closet, and trend, resolved together.</p>
        </div>
        <Reveal>
          <div className="mt-12 mx-auto max-w-[900px] relative rounded-[26px] overflow-hidden bg-[#0c0a08] ring-1 ring-white/15 border border-white/15 shadow-[0_60px_120px_-40px_rgba(0,0,0,0.8)]" style={{ aspectRatio: '16 / 9' }}>
            <video src="/video/ai-image-consultant.mp4" autoPlay muted loop playsInline preload="none" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(12,10,8,0.35), transparent 55%)' }} />
            <span className="absolute top-4 left-4 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E8D4A8] animate-pulse-dot" />
              <span className="text-[9px] tracking-[0.16em] uppercase text-[#E8D4A8]">Live consultation</span>
            </span>
          </div>
        </Reveal>
        <div className="mt-10 mx-auto max-w-[820px] grid sm:grid-cols-2 gap-x-10 gap-y-3">
          {PROMISE.map((p) => (
            <div key={p} className="flex items-center gap-3">
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#E8D4A8] text-[#17140F] flex-shrink-0"><Check size={12} /></span>
              <span className="text-[13.5px] text-white/80">{p}</span>
            </div>
          ))}
        </div>
      </section>

      {/* For every occasion — the breadth */}
      <section className="bg-[#EDE6DB] py-20 sm:py-28 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading eyebrow="Whatever the occasion" title="It Organises Your Whole Image — For Life" sub="It knows trends and it knows your style, then organises it for every moment you dress for: the everyday, the trip, the event, the room, the season." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
            {OCCASIONS.map((o, i) => (
              <Reveal key={o.title} delay={i * 0.05}>
                <div className="h-full rounded-3xl bg-white border border-[#2A2420]/6 p-7 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(33,28,24,0.35)] transition-all duration-300">
                  <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[#A8874A]/12 text-[#8C6D35]"><o.icon size={20} /></span>
                  <h3 className="font-serif text-[1.3rem] text-[#211C18] mt-5">{o.title}</h3>
                  <p className="text-[13.5px] text-[#5A5249] leading-[1.65] mt-2">{o.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="text-center text-[13px] text-[#8C7B6B] mt-10 italic">Daily life, travel, work, events, seasons — one consultant, every occasion you need.</p>
        </div>
      </section>

      {/* What it orchestrates */}
      <section className="bg-[#F4EFE8] py-20 sm:py-28 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading eyebrow="Everything, in one intelligence" title="Five Disciplines, One Verdict" sub="Your consultant runs the full stack of image science — and reconciles it into a single answer you can act on." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <div onClick={() => navigate(p.to)} className="group cursor-pointer h-full rounded-3xl bg-white border border-[#2A2420]/6 p-7 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(33,28,24,0.35)] transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[#211C18] text-[#E8D4A8]"><p.icon size={20} /></span>
                    <ArrowUpRight size={18} className="text-[#A8874A] opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 transition-all duration-300" />
                  </div>
                  <h3 className="font-serif text-[1.4rem] text-[#211C18] mt-5">{p.title}</h3>
                  <p className="text-[13.5px] text-[#5A5249] leading-[1.65] mt-2">{p.desc}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <div className="h-full rounded-3xl bg-[#211C18] text-white p-7 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] tracking-[0.24em] uppercase text-[#E8D4A8]">The umbrella</p>
                  <h3 className="font-serif text-[1.5rem] mt-3 leading-tight">All of it, reconciled into one recommendation.</h3>
                </div>
                <Btn to="/onboarding" variant="gold" className="mt-6 self-start">Start My Consultation</Btn>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[#EDE6DB] py-20 sm:py-28 px-6 sm:px-10">
        <div className="max-w-[1320px] mx-auto">
          <SectionHeading eyebrow="The Workflow" title="From Photos to Verdict" sub="No stylist appointment, no guesswork. The consultation runs in minutes and stays with you." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.07}>
                <div className="rounded-3xl bg-white border border-[#2A2420]/6 p-7 h-full">
                  <span className="font-serif text-[2.4rem] text-[#A8874A]/30 leading-none">{s.n}</span>
                  <h3 className="font-serif text-[1.3rem] text-[#211C18] mt-3">{s.title}</h3>
                  <p className="text-[13.5px] text-[#5A5249] leading-[1.65] mt-2">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center"><Btn to="/onboarding">Get Started</Btn></div>
        </div>
      </section>

      <CTASection title="Meet the Most Considered Version of You." sub="Your AI Image Consultant is ready the moment you are — colour, style, and confidence, handled." ctaLabel="Get Started" image="/ui/look-6.jpg" />
    </MarketingLayout>
  );
}
