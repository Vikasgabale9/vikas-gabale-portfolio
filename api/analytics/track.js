import { getSupabaseAdmin } from "../../lib/server/supabaseAdmin.js";
import { checkRateLimit } from "../../lib/server/rateLimit.js";
import {
  extractGeo,
  isBotUserAgent,
  parseDeviceInfo,
  validateTrackPayload,
} from "../../lib/server/validation.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed." });
  }

  const userAgent = req.headers?.["user-agent"] || "";
  if (isBotUserAgent(userAgent)) {
    return res.status(202).json({ tracked: false, reason: "bot_filtered" });
  }

  const rate = checkRateLimit(req, {
    scope: "analytics_track",
    maxRequests: 45,
    windowMs: 60_000,
  });
  if (!rate.allowed) {
    res.setHeader("Retry-After", String(rate.retryAfterSeconds));
    return res.status(429).json({ error: "Too many tracking requests." });
  }

  const validation = validateTrackPayload(req.body);
  if (!validation.ok) {
    return res.status(400).json({ error: validation.error });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return res.status(503).json({
      error: "Analytics service is not configured on the server.",
    });
  }

  const payload = validation.data;
  const { deviceCategory, browserCategory, osCategory } =
    parseDeviceInfo(userAgent);
  const { country, city } = extractGeo(req);
  const nowIso = new Date().toISOString();

  try {
    const { data: existingSession, error: sessionFetchError } = await supabase
      .from("analytics_sessions")
      .select("session_id, page_views")
      .eq("session_id", payload.sessionId)
      .maybeSingle();

    if (sessionFetchError) {
      throw sessionFetchError;
    }

    if (existingSession) {
      const nextViews =
        payload.eventType === "page_view"
          ? (existingSession.page_views || 1) + 1
          : existingSession.page_views || 1;

      const { error: updateError } = await supabase
        .from("analytics_sessions")
        .update({
          last_activity_at: nowIso,
          ended_at: nowIso,
          page_views: nextViews,
        })
        .eq("session_id", payload.sessionId);

      if (updateError) throw updateError;
    } else {
      const { error: insertSessionError } = await supabase
        .from("analytics_sessions")
        .insert({
          session_id: payload.sessionId,
          visitor_id: payload.visitorId,
          started_at: nowIso,
          last_activity_at: nowIso,
          ended_at: nowIso,
          page_views: 1,
          initial_path: payload.pagePath,
          referrer: payload.referrer,
          source_category: payload.sourceCategory,
          utm_source: payload.utmSource,
          utm_medium: payload.utmMedium,
          utm_campaign: payload.utmCampaign,
          device_category: deviceCategory,
          browser_category: browserCategory,
          os_category: osCategory,
          country,
          city,
        });

      if (insertSessionError) throw insertSessionError;
    }

    const { error: insertEventError } = await supabase
      .from("analytics_events")
      .insert({
        visitor_id: payload.visitorId,
        session_id: payload.sessionId,
        event_type: payload.eventType,
        page_path: payload.pagePath,
        page_title: payload.pageTitle,
        referrer: payload.referrer,
        source_category: payload.sourceCategory,
        utm_source: payload.utmSource,
        utm_medium: payload.utmMedium,
        utm_campaign: payload.utmCampaign,
        device_category: deviceCategory,
        browser_category: browserCategory,
        os_category: osCategory,
        country,
        city,
        created_at: nowIso,
      });

    if (insertEventError) throw insertEventError;

    return res.status(201).json({ tracked: true });
  } catch (err) {
    console.error("Analytics tracking error:", err?.message || "unknown");
    return res.status(500).json({ error: "Failed to record analytics event." });
  }
}
