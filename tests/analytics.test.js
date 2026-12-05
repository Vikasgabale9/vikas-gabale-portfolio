import test from "node:test";
import assert from "node:assert/strict";

import {
  classifySource,
  extractGeo,
  isBotUserAgent,
  parseDeviceInfo,
  validateContactPayload,
  validateTrackPayload,
} from "../lib/server/validation.js";
import { aggregateAnalytics } from "../lib/server/analyticsAggregator.js";
import {
  clearEventDedupeCache,
  getConsentDecision,
  getOrCreateSession,
  getOrCreateVisitorId,
  isExcludedPath,
  SESSION_TIMEOUT_MS,
  setConsentDecision,
  shouldSendEvent,
} from "../src/lib/analytics.js";
import trackHandler from "../api/analytics/track.js";
import contactHandler from "../api/contact/submit.js";
import adminAnalyticsHandler from "../api/admin/analytics.js";
import adminContactsHandler from "../api/admin/contacts.js";

function createMemoryStorage() {
  const store = new Map();
  return {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  };
}

function createMockRes() {
  return {
    statusCode: 200,
    headers: {},
    body: null,
    setHeader(k, v) {
      this.headers[k] = v;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
}

test("validateTrackPayload accepts valid UUIDs and rejects /admin or privileged fields", () => {
  const visitorId = "11111111-1111-4111-8111-111111111111";
  const sessionId = "22222222-2222-4222-8222-222222222222";

  const ok = validateTrackPayload({
    visitorId,
    sessionId,
    eventType: "page_view",
    pagePath: "/",
    pageTitle: "Vikas Gabale",
    referrer: "https://www.linkedin.com/in/vikas-gabale",
  });
  assert.equal(ok.ok, true);
  assert.equal(ok.data.sourceCategory, "LinkedIn");

  const adminPath = validateTrackPayload({
    visitorId,
    sessionId,
    eventType: "page_view",
    pagePath: "/admin",
  });
  assert.equal(adminPath.ok, false);

  const tampered = validateTrackPayload({
    visitorId,
    sessionId,
    eventType: "page_view",
    pagePath: "/",
    isAdmin: true,
  });
  assert.equal(tampered.ok, false);

  const badUuid = validateTrackPayload({
    visitorId: "not-a-uuid",
    sessionId,
    eventType: "page_view",
    pagePath: "/",
  });
  assert.equal(badUuid.ok, false);
});

test("classifySource, parseDeviceInfo, isBotUserAgent, and extractGeo behave accurately", () => {
  assert.equal(classifySource("https://www.google.com/search?q=vikas", ""), "Google");
  assert.equal(classifySource("https://github.com/Vikasgabale9", ""), "GitHub");
  assert.equal(classifySource("", ""), "Direct");
  assert.equal(classifySource("https://news.ycombinator.com/", ""), "Other");

  const mobile = parseDeviceInfo(
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1"
  );
  assert.equal(mobile.deviceCategory, "Mobile");
  assert.equal(mobile.osCategory, "iOS");
  assert.equal(mobile.browserCategory, "Safari");

  assert.equal(isBotUserAgent("Googlebot/2.1 (+http://www.google.com/bot.html)"), true);
  assert.equal(isBotUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/125.0"), false);

  const geo = extractGeo({
    headers: {
      "x-vercel-ip-country": "IN",
      "x-vercel-ip-city": "Hyderabad",
    },
  });
  assert.deepEqual(geo, { country: "IN", city: "Hyderabad" });
});

test("validateContactPayload enforces required fields and honeypot spam trap", () => {
  const valid = validateContactPayload({
    name: "Aarav Sharma",
    email: "aarav@example.com",
    subject: "Spring Boot API",
    message: "Looking for help building a Spring Boot REST API.",
  });
  assert.equal(valid.ok, true);

  const badEmail = validateContactPayload({
    name: "Aarav",
    email: "not-an-email",
    subject: "Test",
    message: "This is a valid length message.",
  });
  assert.equal(badEmail.ok, false);

  const spam = validateContactPayload({
    name: "Bot",
    email: "bot@example.com",
    subject: "Offer",
    message: "Buy cheap clicks right now!",
    website: "https://spam.example",
  });
  assert.equal(spam.ok, false);
  assert.equal(spam.isSpam, true);
});

test("Client visitor ID, 30-minute session timeout, consent, and StrictMode dedupe", () => {
  const storage = createMemoryStorage();

  assert.equal(getConsentDecision(storage), null);
  setConsentDecision("rejected", storage);
  assert.equal(getConsentDecision(storage), "rejected");
  setConsentDecision("accepted", storage);
  assert.equal(getConsentDecision(storage), "accepted");

  assert.equal(isExcludedPath("/admin"), true);
  assert.equal(isExcludedPath("/admin/login"), true);
  assert.equal(isExcludedPath("/"), false);

  const v1 = getOrCreateVisitorId(storage);
  const v2 = getOrCreateVisitorId(storage);
  assert.equal(v1, v2);

  const t0 = 1_700_000_000_000;
  const s1 = getOrCreateSession(storage, t0);
  assert.equal(s1.isNew, true);

  const s2 = getOrCreateSession(storage, t0 + 10 * 60 * 1000);
  assert.equal(s2.isNew, false);
  assert.equal(s2.sessionId, s1.sessionId);

  const s3 = getOrCreateSession(
    storage,
    t0 + 10 * 60 * 1000 + SESSION_TIMEOUT_MS + 1000
  );
  assert.equal(s3.isNew, true);
  assert.notEqual(s3.sessionId, s1.sessionId);

  clearEventDedupeCache();
  assert.equal(shouldSendEvent("page_view:/", t0), true);
  assert.equal(shouldSendEvent("page_view:/", t0 + 500), false);
  assert.equal(shouldSendEvent("page_view:/", t0 + 2500), true);
});

test("aggregateAnalytics computes unique, returning, daily, source, and device stats", () => {
  const events = [
    {
      visitor_id: "v1",
      session_id: "s1",
      event_type: "page_view",
      page_path: "/",
      created_at: "2026-12-04T10:00:00Z",
    },
    {
      visitor_id: "v1",
      session_id: "s2",
      event_type: "page_view",
      page_path: "/#projects",
      created_at: "2026-12-05T10:00:00Z",
    },
    {
      visitor_id: "v2",
      session_id: "s3",
      event_type: "page_view",
      page_path: "/",
      created_at: "2026-12-05T11:00:00Z",
    },
  ];
  const sessions = [
    {
      session_id: "s1",
      visitor_id: "v1",
      started_at: "2026-12-04T10:00:00Z",
      last_activity_at: "2026-12-04T10:02:00Z",
      page_views: 1,
      source_category: "Google",
      device_category: "Desktop",
      browser_category: "Chrome",
      country: "IN",
      city: "Hyderabad",
    },
    {
      session_id: "s2",
      visitor_id: "v1",
      started_at: "2026-12-05T10:00:00Z",
      last_activity_at: "2026-12-05T10:04:00Z",
      page_views: 1,
      source_category: "Direct",
      device_category: "Desktop",
      browser_category: "Chrome",
      country: "IN",
      city: "Hyderabad",
    },
    {
      session_id: "s3",
      visitor_id: "v2",
      started_at: "2026-12-05T11:00:00Z",
      last_activity_at: "2026-12-05T11:01:00Z",
      page_views: 1,
      source_category: "LinkedIn",
      device_category: "Mobile",
      browser_category: "Safari",
      country: "US",
      city: null,
    },
  ];
  const counts = new Map([
    ["v1", 2],
    ["v2", 1],
  ]);

  const report = aggregateAnalytics({
    events,
    sessions,
    allVisitorSessionCounts: counts,
    contactCount: 2,
  });

  assert.equal(report.summary.totalViews, 3);
  assert.equal(report.summary.uniqueVisitors, 2);
  assert.equal(report.summary.totalSessions, 3);
  assert.equal(report.summary.returningVisitors, 1);
  assert.equal(report.summary.contactInquiries, 2);
  assert.equal(report.topPages[0].path, "/");
  assert.equal(report.topPages[0].views, 2);
});

test("API endpoints reject malformed payloads, bots, and unauthorized admin requests", async () => {
  const botRes = createMockRes();
  await trackHandler(
    {
      method: "POST",
      headers: { "user-agent": "curl/8.0" },
      body: {},
    },
    botRes
  );
  assert.equal(botRes.statusCode, 202);
  assert.equal(botRes.body.tracked, false);

  const badTrackRes = createMockRes();
  await trackHandler(
    {
      method: "POST",
      headers: { "user-agent": "Mozilla/5.0 Chrome/125.0" },
      body: { visitorId: "bad", sessionId: "bad", pagePath: "/admin" },
    },
    badTrackRes
  );
  assert.equal(badTrackRes.statusCode, 400);

  const badContactRes = createMockRes();
  await contactHandler(
    {
      method: "POST",
      headers: {},
      body: { name: "A", email: "bad", subject: "", message: "short" },
    },
    badContactRes
  );
  assert.equal(badContactRes.statusCode, 400);

  // Admin endpoints fail closed when unauthenticated (401 with env set, 503 if unset)
  const prevUrl = process.env.SUPABASE_URL;
  const prevKey = process.env.SUPABASE_SECRET_KEY;
  process.env.SUPABASE_URL = "https://example.supabase.co";
  process.env.SUPABASE_SECRET_KEY = "test-secret-placeholder";

  const unauthAnalytics = createMockRes();
  await adminAnalyticsHandler({ method: "GET", headers: {}, query: {} }, unauthAnalytics);
  assert.equal(unauthAnalytics.statusCode, 401);

  const unauthContacts = createMockRes();
  await adminContactsHandler({ method: "GET", headers: {}, query: {} }, unauthContacts);
  assert.equal(unauthContacts.statusCode, 401);

  if (prevUrl === undefined) delete process.env.SUPABASE_URL;
  else process.env.SUPABASE_URL = prevUrl;
  if (prevKey === undefined) delete process.env.SUPABASE_SECRET_KEY;
  else process.env.SUPABASE_SECRET_KEY = prevKey;
});
