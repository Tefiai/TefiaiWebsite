import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Zap, Gift } from 'lucide-react';
import StatCard from './StatCard';

const TIERS = [
  { key: '1_month', label: '1 Month Free', min: 3, color: '#8B6F5E' },
  { key: '3_months', label: '3 Months Free', min: 7, color: '#A8874A' },
  { key: '6_months', label: '6 Months Free', min: 15, color: '#B8934A' },
  { key: 'lifetime_50', label: 'Lifetime 50% Off', min: 30, color: '#C4A882' },
  { key: 'lifetime_free', label: 'Lifetime Free Premium', min: 100, color: '#D4B892' },
];

export default function ReferralsTab({ signups }) {
  const topReferrers = useMemo(() => {
    return [...signups]
      .filter(s => (s.referral_count || 0) > 0)
      .sort((a, b) => (b.referral_count || 0) - (a.referral_count || 0))
      .slice(0, 20);
  }, [signups]);

  const totalReferrals = signups.reduce((s, u) => s + (u.referral_count || 0), 0);
  const usersWithReferrals = signups.filter(s => (s.referral_count || 0) > 0).length;
  const viralCoeff = signups.length > 0 ? (totalReferrals / signups.length).toFixed(2) : '0.00';

  const tierCounts = useMemo(() => {
    return TIERS.reduce((acc, t) => {
      acc[t.key] = signups.filter(s => (s.referral_count || 0) >= t.min).length;
      return acc;
    }, {});
  }, [signups]);

  function getReferredUsers(user) {
    return signups.filter(s => s.referred_by === user.referral_code);
  }

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={Users} label="Total Referrals" value={totalReferrals.toLocaleString()} color="#C4A882" />
        <StatCard icon={Zap} label="Active Referrers" value={usersWithReferrals.toLocaleString()} color="#A8874A" delay={0.05} />
        <StatCard icon={Award} label="Viral Coefficient" value={viralCoeff} sub="referrals per user" color="#8B6F5E" delay={0.1} />
        <StatCard icon={Gift} label="Top Referrer Count" value={(topReferrers[0]?.referral_count || 0).toString()} color="#B8934A" delay={0.15} />
      </div>

      {/* Tier breakdown */}
      <div className="bg-[#141210] border border-white/8 rounded-sm p-5">
        <p className="text-[9px] tracking-[0.35em] uppercase text-white/30 mb-5">Referral Reward Tiers</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {TIERS.map((t, i) => (
            <motion.div
              key={t.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-[#1A1815] border border-white/6 rounded-sm px-4 py-4 text-center"
            >
              <p className="text-[8px] tracking-[0.3em] uppercase mb-2" style={{ color: t.color }}>{t.label}</p>
              <p className="font-serif text-3xl mb-1" style={{ color: t.color }}>{tierCounts[t.key]}</p>
              <p className="text-white/20 text-[9px]">{t.min}+ referrals</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Top referrers leaderboard */}
      <div className="bg-[#141210] border border-white/8 rounded-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-white/6">
          <p className="text-[9px] tracking-[0.35em] uppercase text-white/30">Top Referrers</p>
        </div>
        {topReferrers.length === 0 ? (
          <p className="text-white/20 text-xs text-center py-12">No referral data yet</p>
        ) : (
          <div className="divide-y divide-white/4">
            {topReferrers.map((user, i) => {
              const refs = user.referral_count || 0;
              const maxRefs = topReferrers[0]?.referral_count || 1;
              const pct = (refs / maxRefs) * 100;
              const tier = [...TIERS].reverse().find(t => refs >= t.min);
              return (
                <div key={user.id} className="px-5 py-4 flex items-center gap-4">
                  {/* Rank */}
                  <div className="w-6 text-center">
                    {i < 3 ? (
                      <span className="font-serif" style={{ color: ['#C4A882', '#A8874A', '#8B6F5E'][i], fontSize: '14px' }}>
                        {['1st', '2nd', '3rd'][i]}
                      </span>
                    ) : (
                      <span className="text-white/20 text-xs">{i + 1}</span>
                    )}
                  </div>
                  {/* Avatar */}
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-medium flex-shrink-0"
                    style={{ background: 'rgba(196,168,130,0.12)', color: '#C4A882' }}
                  >
                    {(user.full_name || user.email || '?')[0].toUpperCase()}
                  </div>
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-white/80 text-sm truncate">{user.full_name || user.email}</p>
                    <p className="text-white/30 text-[10px] truncate">{user.email}</p>
                  </div>
                  {/* Bar */}
                  <div className="hidden sm:block w-32">
                    <div className="h-1 bg-white/6 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-[#C4A882]"
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.7, delay: i * 0.05 }}
                      />
                    </div>
                  </div>
                  {/* Count */}
                  <div className="text-right flex-shrink-0">
                    <p className="text-[#C4A882] font-medium text-sm">{refs}</p>
                    {tier && <p className="text-[8px] tracking-[0.2em] uppercase mt-0.5" style={{ color: tier.color }}>{tier.label}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}