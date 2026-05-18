import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, Trash2, Globe, Smartphone, Monitor, Tablet } from 'lucide-react';
import { base44 } from '@/api/base44Client';

const STATUS_OPTIONS = ['new', 'contacted', 'qualified', 'vip', 'influencer', 'investor', 'tester', 'deleted'];
const STATUS_COLORS = {
  new: '#8B6F5E', contacted: '#A8874A', qualified: '#C4A882',
  vip: '#D4B892', influencer: '#B8934A', investor: '#FAC88A',
  tester: '#7A5030', deleted: '#555'
};
const LANG_NAMES = { en: 'English', es: 'Spanish', pt: 'Portuguese' };

const DeviceIcon = ({ type }) => {
  if (type === 'mobile') return <Smartphone size={13} className="text-white/40" />;
  if (type === 'tablet') return <Tablet size={13} className="text-white/40" />;
  return <Monitor size={13} className="text-white/40" />;
};

export default function UserProfileModal({ user, allSignups, onClose, onUpdate, onDelete }) {
  const [notes, setNotes] = useState(user.admin_notes || '');
  const [status, setStatus] = useState(user.status || 'new');
  const [tags, setTags] = useState(user.tags || '');
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const referredBy = allSignups.find(s => s.referral_code === user.referred_by);
  const referredUsers = allSignups.filter(s => s.referred_by === user.referral_code && user.referral_code);

  const handleSave = async () => {
    setSaving(true);
    const updated = await base44.entities.WaitlistSignup.update(user.id, {
      admin_notes: notes,
      status,
      tags,
    });
    onUpdate(updated);
    setSaving(false);
  };

  const handleDelete = async () => {
    if (!confirmDelete) { setConfirmDelete(true); return; }
    setDeleting(true);
    await base44.entities.WaitlistSignup.delete(user.id);
    onDelete(user.id);
    setDeleting(false);
    onClose();
  };

  const Field = ({ label, value }) => (
    <div>
      <p className="text-[8px] tracking-[0.3em] uppercase text-white/25 mb-1">{label}</p>
      <p className="text-white/70 text-sm">{value || '—'}</p>
    </div>
  );

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />

        {/* Modal */}
        <motion.div
          className="relative bg-[#0F0D0B] border border-white/10 rounded-sm w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Header */}
          <div className="flex items-start justify-between p-5 border-b border-white/8">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-serif text-lg flex-shrink-0"
                style={{ background: 'rgba(196,168,130,0.15)', color: '#C4A882' }}
              >
                {(user.full_name || user.email || '?')[0].toUpperCase()}
              </div>
              <div>
                <p className="text-white/90 font-medium">{user.full_name || '—'}</p>
                <p className="text-white/35 text-xs">{user.email}</p>
              </div>
            </div>
            <button onClick={onClose} className="text-white/30 hover:text-white/70 transition-colors mt-1">
              <X size={16} />
            </button>
          </div>

          <div className="p-5 space-y-6">
            {/* Status + tags */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[8px] tracking-[0.3em] uppercase text-white/25 mb-2">Status</p>
                <select
                  value={status}
                  onChange={e => setStatus(e.target.value)}
                  className="w-full bg-white/6 border border-white/10 text-xs text-white/80 px-3 py-2 focus:outline-none focus:border-[#C4A882]/40 rounded-sm capitalize"
                >
                  {STATUS_OPTIONS.map(s => (
                    <option key={s} value={s} className="bg-[#0F0D0B] capitalize">{s}</option>
                  ))}
                </select>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: STATUS_COLORS[status] || '#555' }} />
                  <span className="text-[9px] text-white/30 capitalize">{status}</span>
                </div>
              </div>
              <div>
                <p className="text-[8px] tracking-[0.3em] uppercase text-white/25 mb-2">Tags</p>
                <input
                  type="text"
                  value={tags}
                  onChange={e => setTags(e.target.value)}
                  placeholder="influencer, investor, vip..."
                  className="w-full bg-white/6 border border-white/10 text-xs text-white/70 px-3 py-2 focus:outline-none focus:border-[#C4A882]/40 rounded-sm placeholder:text-white/20"
                />
              </div>
            </div>

            {/* Details grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4 bg-white/3 border border-white/6 rounded-sm p-4">
              <Field label="Signup Date" value={user.created_date ? new Date(user.created_date).toLocaleString() : '—'} />
              <Field label="Language" value={LANG_NAMES[user.language] || user.language} />
              <Field label="Country" value={user.country} />
              <Field label="City" value={user.city} />
              <Field label="Signup Section" value={user.signup_section} />
              <Field label="Wardrobe Challenge" value={user.wardrobe_challenge} />
              <Field label="Referral Code" value={user.referral_code} />
              <Field label="Referrals Generated" value={user.referral_count?.toString()} />
              <Field label="UTM Source" value={user.utm_source} />
              <Field label="UTM Medium" value={user.utm_medium} />
              <Field label="UTM Campaign" value={user.utm_campaign} />
              <div>
                <p className="text-[8px] tracking-[0.3em] uppercase text-white/25 mb-1">Device</p>
                <div className="flex items-center gap-1.5">
                  <DeviceIcon type={user.device_type} />
                  <span className="text-white/70 text-sm capitalize">{user.device_type || '—'}</span>
                </div>
              </div>
            </div>

            {/* Referral chain */}
            {(referredBy || referredUsers.length > 0) && (
              <div className="bg-white/3 border border-white/6 rounded-sm p-4">
                <p className="text-[8px] tracking-[0.3em] uppercase text-white/25 mb-3">Referral Chain</p>
                {referredBy && (
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-white/30 text-xs">Referred by:</span>
                    <span className="text-[#C4A882] text-xs">{referredBy.full_name || referredBy.email}</span>
                  </div>
                )}
                {referredUsers.length > 0 && (
                  <div>
                    <p className="text-white/30 text-xs mb-2">Invited ({referredUsers.length}):</p>
                    <div className="flex flex-wrap gap-2">
                      {referredUsers.map(u => (
                        <div key={u.id} className="bg-white/4 border border-white/8 px-2 py-1 rounded-sm text-xs text-white/60">
                          {u.full_name || u.email}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Notes */}
            <div>
              <p className="text-[8px] tracking-[0.3em] uppercase text-white/25 mb-2">Admin Notes</p>
              <textarea
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder={`"Potential influencer"\n"Investor lead"\n"High quality user"\n"Follow up"`}
                rows={4}
                className="w-full bg-white/6 border border-white/10 text-xs text-white/70 px-4 py-3 focus:outline-none focus:border-[#C4A882]/40 rounded-sm placeholder:text-white/20 resize-none"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-white/6">
              <button
                onClick={handleDelete}
                disabled={deleting}
                className={`flex items-center gap-2 text-xs transition-colors ${
                  confirmDelete ? 'text-red-400 hover:text-red-300' : 'text-white/25 hover:text-red-400/70'
                }`}
              >
                <Trash2 size={13} />
                {confirmDelete ? 'Confirm Delete' : 'Delete User'}
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 px-5 py-2.5 text-[10px] tracking-[0.2em] uppercase font-medium text-white rounded-sm transition-opacity hover:opacity-80 disabled:opacity-50"
                style={{ background: 'linear-gradient(135deg, #B8934A 0%, #7A5030 100%)' }}
              >
                <Save size={12} />
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}