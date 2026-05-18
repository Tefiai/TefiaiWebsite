import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Globe, Languages } from 'lucide-react';
import StatCard from './StatCard';

const LANG_NAMES = { en: 'English', es: 'Spanish', pt: 'Portuguese' };
const COLORS = ['#C4A882', '#A8874A', '#8B6F5E', '#7A5030', '#B8934A', '#6B5040', '#D4B892', '#9A7860'];

export default function CountriesTab({ signups }) {
  const countryCounts = useMemo(() => {
    return signups.reduce((acc, s) => {
      const v = s.country || 'Unknown';
      acc[v] = (acc[v] || 0) + 1;
      return acc;
    }, {});
  }, [signups]);

  const langCounts = useMemo(() => {
    return signups.reduce((acc, s) => {
      const v = LANG_NAMES[s.language] || s.language || 'Unknown';
      acc[v] = (acc[v] || 0) + 1;
      return acc;
    }, {});
  }, [signups]);

  const sortedCountries = Object.entries(countryCounts).sort((a, b) => b[1] - a[1]);
  const sortedLangs = Object.entries(langCounts).sort((a, b) => b[1] - a[1]);
  const topCountry = sortedCountries[0]?.[0] || '—';
  const countryCount = sortedCountries.length;
  const topLang = sortedLangs[0]?.[0] || '—';

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <StatCard icon={Globe} label="Countries Represented" value={countryCount.toLocaleString()} color="#C4A882" />
        <StatCard icon={Globe} label="Top Country" value={topCountry} color="#A8874A" delay={0.05} />
        <StatCard icon={Languages} label="Top Language" value={topLang} color="#8B6F5E" delay={0.1} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Country leaderboard */}
        <div className="bg-[#141210] border border-white/8 rounded-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-white/6">
            <p className="text-[9px] tracking-[0.35em] uppercase text-white/30">Country Leaderboard</p>
          </div>
          {sortedCountries.length === 0 ? (
            <p className="text-white/20 text-xs text-center py-12">No country data yet</p>
          ) : (
            <div className="divide-y divide-white/4 max-h-[500px] overflow-y-auto">
              {sortedCountries.map(([country, count], i) => {
                const max = sortedCountries[0][1];
                const pct = Math.round((count / max) * 100);
                const total = signups.length || 1;
                return (
                  <div key={country} className="px-5 py-3.5 flex items-center gap-4">
                    <span className="text-white/20 text-xs w-5 text-right flex-shrink-0">{i + 1}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-white/70 text-sm">{country}</span>
                        <span className="text-[#C4A882] text-xs font-medium">{count} ({Math.round(count/total*100)}%)</span>
                      </div>
                      <div className="h-1 bg-white/6 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: COLORS[i % COLORS.length] }}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.7, delay: i * 0.05 }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Language leaderboard */}
        <div className="bg-[#141210] border border-white/8 rounded-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-white/6">
            <p className="text-[9px] tracking-[0.35em] uppercase text-white/30">Language Breakdown</p>
          </div>
          {sortedLangs.length === 0 ? (
            <p className="text-white/20 text-xs text-center py-12">No language data yet</p>
          ) : (
            <div className="divide-y divide-white/4">
              {sortedLangs.map(([lang, count], i) => {
                const max = sortedLangs[0][1];
                const pct = Math.round((count / max) * 100);
                const total = signups.length || 1;
                return (
                  <div key={lang} className="px-5 py-4 flex items-center gap-4">
                    <span className="text-white/20 text-xs w-5 text-right flex-shrink-0">{i + 1}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white/70 text-sm">{lang}</span>
                        <span className="text-[#C4A882] text-sm font-medium">{count} ({Math.round(count/total*100)}%)</span>
                      </div>
                      <div className="h-1 bg-white/6 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: COLORS[i % COLORS.length] }}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.7, delay: i * 0.1 }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}