import React from 'react';
import { useNavigate } from 'react-router-dom';
import SidebarNav from '@/components/landing/v2/SidebarNav';
import { ProgressRing } from '@/components/landing/v2/ui';
import { IMG } from '@/lib/v2assets';
import { DASHBOARD_METRICS as DM, RECOMMENDED, TODAYS_LOOK, DASHBOARD_EVENTS } from '@/lib/mockData';
import { CalendarDays, Check, ArrowUpRight } from 'lucide-react';

export default function DashboardV2() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#14110D] text-white font-sans antialiased lg:flex">
      <SidebarNav />

      <div className="flex-1 min-w-0">
        {/* topbar */}
        <header className="flex items-center justify-between gap-4 px-6 sm:px-10 py-6 border-b border-white/8">
          <div>
            <h1 className="font-serif text-[1.8rem] sm:text-[2.1rem] leading-tight">Welcome back, Tefi</h1>
            <p className="text-white/45 text-[13.5px] mt-1">Here's your image intelligence overview.</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/profile')} className="hidden sm:block text-[11px] tracking-[0.12em] uppercase text-white/55 hover:text-white">Profile</button>
            <img src={IMG.heroPortrait} alt="Tefi" className="w-11 h-11 rounded-full object-cover border border-white/15" />
          </div>
        </header>

        <div className="px-6 sm:px-10 py-8 space-y-8">
          {/* score rings + event */}
          <div className="grid lg:grid-cols-[1.6fr_1fr] gap-5">
            <div className="rounded-3xl bg-white/[0.03] border border-white/8 p-7">
              <p className="text-[11px] tracking-[0.16em] uppercase text-white/40 mb-7">Image Intelligence Scores</p>
              <div className="grid grid-cols-3 gap-4">
                <ProgressRing value={DM.colorMatchScore} label="Color Match" sublabel="Excellent" />
                <ProgressRing value={DM.trendMatch} label="Trend Match" sublabel="Good" />
                <ProgressRing value={DM.outfitConfidence} label="Outfit Confidence" sublabel="Very Good" />
              </div>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#A8874A]/25 to-transparent border border-white/8 p-7">
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#B89A6B] mb-5 flex items-center gap-2"><CalendarDays size={15} /> Upcoming Events</p>
              <div className="space-y-3">
                {DASHBOARD_EVENTS.map((e, i) => (
                  <div key={e.title} className={`flex items-center justify-between rounded-2xl px-4 py-3.5 ${i === 0 ? 'bg-white/10' : 'bg-white/[0.03]'}`}>
                    <div>
                      <p className="text-[14px] font-medium">{e.title}</p>
                      <p className="text-[11.5px] text-white/45">{e.date}</p>
                    </div>
                    {i === 0 && <span className="text-[10px] tracking-[0.12em] uppercase text-[#B89A6B]">Style me</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* recommended */}
          <div>
            <p className="text-[11px] tracking-[0.16em] uppercase text-white/40 mb-4">Recommended For You</p>
            <div className="grid sm:grid-cols-3 gap-5">
              {RECOMMENDED.map((r) => (
                <div key={r.title} className="group rounded-3xl overflow-hidden bg-white/[0.03] border border-white/8 hover:border-white/20 transition-colors">
                  <div className="aspect-[16/10] overflow-hidden relative">
                    <img src={r.img} alt={r.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#14110D]/70 grid place-items-center text-white/80"><ArrowUpRight size={15} /></span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-[1.2rem]">{r.title}</h3>
                    <p className="text-white/45 text-[13px] mt-1.5">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* today's look */}
          <div className="rounded-3xl bg-white/[0.03] border border-white/8 overflow-hidden grid md:grid-cols-[0.85fr_1.15fr]">
            <div className="relative min-h-[300px]">
              <img src={TODAYS_LOOK.img} alt="Today's look" className="absolute inset-0 w-full h-full object-cover" />
            </div>
            <div className="p-8">
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#B89A6B]">Today's Look</p>
              <h2 className="font-serif text-[1.9rem] mt-2">Dinner-ready, effortlessly you.</h2>
              <div className="flex flex-wrap gap-2 mt-5">
                {TODAYS_LOOK.items.map((it) => <span key={it} className="text-[12px] rounded-full bg-white/8 px-3.5 py-1.5 text-white/80">{it}</span>)}
              </div>
              <p className="text-[11px] tracking-[0.16em] uppercase text-white/40 mt-7 mb-3">Why This Works</p>
              <ul className="space-y-2.5">
                {TODAYS_LOOK.why.map((w) => (
                  <li key={w} className="flex items-start gap-3 text-[14px] text-white/80">
                    <Check size={15} className="text-[#B89A6B] mt-0.5 shrink-0" />{w}
                  </li>
                ))}
              </ul>
              <button onClick={() => navigate('/virtual-try-on')} className="mt-7 inline-flex rounded-full bg-[#A8874A] text-[#17140F] text-[12px] tracking-[0.12em] uppercase font-semibold px-6 py-3 hover:bg-[#c0a063] transition-colors">View Looks</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
