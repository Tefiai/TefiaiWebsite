import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Palette, Sparkles, Shirt, TrendingUp, Shirt as Closet,
  ShoppingBag, CalendarDays, Settings,
} from 'lucide-react';

const ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard, to: '/dashboard', active: true },
  { label: 'Color Intelligence', icon: Palette, to: '/color-analysis' },
  { label: 'Style Avatar', icon: Sparkles, to: '/style-avatar' },
  { label: 'Outfit Studio', icon: Shirt, to: '/virtual-try-on' },
  { label: 'Trend Forecast', icon: TrendingUp, to: '/trends' },
  { label: 'Closet Insights', icon: Closet, to: '/wardrobe' },
  { label: 'Shop For You', icon: ShoppingBag, to: '/pricing' },
  { label: 'Events', icon: CalendarDays, to: '/dashboard' },
  { label: 'Profile Settings', icon: Settings, to: '/profile' },
];

export default function SidebarNav() {
  const navigate = useNavigate();
  return (
    <aside className="w-full lg:w-64 shrink-0 lg:sticky lg:top-0 lg:h-screen bg-[#100D0A] border-r border-white/8 px-5 py-7 flex flex-col">
      <button onClick={() => navigate('/')} className="flex flex-col items-start leading-none mb-9 px-2">
        <span className="font-serif text-[1.15rem] tracking-[0.2em] uppercase text-white">Agent Tefi</span>
        <span className="text-[7.5px] tracking-[0.36em] text-[#B89A6B] uppercase mt-1">Personal Image Intelligence</span>
      </button>

      <nav className="flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
        {ITEMS.map((it) => {
          const Icon = it.icon;
          return (
            <button
              key={it.label}
              onClick={() => navigate(it.to)}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13px] whitespace-nowrap transition-colors duration-200 ${
                it.active ? 'bg-[#A8874A]/15 text-white' : 'text-white/55 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon size={16} className={it.active ? 'text-[#B89A6B]' : ''} />
              {it.label}
            </button>
          );
        })}
      </nav>

      <div className="hidden lg:block mt-auto pt-6">
        <div className="rounded-2xl bg-gradient-to-br from-[#A8874A]/25 to-transparent border border-white/8 p-4">
          <p className="text-white text-[13px] font-medium">Concierge styling</p>
          <p className="text-white/50 text-[11px] mt-1 leading-relaxed">Unlock a human stylist review every month.</p>
          <button onClick={() => navigate('/pricing')} className="mt-3 text-[10px] tracking-[0.14em] uppercase text-[#B89A6B] hover:text-white">Upgrade →</button>
        </div>
      </div>
    </aside>
  );
}
