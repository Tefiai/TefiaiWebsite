/**
 * Utility to enrich waitlist signup data with metadata.
 * Does NOT change any UI — only adds backend data fields.
 */

export function getDeviceType() {
  const ua = navigator.userAgent;
  if (/tablet|ipad|playbook|silk/i.test(ua)) return 'tablet';
  if (/mobile|android|iphone|ipod|blackberry|opera mini|iemobile/i.test(ua)) return 'mobile';
  return 'desktop';
}

export function getUtmParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || '',
    source_page: window.location.pathname || '/',
  };
}

import { appParams } from '@/lib/app-params';

// Direct write to the Base44 entity via the same-origin /api proxy.
// The Base44 SDK's .create() fails on the static Vercel deploy (it targets
// the base44 host directly and gets blocked); the /api proxy rewrite works,
// so we POST there instead. Works in dev (vite proxy) and prod (vercel rewrite).
const ENTITY_URL = () => `/api/apps/${appParams.appId}/entities/WaitlistSignup`;

export async function createWaitlistSignup(payload) {
  const res = await fetch(ENTITY_URL(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Signup failed (${res.status})`);
  return res.json();
}

// Lightweight count for the live waitlist counter (ids only — no emails exposed).
export async function getWaitlistCount() {
  try {
    const res = await fetch(`${ENTITY_URL()}?fields=id&limit=100000`);
    if (!res.ok) return null;
    const rows = await res.json();
    const arr = Array.isArray(rows) ? rows : rows.data || [];
    return arr.length;
  } catch {
    return null;
  }
}

export function buildSignupPayload(formData, lang, section) {
  return {
    ...formData,
    language: lang || 'en',
    device_type: getDeviceType(),
    ...getUtmParams(),
    signup_section: section,
    status: 'new',
  };
}