import React from 'react';
import { motion } from 'framer-motion';

const COLORS = ['#C4A882', '#A8874A', '#8B6F5E', '#7A5030', '#B8934A', '#6B5040', '#D4B892'];

function InsightBar({ label, count, max, color, i }) {
  const pct = max > 0 ? Math.round((count / max) * 100) : 0;
  return (
    <div>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-white/65 text-xs">{label}</span>
        <span className="text-[10px] font-medium" style={{ color }}>{count}</span>
      </div>
      <div className="h-1 bg-white/6 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.9, delay: i * 0.08 }}
        />
      </div>
    </div>
  );
}

function InsightCard({ title, counts, emptyMsg = 'No data yet' }) {
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const max = entries[0]?.[1] || 1;
  return (
    <div className="bg-[#141210] border border-white/8 rounded-sm p-5">
      <p className="text-[9px] tracking-[0.35em] uppercase text-white/30 mb-5">{title}</p>
      {entries.length === 0 ? (
        <p className="text-white/20 text-xs text-center py-6">{emptyMsg}</p>
      ) : (
        <div className="space-y-3.5">
          {entries.map(([k, v], i) => (
            <InsightBar key={k} label={k} count={v} max={max} color={COLORS[i % COLORS.length]} i={i} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function InsightsTab({ signups }) {
  function countByKey(key) {
    return signups.reduce((acc, s) => {
      const v = s[key];
      if (v) acc[v] = (acc[v] || 0) + 1;
      return acc;
    }, {});
  }

  const challengeCounts = countByKey('wardrobe_challenge');
  const langCounts = countByKey('language');
  const sourceCounts = countByKey('referral_source');
  const deviceCounts = countByKey('device_type');
  const statusCounts = countByKey('status');
  const sectionCounts = countByKey('signup_section');
  const campaignCounts = countByKey('utm_campaign');
  const rewardCounts = countByKey('reward_tier');

  // Map language codes to names
  const langNames = { en: 'English', es: 'Spanish', pt: 'Portuguese' };
  const langCountsNamed = Object.entries(langCounts).reduce((acc, [k, v]) => {
    acc[langNames[k] || k] = v;
    return acc;
  }, {});

  // Market segments based on country + language
  const segments = {};
  signups.forEach(s => {
    const country = s.country || 'Unknown';
    const lang = langNames[s.language] || s.language || 'Unknown';
    const key = `${country} (${lang})`;
    segments[key] = (segments[key] || 0) + 1;
  });
  const topSegments = Object.entries(segments).sort((a, b) => b[1] - a[1]).slice(0, 8).reduce((acc, [k, v]) => { acc[k] = v; return acc; }, {});

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-[#141210] border border-white/8 rounded-sm px-5 py-4">
        <p className="text-[9px] tracking-[0.35em] uppercase text-white/30 mb-1">User Insights</p>
        <p className="text-white/50 text-xs">Market intelligence derived from {signups.length} signups</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <InsightCard title="Wardrobe Challenges" counts={challengeCounts} emptyMsg="No challenge data yet" />
        <InsightCard title="Languages" counts={langCountsNamed} emptyMsg="No language data yet" />
        <InsightCard title="Device Types" counts={deviceCounts} emptyMsg="No device data yet" />
        <InsightCard title="Signup Sections" counts={sectionCounts} emptyMsg="No section data yet" />
        <InsightCard title="User Status Distribution" counts={statusCounts} emptyMsg="No status data yet" />
        <InsightCard title="Referral Sources" counts={sourceCounts} emptyMsg="No referral source data yet" />
        <InsightCard title="UTM Campaigns" counts={campaignCounts} emptyMsg="No campaign data yet" />
        <InsightCard title="Reward Tiers Unlocked" counts={rewardCounts} emptyMsg="No reward data yet" />
        <InsightCard title="Top Market Segments" counts={topSegments} emptyMsg="No segment data yet" />
      </div>
    </div>
  );
}