import React, { useState, useEffect, useMemo } from 'react';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Download, Users, TrendingUp, Calendar, Lock, Search, X } from 'lucide-react';

const ADMIN_PASSWORD = 'agenttefi2026';

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState('');
  const [pwError, setPwError] = useState(false);
  const [signups, setSignups] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (pw === ADMIN_PASSWORD) { setAuthed(true); }
    else { setPwError(true); setTimeout(() => setPwError(false), 2000); }
  };

  useEffect(() => {
    if (!authed) return;
    setLoading(true);
    base44.entities.WaitlistSignup.list('-created_date', 500)
      .then(data => setSignups(data))
      .finally(() => setLoading(false));
  }, [authed]);

  const today = new Date().toDateString();
  const todayCount = signups.filter(s => new Date(s.created_date).toDateString() === today).length;
  const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 7);
  const weekCount = signups.filter(s => new Date(s.created_date) >= weekAgo).length;

  const challengeCounts = signups.reduce((acc, s) => {
    if (s.wardrobe_challenge) acc[s.wardrobe_challenge] = (acc[s.wardrobe_challenge] || 0) + 1;
    return acc;
  }, {});

  const filtered = useMemo(() => {
    if (!search.trim()) return signups;
    const q = search.toLowerCase();
    return signups.filter(s =>
      (s.full_name || s.first_name || '').toLowerCase().includes(q) ||
      (s.email || '').toLowerCase().includes(q) ||
      (s.referral_source || '').toLowerCase().includes(q) ||
      (s.signup_section || '').toLowerCase().includes(q) ||
      (s.wardrobe_challenge || '').toLowerCase().includes(q)
    );
  }, [signups, search]);

  const exportCSV = () => {
    const headers = ['Name', 'Email', 'Challenge', 'Referral', 'Section', 'Date'];
    const rows = signups.map(s => [
      s.full_name || s.first_name || '',
      s.email,
      s.wardrobe_challenge || '',
      s.referral_source || '',
      s.signup_section || '',
      new Date(s.created_date).toLocaleString(),
    ]);
    const csv = [headers, ...rows].map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'agenttefi-waitlist.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  if (!authed) {
    return (
      <div className="min-h-screen bg-[#1C1A17] flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm"
        >
          <div className="flex items-center gap-2.5 mb-10">
            <span className="font-serif text-xl text-white">Agent<span className="text-[#C4A882]">Tefi</span></span>
            <span className="text-white/20 text-sm">/ Admin</span>
          </div>
          <form onSubmit={handleLogin} className="flex flex-col gap-3">
            <div className="flex items-center gap-2 mb-2">
              <Lock size={14} className="text-[#C4A882]" />
              <p className="text-white/60 text-sm">Enter admin password</p>
            </div>
            <input
              type="password"
              value={pw}
              onChange={e => setPw(e.target.value)}
              placeholder="Password"
              className={`w-full px-5 py-3.5 bg-white/15 border text-sm text-white placeholder:text-white/35 focus:outline-none transition-colors duration-200 min-h-[48px] ${pwError ? 'border-red-500/60' : 'border-white/20 focus:border-[#C4A882]/60'}`}
              style={{ borderRadius: '2px' }}
              autoFocus
            />
            {pwError && <p className="text-red-400 text-xs">Incorrect password.</p>}
            <button
              type="submit"
              className="w-full py-3.5 text-[10px] tracking-[0.25em] uppercase font-medium text-white min-h-[48px]"
              style={{ background: 'linear-gradient(135deg, #B8934A 0%, #7A5030 100%)', borderRadius: '2px' }}
            >
              Enter
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] font-sans">
      {/* Top bar */}
      <div className="bg-[#1C1A17] px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-serif text-xl text-white">Agent<span className="text-[#C4A882]">Tefi</span></span>
          <span className="text-white/25 text-sm">/ Admin Dashboard</span>
        </div>
        <button
          onClick={() => setAuthed(false)}
          className="text-white/30 text-xs hover:text-white/60 transition-colors"
        >
          Sign out
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-10">

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {[
            { icon: Users, label: 'Total Waitlist', value: loading ? '—' : signups.length.toLocaleString(), color: '#C4A882' },
            { icon: Calendar, label: 'Today', value: loading ? '—' : todayCount.toLocaleString(), color: '#8B6F5E' },
            { icon: TrendingUp, label: 'This Week', value: loading ? '—' : weekCount.toLocaleString(), color: '#A8874A' },
            { icon: TrendingUp, label: 'With Referral', value: loading ? '—' : signups.filter(s => s.referral_source).length.toLocaleString(), color: '#7A5030' },
          ].map((stat, i) => (
            <div key={i} className="bg-white border border-[#E8E0D4] px-6 py-5" style={{ borderRadius: '3px' }}>
              <stat.icon size={16} className="mb-3" style={{ color: stat.color }} />
              <p className="font-serif text-3xl text-[#1C1A17] mb-1">{stat.value}</p>
              <p className="text-[#8B6F5E] text-xs">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Top challenges */}
        {Object.keys(challengeCounts).length > 0 && (
          <div className="bg-white border border-[#E8E0D4] px-6 py-6 mb-6" style={{ borderRadius: '3px' }}>
            <p className="text-[9px] tracking-[0.4em] uppercase text-[#8B6F5E] mb-5">Top Challenges</p>
            <div className="flex flex-wrap gap-3">
              {Object.entries(challengeCounts).sort((a, b) => b[1] - a[1]).map(([k, v]) => (
                <div key={k} className="flex items-center gap-2 bg-[#F5F0E8] border border-[#E8E0D4] px-4 py-2" style={{ borderRadius: '2px' }}>
                  <span className="text-[#1C1A17] text-sm">{k}</span>
                  <span className="font-serif text-[#C4A882] text-sm font-medium">{v}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Table */}
        <div className="bg-white border border-[#E8E0D4] overflow-hidden" style={{ borderRadius: '3px' }}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4 border-b border-[#E8E0D4]">
            <div className="flex items-center gap-3">
              <p className="text-[9px] tracking-[0.4em] uppercase text-[#8B6F5E]">All Signups</p>
              {search && <span className="text-[9px] text-[#C4A882]">({filtered.length} results)</span>}
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8B6F5E]" />
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search name, email..."
                  className="pl-8 pr-8 py-2 text-xs border border-[#E8E0D4] focus:outline-none focus:border-[#C4A882]/50 w-48 text-[#1C1A17]"
                  style={{ borderRadius: '2px' }}
                />
                {search && (
                  <button onClick={() => setSearch('')} className="absolute right-2 top-1/2 -translate-y-1/2">
                    <X size={11} className="text-[#8B6F5E]" />
                  </button>
                )}
              </div>
              <button
                onClick={exportCSV}
                className="flex items-center gap-2 text-[10px] tracking-[0.15em] uppercase text-[#C4A882] hover:text-[#7A5030] transition-colors whitespace-nowrap"
              >
                <Download size={13} />
                Export CSV
              </button>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-6 h-6 border-2 border-[#E8E0D4] border-t-[#C4A882] rounded-full animate-spin" />
            </div>
          ) : signups.length === 0 ? (
            <p className="text-center text-[#8B6F5E] py-16 text-sm">No signups yet.</p>
          ) : filtered.length === 0 ? (
            <p className="text-center text-[#8B6F5E] py-16 text-sm">No results for "{search}".</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-[#FAF8F5] border-b border-[#E8E0D4]">
                  <tr>
                    {['#', 'Name', 'Email', 'Challenge', 'Referral', 'Section', 'Date'].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-[8px] tracking-[0.3em] uppercase text-[#8B6F5E] font-normal whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((s, i) => (
                    <tr key={s.id} className="border-b border-[#F5F0E8] hover:bg-[#FAF8F5] transition-colors">
                      <td className="px-5 py-3.5 text-[#8B6F5E] text-xs">{filtered.length - i}</td>
                      <td className="px-5 py-3.5 text-[#1C1A17] font-medium whitespace-nowrap">{s.full_name || s.first_name || '—'}</td>
                      <td className="px-5 py-3.5 text-[#8B6F5E]">{s.email}</td>
                      <td className="px-5 py-3.5 text-[#8B6F5E] text-xs whitespace-nowrap">{s.wardrobe_challenge || '—'}</td>
                      <td className="px-5 py-3.5 text-[#8B6F5E] text-xs">{s.referral_source || '—'}</td>
                      <td className="px-5 py-3.5 text-[#8B6F5E] text-xs">{s.signup_section || '—'}</td>
                      <td className="px-5 py-3.5 text-[#8B6F5E] text-xs whitespace-nowrap">{new Date(s.created_date).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}