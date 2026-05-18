import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell
} from 'recharts';

const GOLD = '#C4A882';
const COLORS = ['#C4A882', '#A8874A', '#8B6F5E', '#7A5030', '#B8934A', '#6B5040'];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#1C1A17] border border-white/10 px-3 py-2 rounded-sm text-xs">
      <p className="text-white/40 mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="font-medium" style={{ color: p.color || GOLD }}>{p.value}</p>
      ))}
    </div>
  );
};

function buildDailyChart(signups, days = 30) {
  const map = {};
  for (let i = days - 1; i >= 0; i--) {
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
}

function buildWeeklyChart(signups) {
  const map = {};
  signups.forEach(s => {
    const d = new Date(s.created_date);
    const week = `W${Math.ceil(d.getDate() / 7)} ${d.toLocaleDateString('en', { month: 'short' })}`;
    map[week] = (map[week] || 0) + 1;
  });
  return Object.entries(map).slice(-8).map(([week, count]) => ({ week, count }));
}

function buildMonthlyChart(signups) {
  const map = {};
  signups.forEach(s => {
    const d = new Date(s.created_date);
    const key = d.toLocaleDateString('en', { year: 'numeric', month: 'short' });
    map[key] = (map[key] || 0) + 1;
  });
  return Object.entries(map).map(([month, count]) => ({ month, count }));
}

function buildCumulativeChart(signups) {
  const sorted = [...signups].sort((a, b) => new Date(a.created_date) - new Date(b.created_date));
  let cum = 0;
  return sorted.map(s => {
    cum++;
    const d = new Date(s.created_date);
    return { date: d.toLocaleDateString('en', { month: 'short', day: 'numeric' }), total: cum };
  });
}

export default function GrowthTab({ signups }) {
  const daily = useMemo(() => buildDailyChart(signups, 30), [signups]);
  const weekly = useMemo(() => buildWeeklyChart(signups), [signups]);
  const monthly = useMemo(() => buildMonthlyChart(signups), [signups]);
  const cumulative = useMemo(() => buildCumulativeChart(signups), [signups]);

  const chartBg = 'bg-[#141210] border border-white/8 rounded-sm p-5';

  return (
    <div className="space-y-4">
      {/* Cumulative growth */}
      <div className={chartBg}>
        <p className="text-[9px] tracking-[0.35em] uppercase text-white/30 mb-5">Cumulative Growth — All Time</p>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={cumulative}>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="date" tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 8 }} axisLine={false} tickLine={false} interval="preserveStartEnd" />
            <YAxis tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 9 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="total" stroke={GOLD} strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Daily */}
        <div className={chartBg}>
          <p className="text-[9px] tracking-[0.35em] uppercase text-white/30 mb-5">Daily Signups — Last 30 Days</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={daily} barSize={10}>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="date" tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 8 }} axisLine={false} tickLine={false} interval={4} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 9 }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(196,168,130,0.04)' }} />
              <Bar dataKey="count" fill={GOLD} fillOpacity={0.8} radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly */}
        <div className={chartBg}>
          <p className="text-[9px] tracking-[0.35em] uppercase text-white/30 mb-5">Weekly Signups</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weekly} barSize={20}>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="week" tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 9 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 9 }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(196,168,130,0.04)' }} />
              <Bar dataKey="count" fill="#A8874A" fillOpacity={0.8} radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly */}
        <div className={chartBg}>
          <p className="text-[9px] tracking-[0.35em] uppercase text-white/30 mb-5">Monthly Signups</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthly} barSize={28}>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 9 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 9 }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(196,168,130,0.04)' }} />
              <Bar dataKey="count" fill="#8B6F5E" fillOpacity={0.85} radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Source breakdown */}
        <div className={chartBg}>
          <p className="text-[9px] tracking-[0.35em] uppercase text-white/30 mb-5">Signup Source</p>
          {(() => {
            const counts = signups.reduce((acc, s) => {
              const v = s.signup_section || 'unknown';
              acc[v] = (acc[v] || 0) + 1;
              return acc;
            }, {});
            const data = Object.entries(counts).sort((a, b) => b[1] - a[1]);
            const total = signups.length || 1;
            return (
              <div className="space-y-3 mt-2">
                {data.map(([src, cnt], i) => (
                  <div key={src}>
                    <div className="flex justify-between mb-1">
                      <span className="text-white/60 text-xs capitalize">{src.replace('_', ' ')}</span>
                      <span className="text-[#C4A882] text-xs">{cnt} ({Math.round(cnt/total*100)}%)</span>
                    </div>
                    <div className="h-1 bg-white/6 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: COLORS[i % COLORS.length] }}
                        initial={{ width: 0 }}
                        animate={{ width: `${(cnt/total)*100}%` }}
                        transition={{ duration: 0.8, delay: i * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
}