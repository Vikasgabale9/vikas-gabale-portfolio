import { fail, json, method, readJson } from '../_lib/server.js';
import { consumeRateLimit } from '../_lib/rate-limit.js';
import { validateAnalyticsPayload } from '../_lib/validation.js';
import { supabaseServer } from '../_lib/supabase.js';
export default async function handler(req, res) {
  if (!method(req, res, ['POST'])) return;
  try {
    if (!await consumeRateLimit(req, 'analytics', 120, 60)) return json(res, 429, { error: 'Rate limit exceeded' });
    const payload = validateAnalyticsPayload(await readJson(req, 8000));
    const { data, error } = await supabaseServer().rpc('record_analytics_page_view', {
      p_visitor_key: payload.visitorKey, p_session_hint: payload.sessionId, p_event_id: payload.eventId,
      p_page_path: payload.pagePath, p_page_title: payload.pageTitle, p_referrer_source: payload.referrerSource,
      p_sanitized_referrer: payload.sanitizedReferrer, p_utm_source: payload.utmSource, p_utm_medium: payload.utmMedium,
      p_utm_campaign: payload.utmCampaign, p_device_category: payload.deviceCategory,
      p_browser_category: payload.browserCategory, p_operating_system: payload.operatingSystem,
    });
    if (error) throw new Error('Analytics write failed');
    return json(res, 200, { ok: true, sessionId: data, eventId: payload.eventId, timestamp: new Date().toISOString() });
  } catch (error) { return fail(res, error); }
}
