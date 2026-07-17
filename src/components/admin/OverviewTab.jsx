import React, { useMemo } from 'react';
import { Users, TrendingUp, Calendar, Globe, Star, Award, Zap, BarChart2, MessageCircle, Languages } from 'lucide-react';
import StatCard from './StatCard';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const GOLD = '#C4A882';
const COLORS = ['#C4A882', '#8B6F5E', '#A8874A', '#7A5030', '#B8934A', '#6B5040', '#D4B892'];

function topEntry(obj) {
  const entries = Object.entries(obj);
  if (!entries.length) return '—';
  return entries.sort((a, b) => b[1] - a[1])[0][0];
}

function countByKey(arr, key) {
  return arr.reduce((acc, s) => {
    const v = s[key] || 'Unknown';
    acc[v] = (acc[v] || 0) + 1;
    return acc;
  }, {});
}

export default function OverviewTab({ signups }) {
  const now = new Date();
  const todayStr = now.toDateString();
  const weekAgo = new Date(now); weekAgo.setDate(now.getDate() - 7);
  const monthAgo = new Date(now); monthAgo.setMonth(now.getMonth() - 1);

  const todayCount = signups.filter(s => new Date(s.created_date).toDateString() === todayStr).length;
  const weekCount = signups.filter(s => new Date(s.created_date) >= weekAgo).length;
  const monthCount = signups.filter(s => new Date(s.created_date) >= monthAgo).length;

  const challengeCounts = countByKey(signups, 'wardrobe_challenge');
  const countryCounts = countByKey(signups, 'country');
  const langCounts = countByKey(signups, 'language');
  const deviceCounts = countByKey(signups, 'device_type');
  const sourceCounts = countByKey(signups, 'signup_section');
  const statusCounts = countByKey(signups, 'status');

  const topChallenge = topEntry(challengeCounts);
  const topCountry = topEntry(countryCounts);
  const topLang = topEntry(langCounts);
  const topReferrer = useMemo(() => {
    const sorted = [...signups].sort((a, b) => (b.referral_count || 0) - (a.referral_count || 0));
    const top = sorted[0];
    // only name a top referrer if they actually referred someone
    return top && (top.referral_count || 0) > 0 ? (top.full_name || top.email || '—') : '—';
  }, [signups]);
  const totalReferrals = signups.reduce((s, u) => s + (u.referral_count || 0), 0);

  // Last 14 days signups chart
  const signupsOverTime = useMemo(() => {
    const map = {};
    for (let i = 13; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const k = d.toLocaleDateString('en', { month: 'short', day: 'numeric' });
      map[k] = 0;
    }
    signups.forEach(s => {
      const d = new Date(s.created_date);
      const k = d.toLocaleDateString('en', { month: 'short', day: 'numeric' });
      if (map[k] !== undefined) map[k]++;
    });
    return Object.entries(map).map(([date, count]) => ({ date, count }));
  }, [signups]);

  const challengeChartData = Object.entries(challengeCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([name, value]) => ({ name: name.split(' ').slice(0, 2).join(' '), value }));

  const deviceData = Object.entries(deviceCounts).map(([name, value]) => ({ name, value }));
  const langData = Object.entries(langCounts).map(([name, value]) => ({ name: name.toUpperCase(), value }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="bg-[#1C1A17] border border-white/10 px-3 py-2 rounded-sm text-xs">
        <p className="text-white/50 mb-1">{label}</p>
        <p className="text-[#C4A882] font-medium">{payload[0].value} signups</p>
      </div>
    );
  };

  const PieTooltip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="bg-[#1C1A17] border border-white/10 px-3 py-2 rounded-sm text-xs">
        <p className="text-white/70">{payload[0].name}</p>
        <p className="text-[#C4A882] font-medium">{payload[0].value}</p>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Main stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <StatCard icon={Users} label="Total Signups" value={signups.length.toLocaleString()} color={GOLD} delay={0} />
        <StatCard icon={Calendar} label="Today" value={todayCount.toLocaleString()} sub="signups today" color="#A8874A" delay={0.05} />
        <StatCard icon={TrendingUp} label="This Week" value={weekCount.toLocaleString()} color="#8B6F5E" delay={0.1} />
        <StatCard icon={TrendingUp} label="This Month" value={monthCount.toLocaleString()} color="#B8934A" delay={0.15} />
        <StatCard icon={Star} label="Total Referrals" value={totalReferrals.toLocaleString()} color={GOLD} delay={0.2} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        <StatCard icon={Award} label="Top Referrer" value={topReferrer} color="#C4A882" delay={0.25} />
        <StatCard icon={Globe} label="Top Country" value={topCountry} color="#8B6F5E" delay={0.3} />
        <StatCard icon={MessageCircle} label="Top Challenge" value={topChallenge} color="#A8874A" delay={0.35} />
        <StatCard icon={Languages} label="Top Language" value={topLang === 'en' ? 'English' : topLang === 'es' ? 'Spanish' : topLang === 'pt' ? 'Portuguese' : topLang} color="#7A5030" delay={0.4} />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Signups over time */}
        <div className="lg:col-span-2 bg-[#141210] border border-white/8 rounded-sm p-5">
          <p className="text-[9px] tracking-[0.35em] uppercase text-white/30 mb-5">Signups — Last 14 Days</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={signupsOverTime} barSize={16}>
              <XAxis dataKey="date" tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 9 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 9 }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(196,168,130,0.04)' }} />
              <Bar dataKey="count" fill={GOLD} fillOpacity={0.85} radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Language breakdown */}
        <div className="bg-[#141210] border border-white/8 rounded-sm p-5">
          <p className="text-[9px] tracking-[0.35em] uppercase text-white/30 mb-5">Language Breakdown</p>
          {langData.length === 0 ? (
            <p className="text-white/20 text-xs text-center mt-12">No data yet</p>
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={langData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" paddingAngle={3}>
                  {langData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip content={<PieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          )}
          <div className="flex flex-wrap gap-3 mt-3">
            {langData.map((d, i) => (
              <div key={d.name} className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                <span className="text-white/40 text-[10px]">{d.name} ({d.value})</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Device + Challenge charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Challenge breakdown */}
        <div className="bg-[#141210] border border-white/8 rounded-sm p-5">
          <p className="text-[9px] tracking-[0.35em] uppercase text-white/30 mb-5">Challenge Breakdown</p>
          {challengeChartData.length === 0 ? (
            <p className="text-white/20 text-xs text-center mt-8">No data yet</p>
          ) : (
            <div className="space-y-3">
              {challengeChartData.map((d, i) => {
                const max = challengeChartData[0].value;
                const pct = Math.round((d.value / max) * 100);
                return (
                  <div key={d.name}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-white/60 text-xs">{d.name}</span>
                      <span className="text-[#C4A882] text-xs font-medium">{d.value}</span>
                    </div>
                    <div className="h-1 bg-white/6 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: COLORS[i % COLORS.length] }}
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, delay: i * 0.1 }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Device + Status */}
        <div className="bg-[#141210] border border-white/8 rounded-sm p-5">
          <p className="text-[9px] tracking-[0.35em] uppercase text-white/30 mb-5">Device Type</p>
          {deviceData.length === 0 ? (
            <p className="text-white/20 text-xs text-center mt-8">No device data yet</p>
          ) : (
            <div className="space-y-3 mb-6">
              {deviceData.map((d, i) => {
                const total = deviceData.reduce((s, x) => s + x.value, 0);
                const pct = Math.round((d.value / total) * 100);
                return (
                  <div key={d.name}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-white/60 text-xs capitalize">{d.name}</span>
                      <span className="text-[#C4A882] text-xs font-medium">{pct}%</span>
                    </div>
                    <div className="h-1 bg-white/6 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: COLORS[i % COLORS.length] }}
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, delay: i * 0.12 }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          <div className="pt-4 border-t border-white/5">
            <p className="text-[9px] tracking-[0.35em] uppercase text-white/20 mb-3">User Status</p>
            <div className="flex flex-wrap gap-2">
              {Object.entries(statusCounts).map(([status, count]) => (
                <div key={status} className="flex items-center gap-1.5 bg-white/4 border border-white/8 px-3 py-1.5 rounded-sm">
                  <span className="text-white/50 text-[10px] capitalize">{status}</span>
                  <span className="text-[#C4A882] text-[10px] font-medium">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}