import React from 'react';
import { LogOut, RefreshCw } from 'lucide-react';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'growth', label: 'Growth' },
  { id: 'users', label: 'Users' },
  { id: 'referrals', label: 'Referrals' },
  { id: 'insights', label: 'Insights' },
  { id: 'countries', label: 'Countries' },
];

export default function AdminTopBar({ activeTab, onTabChange, onSignOut, onRefresh, loading }) {
  return (
    <div className="bg-[#0D0B09] border-b border-white/6 sticky top-0 z-50">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-8">
        {/* Top row */}
        <div className="flex items-center justify-between py-3 border-b border-white/4">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 rounded-full border border-[#C4A882]/30 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-[#C4A882]" />
            </div>
            <span className="font-serif text-base text-white">Agent<span className="text-[#C4A882]">Tefi</span></span>
            <span className="text-white/20 text-xs hidden sm:inline">/ Command Center</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onRefresh}
              disabled={loading}
              className="flex items-center gap-1.5 text-white/30 hover:text-white/70 transition-colors text-xs"
            >
              <RefreshCw size={12} className={loading ? 'animate-spin' : ''} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              onClick={onSignOut}
              className="flex items-center gap-1.5 text-white/30 hover:text-white/70 transition-colors text-xs"
            >
              <LogOut size={12} />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
        {/* Nav tabs */}
        <div className="flex gap-0 overflow-x-auto scrollbar-hide">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`px-4 sm:px-6 py-3 text-[10px] tracking-[0.3em] uppercase whitespace-nowrap transition-all duration-200 border-b-2 ${
                activeTab === tab.id
                  ? 'text-[#C4A882] border-[#C4A882]'
                  : 'text-white/30 border-transparent hover:text-white/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}