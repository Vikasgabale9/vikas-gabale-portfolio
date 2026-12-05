import { requireAdmin } from "../../lib/server/adminAuth.js";
import {
  aggregateAnalytics,
  resolveDateRange,
} from "../../lib/server/analyticsAggregator.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed." });
  }

  const auth = await requireAdmin(req, res);
  if (!auth) return;

  const { supabase } = auth;
  const { from, to, range } = resolveDateRange(req.query);
  const fromIso = from.toISOString();
  const toIso = to.toISOString();

  try {
    const [eventsRes, sessionsRes, allSessionsRes, contactsRes] =
      await Promise.all([
        supabase
          .from("analytics_events")
          .select(
            "id, visitor_id, session_id, event_type, page_path, page_title, source_category, device_category, browser_category, os_category, country, city, created_at"
          )
          .gte("created_at", fromIso)
          .lte("created_at", toIso)
          .order("created_at", { ascending: false })
          .limit(5000),
        supabase
          .from("analytics_sessions")
          .select(
            "session_id, visitor_id, started_at, last_activity_at, ended_at, page_views, source_category, device_category, browser_category, os_category, country, city"
          )
          .gte("started_at", fromIso)
          .lte("started_at", toIso)
          .order("started_at", { ascending: false })
          .limit(2500),
        supabase.from("analytics_sessions").select("visitor_id").limit(10000),
        supabase
          .from("contact_submissions")
          .select("id", { count: "exact", head: true })
          .gte("created_at", fromIso)
          .lte("created_at", toIso),
      ]);

    if (eventsRes.error) throw eventsRes.error;
    if (sessionsRes.error) throw sessionsRes.error;
    if (allSessionsRes.error) throw allSessionsRes.error;
    if (contactsRes.error) throw contactsRes.error;

    const allVisitorSessionCounts = new Map();
    for (const row of allSessionsRes.data || []) {
      if (!row.visitor_id) continue;
      allVisitorSessionCounts.set(
        row.visitor_id,
        (allVisitorSessionCounts.get(row.visitor_id) || 0) + 1
      );
    }

    const report = aggregateAnalytics({
      events: eventsRes.data || [],
      sessions: sessionsRes.data || [],
      allVisitorSessionCounts,
      contactCount: contactsRes.count || 0,
    });

    return res.status(200).json({
      range,
      from: fromIso,
      to: toIso,
      ...report,
    });
  } catch (err) {
    console.error("Admin analytics fetch error:", err?.message || "unknown");
    return res.status(500).json({ error: "Failed to load analytics data." });
  }
}
