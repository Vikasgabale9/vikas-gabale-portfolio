export const ALLOWED_EVENT_KEYS = new Set(['visitorKey', 'sessionId', 'eventId', 'eventType', 'pagePath', 'pageTitle', 'referrer', 'utm', 'deviceCategory', 'browserCategory', 'operatingSystem']);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const clean = (value, max) => typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max) : null;
export function validateAnalyticsPayload(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body) || Object.keys(body).some(k => !ALLOWED_EVENT_KEYS.has(k))) throw Object.assign(new Error('Unexpected event fields'), { status: 400 });
  if (!UUID.test(body.visitorKey || '') || !UUID.test(body.sessionId || '') || !UUID.test(body.eventId || '')) throw Object.assign(new Error('Invalid event identifiers'), { status: 400 });
  if (body.eventType !== 'page_view') throw Object.assign(new Error('Unsupported event type'), { status: 400 });
  const pagePath = clean(body.pagePath, 500);
  if (!pagePath || !pagePath.startsWith('/') || pagePath.startsWith('//') || /[?#]/.test(pagePath)) throw Object.assign(new Error('Invalid page path'), { status: 400 });
  const deviceCategory = ['desktop', 'mobile', 'tablet'].includes(body.deviceCategory) ? body.deviceCategory : null;
  const browserCategory = ['Chrome', 'Firefox', 'Safari', 'Edge', 'Other'].includes(body.browserCategory) ? body.browserCategory : null;
  const operatingSystem = ['Windows', 'macOS', 'Linux', 'Android', 'iOS', 'Other'].includes(body.operatingSystem) ? body.operatingSystem : null;
  if (!deviceCategory || !browserCategory || !operatingSystem) throw Object.assign(new Error('Invalid client categories'), { status: 400 });
  const utm = body.utm == null ? {} : body.utm;
  if (typeof utm !== 'object' || Array.isArray(utm) || Object.keys(utm).some(k => !['source', 'medium', 'campaign'].includes(k))) throw Object.assign(new Error('Invalid UTM fields'), { status: 400 });
  const referrer = clean(body.referrer, 500);
  let sanitizedReferrer = null; let referrerSource = 'Direct';
  if (referrer) {
    try {
      const url = new URL(referrer);
      if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Invalid referrer');
      const host = url.hostname.toLowerCase().replace(/^www\./, '');
      sanitizedReferrer = host.slice(0, 200);
      referrerSource = /(^|\.)google\./.test(host) ? 'Google' : host === 'linkedin.com' || host.endsWith('.linkedin.com') ? 'LinkedIn' : host === 'github.com' || host.endsWith('.github.com') ? 'GitHub' : host === new URL(process.env.SITE_URL || 'https://www.vikasgabale.in').hostname.replace(/^www\./, '') ? 'Direct' : 'Other';
    } catch { referrerSource = 'Other'; }
  }
  return { visitorKey: body.visitorKey, sessionId: body.sessionId, eventId: body.eventId, eventType: body.eventType, pagePath, pageTitle: clean(body.pageTitle, 200), referrerSource, sanitizedReferrer, utmSource: clean(utm.source, 100), utmMedium: clean(utm.medium, 100), utmCampaign: clean(utm.campaign, 100), deviceCategory, browserCategory, operatingSystem };
}
