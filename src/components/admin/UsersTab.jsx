import React, { useState, useMemo } from 'react';
import { Search, X, Download, ChevronDown, ChevronUp, UserPlus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import UserProfileModal from './UserProfileModal';
import { base44 } from '@/api/base44Client';

const STATUS_COLORS = {
  new: '#8B6F5E', contacted: '#A8874A', qualified: '#C4A882',
  vip: '#D4B892', influencer: '#B8934A', investor: '#FAC88A',
  tester: '#7A5030', deleted: '#444'
};
const LANG_NAMES = { en: 'EN', es: 'ES', pt: 'PT' };

export default function UsersTab({ signups, onSignupsChange }) {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterLang, setFilterLang] = useState('all');
  const [filterCountry, setFilterCountry] = useState('all');
  const [sortDir, setSortDir] = useState('desc');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showAddUser, setShowAddUser] = useState(false);
  const [newUser, setNewUser] = useState({ full_name: '', email: '', country: '', language: 'en', status: 'new' });
  const [addingUser, setAddingUser] = useState(false);

  const countries = useMemo(() => [...new Set(signups.map(s => s.country).filter(Boolean))].sort(), [signups]);
  const statuses = ['all', 'new', 'contacted', 'qualified', 'vip', 'influencer', 'investor', 'tester', 'deleted'];
  const langs = ['all', 'en', 'es', 'pt'];

  const filtered = useMemo(() => {
    let list = [...signups];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(s =>
        (s.full_name || '').toLowerCase().includes(q) ||
        (s.email || '').toLowerCase().includes(q) ||
        (s.country || '').toLowerCase().includes(q)
      );
    }
    if (filterStatus !== 'all') list = list.filter(s => (s.status || 'new') === filterStatus);
    if (filterLang !== 'all') list = list.filter(s => s.language === filterLang);
    if (filterCountry !== 'all') list = list.filter(s => s.country === filterCountry);
    list.sort((a, b) => {
      const da = new Date(a.created_date), db = new Date(b.created_date);
      return sortDir === 'desc' ? db - da : da - db;
    });
    return list;
  }, [signups, search, filterStatus, filterLang, filterCountry, sortDir]);

  const exportCSV = () => {
    const headers = ['Name', 'Email', 'Country', 'City', 'Language', 'Challenge', 'Referral Code', 'Referred By', 'Referral Count', 'Status', 'Device', 'Signup Section', 'UTM Source', 'UTM Campaign', 'Date'];
    const rows = filtered.map(s => [
      s.full_name || '', s.email || '', s.country || '', s.city || '',
      s.language || '', s.wardrobe_challenge || '', s.referral_code || '',
      s.referred_by || '', s.referral_count || 0, s.status || 'new',
      s.device_type || '', s.signup_section || '', s.utm_source || '',
      s.utm_campaign || '', new Date(s.created_date).toLocaleString(),
    ]);
    const csv = [headers, ...rows].map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'agenttefi-users.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  const handleUpdate = (updated) => {
    const next = signups.map(s => s.id === updated.id ? updated : s);
    onSignupsChange(next);
    setSelectedUser(updated);
  };

  const handleDelete = (id) => {
    onSignupsChange(signups.filter(s => s.id !== id));
  };

  const handleAddUser = async () => {
    if (!newUser.email) return;
    setAddingUser(true);
    const created = await base44.entities.WaitlistSignup.create({ ...newUser, signup_section: 'other' });
    onSignupsChange([created, ...signups]);
    setShowAddUser(false);
    setNewUser({ full_name: '', email: '', country: '', language: 'en', status: 'new' });
    setAddingUser(false);
  };

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="bg-[#141210] border border-white/8 rounded-sm p-4">
        <div className="flex flex-wrap gap-3 items-center">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/25" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search name, email, country..."
              className="w-full pl-9 pr-8 py-2.5 bg-white/6 border border-white/8 text-xs text-white/70 placeholder:text-white/20 focus:outline-none focus:border-[#C4A882]/30 rounded-sm"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-2.5 top-1/2 -translate-y-1/2">
                <X size={11} className="text-white/30 hover:text-white/60" />
              </button>
            )}
          </div>

          {/* Filters */}
          {[
            { label: 'Status', value: filterStatus, onChange: setFilterStatus, options: statuses },
            { label: 'Language', value: filterLang, onChange: setFilterLang, options: langs.map(l => ({ value: l, label: l === 'all' ? 'All Lang' : l.toUpperCase() })) },
          ].map(f => (
            <select
              key={f.label}
              value={f.value}
              onChange={e => f.onChange(e.target.value)}
              className="bg-white/6 border border-white/8 text-xs text-white/60 px-3 py-2.5 focus:outline-none focus:border-[#C4A882]/30 rounded-sm"
            >
              {f.options.map(o => {
                const v = typeof o === 'string' ? o : o.value;
                const l = typeof o === 'string' ? (o === 'all' ? `All ${f.label}` : o) : o.label;
                return <option key={v} value={v} className="bg-[#141210] capitalize">{l}</option>;
              })}
            </select>
          ))}

          {countries.length > 0 && (
            <select
              value={filterCountry}
              onChange={e => setFilterCountry(e.target.value)}
              className="bg-white/6 border border-white/8 text-xs text-white/60 px-3 py-2.5 focus:outline-none focus:border-[#C4A882]/30 rounded-sm"
            >
              <option value="all">All Countries</option>
              {countries.map(c => <option key={c} value={c} className="bg-[#141210]">{c}</option>)}
            </select>
          )}

          <button
            onClick={() => setSortDir(d => d === 'desc' ? 'asc' : 'desc')}
            className="flex items-center gap-1.5 text-white/35 hover:text-white/70 text-xs transition-colors px-2"
          >
            {sortDir === 'desc' ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
            Date
          </button>

          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={() => setShowAddUser(v => !v)}
              className="flex items-center gap-1.5 text-[#C4A882]/60 hover:text-[#C4A882] text-xs transition-colors"
            >
              <UserPlus size={13} />
              Add
            </button>
            <button
              onClick={exportCSV}
              className="flex items-center gap-1.5 text-[#C4A882]/60 hover:text-[#C4A882] text-xs transition-colors"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
              Export CSV
            </button>
          </div>
        </div>

        {/* Add user form */}
        <AnimatePresence>
          {showAddUser && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="mt-4 pt-4 border-t border-white/6 grid grid-cols-2 sm:grid-cols-5 gap-2">
                <input type="text" placeholder="Full name" value={newUser.full_name} onChange={e => setNewUser(v => ({...v, full_name: e.target.value}))}
                  className="bg-white/6 border border-white/8 text-xs text-white/70 px-3 py-2 focus:outline-none focus:border-[#C4A882]/30 rounded-sm placeholder:text-white/20" />
                <input type="email" placeholder="Email *" value={newUser.email} onChange={e => setNewUser(v => ({...v, email: e.target.value}))}
                  className="bg-white/6 border border-white/8 text-xs text-white/70 px-3 py-2 focus:outline-none focus:border-[#C4A882]/30 rounded-sm placeholder:text-white/20" />
                <input type="text" placeholder="Country" value={newUser.country} onChange={e => setNewUser(v => ({...v, country: e.target.value}))}
                  className="bg-white/6 border border-white/8 text-xs text-white/70 px-3 py-2 focus:outline-none focus:border-[#C4A882]/30 rounded-sm placeholder:text-white/20" />
                <select value={newUser.language} onChange={e => setNewUser(v => ({...v, language: e.target.value}))}
                  className="bg-white/6 border border-white/8 text-xs text-white/60 px-3 py-2 focus:outline-none rounded-sm">
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="pt">Portuguese</option>
                </select>
                <button onClick={handleAddUser} disabled={addingUser || !newUser.email}
                  className="px-3 py-2 text-[10px] tracking-[0.2em] uppercase text-white rounded-sm disabled:opacity-40 hover:opacity-80 transition-opacity"
                  style={{ background: 'linear-gradient(135deg, #B8934A 0%, #7A5030 100%)' }}>
                  {addingUser ? '...' : 'Add'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Results label */}
      <div className="flex items-center justify-between px-1">
        <p className="text-white/25 text-[10px]">{filtered.length} of {signups.length} users</p>
      </div>

      {/* Table */}
      <div className="bg-[#141210] border border-white/8 rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/6">
                {['#', 'Name', 'Email', 'Country', 'Lang', 'Refs', 'Challenge', 'Status', 'Date', ''].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-[8px] tracking-[0.3em] uppercase text-white/25 font-normal whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/4">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={10} className="text-center text-white/20 text-xs py-16">
                    {signups.length === 0 ? 'No signups yet' : 'No results found'}
                  </td>
                </tr>
              ) : filtered.map((s, i) => (
                <motion.tr
                  key={s.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: Math.min(i * 0.02, 0.3) }}
                  className="hover:bg-white/3 transition-colors cursor-pointer"
                  onClick={() => setSelectedUser(s)}
                >
                  <td className="px-4 py-3.5 text-white/20 text-[10px]">{filtered.length - i}</td>
                  <td className="px-4 py-3.5 text-white/80 text-sm whitespace-nowrap">{s.full_name || '—'}</td>
                  <td className="px-4 py-3.5 text-white/40 text-xs max-w-[160px] truncate">{s.email}</td>
                  <td className="px-4 py-3.5 text-white/40 text-xs whitespace-nowrap">{s.country || '—'}</td>
                  <td className="px-4 py-3.5">
                    <span className="text-[9px] tracking-[0.2em] text-white/30 uppercase">{LANG_NAMES[s.language] || '—'}</span>
                  </td>
                  <td className="px-4 py-3.5 text-[#C4A882] text-sm font-medium">{s.referral_count || 0}</td>
                  <td className="px-4 py-3.5 text-white/35 text-xs max-w-[120px] truncate">{s.wardrobe_challenge || '—'}</td>
                  <td className="px-4 py-3.5">
                    <span
                      className="text-[8px] tracking-[0.2em] uppercase px-2 py-1 rounded-sm"
                      style={{ color: STATUS_COLORS[s.status || 'new'], background: `${STATUS_COLORS[s.status || 'new']}18` }}
                    >
                      {s.status || 'new'}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-white/25 text-[10px] whitespace-nowrap">
                    {new Date(s.created_date).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-white/20 text-xs hover:text-[#C4A882] transition-colors">→</span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* User profile modal */}
      {selectedUser && (
        <UserProfileModal
          user={selectedUser}
          allSignups={signups}
          onClose={() => setSelectedUser(null)}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}