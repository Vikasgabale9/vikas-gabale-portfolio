import { randomUUID } from 'node:crypto';
import { fail, json, method, rateLimit, readJson, supabaseServer } from '../_lib/server.js';

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const categories = ['Google','LinkedIn','GitHub','Direct','Other'];
const clean = (value, max) => typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0,max) : null;

export default async function handler(req, res) {
  if (!method(req,res,['POST'])) return;
  try {
    if (!await rateLimit(req,'analytics',120,60)) return json(res,429,{ error:'Rate limit exceeded' });
    const body = await readJson(req, 8000);
    const allowed = new Set(['visitorKey','sessionId','eventId','eventType','pagePath','pageTitle','referrer','utm','deviceCategory','browserCategory','operatingSystem']);
    if (Object.keys(body).some(k => !allowed.has(k))) return json(res,400,{ error:'Unexpected event fields' });
    if (!uuid.test(body.visitorKey || '') || !uuid.test(body.sessionId || '') || !uuid.test(body.eventId || '')) return json(res,400,{ error:'Invalid event identifiers' });
    if (body.eventType !== 'page_view') return json(res,400,{ error:'Unsupported event type' });
    const path = clean(body.pagePath,500);
    if (!path || !path.startsWith('/') || path.startsWith('//') || /[?#]/.test(path)) return json(res,400,{ error:'Invalid page path' });
    const device = ['desktop','mobile','tablet'].includes(body.deviceCategory) ? body.deviceCategory : null;
    const browser = ['Chrome','Firefox','Safari','Edge','Other'].includes(body.browserCategory) ? body.browserCategory : null;
    const os = ['Windows','macOS','Linux','Android','iOS','Other'].includes(body.operatingSystem) ? body.operatingSystem : null;
    if (!device || !browser || !os) return json(res,400,{ error:'Invalid client categories' });
    const referrer = clean(body.referrer,500);
    let source = 'Direct'; let sanitized = null;
    if (referrer) {
      try {
        const host = new URL(referrer).hostname.toLowerCase().replace(/^www\./,'');
        sanitized = host.slice(0,200);
        source = host.includes('google.') ? 'Google' : host === 'linkedin.com' || host.endsWith('.linkedin.com') ? 'LinkedIn' : host === 'github.com' || host.endsWith('.github.com') ? 'GitHub' : host === new URL(process.env.SITE_URL || 'https://www.vikasgabale.in').hostname ? 'Direct' : 'Other';
      } catch { source = 'Other'; }
    }
    const utm = body.utm && typeof body.utm === 'object' && !Array.isArray(body.utm) ? body.utm : {};
    const { data, error } = await supabaseServer().rpc('record_analytics_page_view', {
      p_visitor_key:body.visitorKey, p_session_hint:body.sessionId, p_event_id:body.eventId,
      p_page_path:path, p_page_title:clean(body.pageTitle,200), p_referrer_source:categories.includes(source)?source:'Other',
      p_sanitized_referrer:sanitized, p_utm_source:clean(utm.source,100), p_utm_medium:clean(utm.medium,100), p_utm_campaign:clean(utm.campaign,100),
      p_device_category:device, p_browser_category:browser, p_operating_system:os
    });
    if (error) throw new Error('Analytics write failed');
    return json(res,200,{ ok:true, sessionId:data, eventId:body.eventId, timestamp:new Date().toISOString() });
  } catch (error) { return fail(res,error); }
}
