import { CONSENT_VERSION, getConsent, setConsent } from './consent.js';
const KEY = 'vg-analytics-identity-v1';
const TIMEOUT = 30 * 60 * 1000;
function uuid() { return crypto.randomUUID(); }
function identity() {
  try {
    const old = JSON.parse(localStorage.getItem(KEY) || '{}');
    const now = Date.now();
    const visitorKey = old.visitorKey || uuid();
    const sessionId = old.sessionId && now - (old.lastActivity || 0) < TIMEOUT ? old.sessionId : uuid();
    localStorage.setItem(KEY, JSON.stringify({ visitorKey, sessionId, lastActivity: now }));
    return { visitorKey, sessionId };
  } catch { return null; }
}
function categories() {
  const ua = navigator.userAgent || '';
  return {
    deviceCategory: /iPad|Tablet/i.test(ua) ? 'tablet' : /Mobi|Android/i.test(ua) ? 'mobile' : 'desktop',
    browserCategory: /Edg\//.test(ua) ? 'Edge' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Other',
    operatingSystem: /Windows/i.test(ua) ? 'Windows' : /Mac OS/i.test(ua) ? 'macOS' : /Android/i.test(ua) ? 'Android' : /iPhone|iPad/i.test(ua) ? 'iOS' : /Linux/i.test(ua) ? 'Linux' : 'Other',
  };
}
export async function trackPage(path) {
  if (getConsent() !== 'accepted' || !import.meta.env.VITE_ANALYTICS_ENABLED || path.startsWith('/admin')) return;
  const ids = identity();
  if (!ids) return;
  let referrer = null;
  try { if (document.referrer && new URL(document.referrer).origin !== location.origin) referrer = document.referrer; } catch { /* ignore malformed referrer */ }
  const params = new URLSearchParams(location.search);
  const payload = { ...ids, eventId: uuid(), eventType: 'page_view', pagePath: path.split('?')[0].split('#')[0] || '/', pageTitle: document.title, referrer, utm: { source: params.get('utm_source'), medium: params.get('utm_medium'), campaign: params.get('utm_campaign') }, ...categories() };
  try {
    const response = await fetch('/api/analytics/event', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload), keepalive: true });
    if (response.ok) {
      const result = await response.json();
      const current = JSON.parse(localStorage.getItem(KEY) || '{}');
      localStorage.setItem(KEY, JSON.stringify({ ...current, sessionId: result.sessionId, lastActivity: Date.now() }));
    }
  } catch { /* analytics must not disrupt portfolio use */ }
}
export function getAnonymousId() { try { return JSON.parse(localStorage.getItem(KEY) || '{}').visitorKey || null; } catch { return null; } }
export { CONSENT_VERSION, getConsent, setConsent };
