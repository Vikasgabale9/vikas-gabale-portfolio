export const CONSENT_STORAGE_KEY = "vg-analytics-consent";
export const VISITOR_STORAGE_KEY = "vg-visitor-id";
export const SESSION_STORAGE_KEY = "vg-session-state";
export const SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes

const recentEventTimestamps = new Map();
const DEDUPE_WINDOW_MS = 2000;

export function generateUuid() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function getConsentDecision(storage = globalThis?.localStorage) {
  try {
    const value = storage?.getItem(CONSENT_STORAGE_KEY);
    return value === "accepted" || value === "rejected" ? value : null;
  } catch {
    return null;
  }
}

export function setConsentDecision(decision, storage = globalThis?.localStorage) {
  try {
    if (decision === "accepted" || decision === "rejected") {
      storage?.setItem(CONSENT_STORAGE_KEY, decision);
    } else {
      storage?.removeItem(CONSENT_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

export function getOrCreateVisitorId(storage = globalThis?.localStorage) {
  try {
    const existing = storage?.getItem(VISITOR_STORAGE_KEY);
    if (existing) return existing;
    const fresh = generateUuid();
    storage?.setItem(VISITOR_STORAGE_KEY, fresh);
    return fresh;
  } catch {
    return generateUuid();
  }
}

export function getOrCreateSession(
  storage = globalThis?.localStorage,
  nowMs = Date.now()
) {
  try {
    const raw = storage?.getItem(SESSION_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (
        parsed?.sessionId &&
        typeof parsed.lastActivity === "number" &&
        nowMs - parsed.lastActivity <= SESSION_TIMEOUT_MS
      ) {
        const updated = {
          sessionId: parsed.sessionId,
          lastActivity: nowMs,
          isNew: false,
        };
        storage?.setItem(
          SESSION_STORAGE_KEY,
          JSON.stringify({ sessionId: updated.sessionId, lastActivity: nowMs })
        );
        return updated;
      }
    }

    const fresh = {
      sessionId: generateUuid(),
      lastActivity: nowMs,
      isNew: true,
    };
    storage?.setItem(
      SESSION_STORAGE_KEY,
      JSON.stringify({ sessionId: fresh.sessionId, lastActivity: nowMs })
    );
    return fresh;
  } catch {
    return { sessionId: generateUuid(), lastActivity: nowMs, isNew: true };
  }
}

export function shouldSendEvent(eventKey, nowMs = Date.now()) {
  const last = recentEventTimestamps.get(eventKey);
  if (typeof last === "number" && nowMs - last < DEDUPE_WINDOW_MS) {
    return false;
  }
  recentEventTimestamps.set(eventKey, nowMs);
  return true;
}

export function clearEventDedupeCache() {
  recentEventTimestamps.clear();
}

export function extractUtmParams(search = "") {
  const params = new URLSearchParams(search);
  return {
    utmSource: params.get("utm_source") || "",
    utmMedium: params.get("utm_medium") || "",
    utmCampaign: params.get("utm_campaign") || "",
  };
}

export function isExcludedPath(pathname = "/") {
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

export async function trackAnalyticsEvent({
  eventType = "page_view",
  pagePath,
  pageTitle,
} = {}) {
  if (typeof window === "undefined") return { tracked: false };
  if (getConsentDecision() !== "accepted") return { tracked: false };

  const currentPath =
    pagePath || `${window.location.pathname}${window.location.hash || ""}`;
  if (isExcludedPath(window.location.pathname) || isExcludedPath(currentPath)) {
    return { tracked: false };
  }

  const dedupeKey = `${eventType}:${currentPath}`;
  if (!shouldSendEvent(dedupeKey)) {
    return { tracked: false, reason: "deduped" };
  }

  const visitorId = getOrCreateVisitorId();
  const session = getOrCreateSession();
  const utms = extractUtmParams(window.location.search);

  try {
    const response = await fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        visitorId,
        sessionId: session.sessionId,
        eventType,
        pagePath: currentPath.slice(0, 260),
        pageTitle: (pageTitle || document.title || "").slice(0, 180),
        referrer: (document.referrer || "").slice(0, 500),
        ...utms,
      }),
    });

    return { tracked: response.ok };
  } catch {
    return { tracked: false };
  }
}
