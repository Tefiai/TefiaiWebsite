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