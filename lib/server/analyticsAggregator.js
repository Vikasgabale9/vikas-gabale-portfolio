export function resolveDateRange(query = {}) {
  const now = new Date();
  const range = String(query.range || "30d").toLowerCase();

  let from = new Date(now);
  let to = new Date(now);

  if (range === "today") {
    from.setUTCHours(0, 0, 0, 0);
  } else if (range === "7d") {
    from.setUTCDate(from.getUTCDate() - 6);
    from.setUTCHours(0, 0, 0, 0);
  } else if (range === "90d") {
    from.setUTCDate(from.getUTCDate() - 89);
    from.setUTCHours(0, 0, 0, 0);
  } else if (range === "custom" && query.from && query.to) {
    const parsedFrom = new Date(`${query.from}T00:00:00.000Z`);
    const parsedTo = new Date(`${query.to}T23:59:59.999Z`);
    if (!Number.isNaN(parsedFrom.getTime()) && !Number.isNaN(parsedTo.getTime())) {
      from = parsedFrom;
      to = parsedTo;
    }
  } else {
    // Default 30d
    from.setUTCDate(from.getUTCDate() - 29);
    from.setUTCHours(0, 0, 0, 0);
  }

  return { from, to, range };
}

export function aggregateAnalytics({
  events = [],
  sessions = [],
  allVisitorSessionCounts = new Map(),
  contactCount = 0,
}) {
  const pageViews = events.filter((e) => e.event_type === "page_view");
  const totalViews = pageViews.length;

  const uniqueVisitorSet = new Set();
  for (const s of sessions) {
    if (s.visitor_id) uniqueVisitorSet.add(s.visitor_id);
  }
  for (const e of pageViews) {
    if (e.visitor_id) uniqueVisitorSet.add(e.visitor_id);
  }
  const uniqueVisitors = uniqueVisitorSet.size;
  const totalSessions = sessions.length;

  let returningVisitors = 0;
  for (const visitorId of uniqueVisitorSet) {
    const totalCount = allVisitorSessionCounts.get(visitorId) || 1;
    if (totalCount > 1) returningVisitors += 1;
  }

  const avgPagesPerSession =
    totalSessions > 0 ? Number((totalViews / totalSessions).toFixed(2)) : 0;

  let totalDurationSec = 0;
  let durationSamples = 0;
  for (const s of sessions) {
    const startMs = new Date(s.started_at).getTime();
    const endMs = new Date(s.ended_at || s.last_activity_at).getTime();
    if (!Number.isNaN(startMs) && !Number.isNaN(endMs) && endMs >= startMs) {
      totalDurationSec += Math.round((endMs - startMs) / 1000);
      durationSamples += 1;
    }
  }
  const avgSessionDurationSeconds =
    durationSamples > 0 ? Math.round(totalDurationSec / durationSamples) : 0;

  // Daily traffic
  const dailyMap = new Map();
  for (const e of pageViews) {
    const dateKey = String(e.created_at).slice(0, 10);
    if (!dailyMap.has(dateKey)) {
      dailyMap.set(dateKey, {
        date: dateKey,
        views: 0,
        visitors: new Set(),
        sessions: new Set(),
      });
    }
    const bucket = dailyMap.get(dateKey);
    bucket.views += 1;
    if (e.visitor_id) bucket.visitors.add(e.visitor_id);
    if (e.session_id) bucket.sessions.add(e.session_id);
  }
  const dailyTraffic = Array.from(dailyMap.values())
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((b) => ({
      date: b.date,
      views: b.views,
      visitors: b.visitors.size,
      sessions: b.sessions.size,
    }));

  // Top pages
  const pagesMap = new Map();
  for (const e of pageViews) {
    const path = e.page_path || "/";
    if (!pagesMap.has(path)) {
      pagesMap.set(path, { path, views: 0, visitors: new Set() });
    }
    const entry = pagesMap.get(path);
    entry.views += 1;
    if (e.visitor_id) entry.visitors.add(e.visitor_id);
  }
  const topPages = Array.from(pagesMap.values())
    .sort((a, b) => b.views - a.views)
    .slice(0, 12)
    .map((p) => ({
      path: p.path,
      views: p.views,
      uniqueVisitors: p.visitors.size,
    }));

  // Traffic sources
  const sourceCounts = {
    Google: 0,
    LinkedIn: 0,
    GitHub: 0,
    Direct: 0,
    Other: 0,
  };
  for (const s of sessions) {
    const key = s.source_category in sourceCounts ? s.source_category : "Other";
    sourceCounts[key] += 1;
  }
  const sources = Object.entries(sourceCounts).map(([name, count]) => ({
    name,
    count,
    share:
      totalSessions > 0 ? Math.round((count / totalSessions) * 100) : 0,
  }));

  // Device & browser breakdown
  const deviceCounts = { Desktop: 0, Mobile: 0, Tablet: 0 };
  const browserMap = new Map();
  for (const s of sessions) {
    const d = s.device_category in deviceCounts ? s.device_category : "Desktop";
    deviceCounts[d] += 1;
    const b = s.browser_category || "Other";
    browserMap.set(b, (browserMap.get(b) || 0) + 1);
  }

  const devices = Object.entries(deviceCounts).map(([name, count]) => ({
    name,
    count,
    share:
      totalSessions > 0 ? Math.round((count / totalSessions) * 100) : 0,
  }));

  const browsers = Array.from(browserMap.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({
      name,
      count,
      share:
        totalSessions > 0 ? Math.round((count / totalSessions) * 100) : 0,
    }));

  // Visitor activity (privacy-conscious anonymous summary)
  const visitorMap = new Map();
  for (const s of sessions) {
    if (!s.visitor_id) continue;
    const existing = visitorMap.get(s.visitor_id);
    if (!existing) {
      visitorMap.set(s.visitor_id, {
        visitorId: s.visitor_id,
        firstVisit: s.started_at,
        lastVisit: s.last_activity_at,
        sessionCount: 1,
        pageViews: s.page_views || 1,
        country: s.country || null,
        city: s.city || null,
      });
    } else {
      existing.sessionCount += 1;
      existing.pageViews += s.page_views || 1;
      if (s.started_at < existing.firstVisit) existing.firstVisit = s.started_at;
      if (s.last_activity_at > existing.lastVisit) {
        existing.lastVisit = s.last_activity_at;
        if (s.country) existing.country = s.country;
        if (s.city) existing.city = s.city;
      }
    }
  }
  const visitors = Array.from(visitorMap.values())
    .sort((a, b) => b.lastVisit.localeCompare(a.lastVisit))
    .slice(0, 30);

  const recentSessions = [...sessions]
    .sort((a, b) => String(b.last_activity_at).localeCompare(String(a.last_activity_at)))
    .slice(0, 25)
    .map((s) => {
      const startMs = new Date(s.started_at).getTime();
      const endMs = new Date(s.ended_at || s.last_activity_at).getTime();
      const durationSeconds =
        !Number.isNaN(startMs) && !Number.isNaN(endMs) && endMs >= startMs
          ? Math.round((endMs - startMs) / 1000)
          : 0;
      return {
        sessionId: s.session_id,
        visitorId: s.visitor_id,
        startedAt: s.started_at,
        lastActivityAt: s.last_activity_at,
        durationSeconds,
        pageViews: s.page_views || 1,
        source: s.source_category || "Direct",
        device: s.device_category || "Desktop",
        country: s.country || null,
        city: s.city || null,
      };
    });

  return {
    summary: {
      totalViews,
      uniqueVisitors,
      totalSessions,
      returningVisitors,
      avgPagesPerSession,
      avgSessionDurationSeconds,
      contactInquiries: contactCount,
    },
    dailyTraffic,
    topPages,
    sources,
    devices,
    browsers,
    visitors,
    recentSessions,
  };
}
