import React, { useState, useEffect, useCallback } from 'react';
import { base44 } from '@/api/base44Client';
import AdminLogin from '@/components/admin/AdminLogin';
import AdminTopBar from '@/components/admin/AdminTopBar';
import OverviewTab from '@/components/admin/OverviewTab';
import GrowthTab from '@/components/admin/GrowthTab';
import UsersTab from '@/components/admin/UsersTab';
import ReferralsTab from '@/components/admin/ReferralsTab';
import InsightsTab from '@/components/admin/InsightsTab';
import CountriesTab from '@/components/admin/CountriesTab';

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [signups, setSignups] = useState([]);
  const [loading, setLoading] = useState(false);
  const [lastFetched, setLastFetched] = useState(null);

  const fetchSignups = useCallback(async () => {
    setLoading(true);
    try {
      const data = await base44.entities.WaitlistSignup.list('-created_date', 1000);
      setSignups(data);
      setLastFetched(new Date());
    } catch (err) {
      console.error('Failed to fetch signups:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authed) return;
    fetchSignups();
  }, [authed, fetchSignups]);

  if (!authed) {
    return <AdminLogin onAuth={setAuthed} />;
  }

  const tabProps = { signups, onSignupsChange: setSignups };

  return (
    <div className="min-h-screen bg-[#0C0A07] text-white">
      <AdminTopBar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onSignOut={() => setAuthed(false)}
        onRefresh={fetchSignups}
        loading={loading}
      />

      {/* Main content */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 py-8">
        {loading && signups.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <div className="w-8 h-8 border-2 border-white/10 border-t-[#C4A882] rounded-full animate-spin" />
            <p className="text-white/30 text-xs tracking-[0.3em] uppercase">Loading data...</p>
          </div>
        ) : (
          <>
            {activeTab === 'overview' && <OverviewTab {...tabProps} />}
            {activeTab === 'growth' && <GrowthTab {...tabProps} />}
            {activeTab === 'users' && <UsersTab {...tabProps} />}
            {activeTab === 'referrals' && <ReferralsTab {...tabProps} />}
            {activeTab === 'insights' && <InsightsTab {...tabProps} />}
            {activeTab === 'countries' && <CountriesTab {...tabProps} />}
          </>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-white/4 mt-12 py-6 px-8">
        <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
          <p className="text-white/15 text-[9px] tracking-[0.3em] uppercase">AgentTefi Command Center</p>
          {lastFetched && (
            <p className="text-white/15 text-[9px]">Last updated: {lastFetched.toLocaleTimeString()}</p>
          )}
        </div>
      </div>
    </div>
  );
}