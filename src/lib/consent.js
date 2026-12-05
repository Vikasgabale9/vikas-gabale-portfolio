export const CONSENT_VERSION = '2026-12-05';
const KEY = 'vg-analytics-consent';
export function getConsent() {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || 'null');
    return value?.version === CONSENT_VERSION && ['accepted', 'rejected'].includes(value.choice) ? value.choice : 'unset';
  } catch { return 'unset'; }
}
export function setConsent(choice) {
  if (!['accepted', 'rejected'].includes(choice)) return false;
  try { localStorage.setItem(KEY, JSON.stringify({ choice, version: CONSENT_VERSION, updatedAt: new Date().toISOString() })); } catch { return false; }
  return true;
}
export function clearConsent() {
  try { localStorage.removeItem(KEY); } catch { /* storage may be unavailable */ }
}
export function notifyConsentChanged() {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('vg-consent-change'));
}
