const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_EVENTS = new Set([
  "page_view",
  "section_view",
  "outbound_click",
  "resume_download",
]);

const BOT_PATTERN =
  /(bot|crawler|spider|slurp|bingpreview|facebookexternalhit|whatsapp|telegrambot|headlesschrome|lighthouse|pagespeed|curl\/|wget\/|python-requests|postmanruntime|uptimerobot|pingdom|ahrefs|semrush|mj12bot)/i;

export function sanitizeText(value, maxLength = 255) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

export function isValidUuid(value) {
  return typeof value === "string" && UUID_REGEX.test(value.trim());
}

export function isBotUserAgent(userAgent = "") {
  if (!userAgent || typeof userAgent !== "string") return true;
  return BOT_PATTERN.test(userAgent);
}

export function parseDeviceInfo(userAgent = "") {
  const ua = String(userAgent);

  let deviceCategory = "Desktop";
  if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/i.test(ua)) {
    deviceCategory = "Tablet";
  } else if (/mobile|iphone|ipod|android.*mobile|blackberry|iemobile|opera mini/i.test(ua)) {
    deviceCategory = "Mobile";
  }

  let browserCategory = "Other";
  if (/edg\//i.test(ua)) browserCategory = "Edge";
  else if (/opr\/|opera/i.test(ua)) browserCategory = "Opera";
  else if (/chrome|crios/i.test(ua) && !/edg\//i.test(ua)) browserCategory = "Chrome";
  else if (/firefox|fxios/i.test(ua)) browserCategory = "Firefox";
  else if (/safari/i.test(ua) && !/chrome|crios|android/i.test(ua)) browserCategory = "Safari";

  let osCategory = "Other";
  if (/windows nt/i.test(ua)) osCategory = "Windows";
  else if (/iphone|ipad|ipod/i.test(ua)) osCategory = "iOS";
  else if (/android/i.test(ua)) osCategory = "Android";
  else if (/mac os x|macintosh/i.test(ua)) osCategory = "macOS";
  else if (/linux/i.test(ua)) osCategory = "Linux";

  return { deviceCategory, browserCategory, osCategory };
}

export function classifySource(referrer = "", utmSource = "") {
  const combined = `${utmSource} ${referrer}`.toLowerCase();
  if (/google\.|gclid|google/i.test(combined)) return "Google";
  if (/linkedin\.|lnkd\.in|linkedin/i.test(combined)) return "LinkedIn";
  if (/github\.|github/i.test(combined)) return "GitHub";
  if (!referrer && !utmSource) return "Direct";
  try {
    if (referrer) {
      const host = new URL(referrer).hostname.toLowerCase();
      if (host === "vikasgabale.in" || host === "www.vikasgabale.in") {
        return "Direct";
      }
    }
  } catch {
    // Ignore malformed referrer URL
  }
  return "Other";
}

export function extractGeo(req) {
  const headers = req?.headers || {};
  const rawCountry = headers["x-vercel-ip-country"];
  const rawCity = headers["x-vercel-ip-city"];

  const country = rawCountry ? sanitizeText(String(rawCountry), 64) : null;
  let city = null;
  if (rawCity) {
    try {
      city = sanitizeText(decodeURIComponent(String(rawCity)), 100);
    } catch {
      city = sanitizeText(String(rawCity), 100);
    }
  }

  return {
    country: country || null,
    city: city || null,
  };
}

export function validateTrackPayload(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, error: "Invalid request payload." };
  }

  // Reject attempts to pass privileged or raw-IP fields
  if ("isAdmin" in body || "role" in body || "ip" in body || "ipAddress" in body) {
    return { ok: false, error: "Disallowed fields in tracking payload." };
  }

  const visitorId = sanitizeText(body.visitorId, 64);
  const sessionId = sanitizeText(body.sessionId, 64);
  const eventType = sanitizeText(body.eventType || "page_view", 40);
  const pagePath = sanitizeText(body.pagePath || "/", 260);
  const pageTitle = sanitizeText(body.pageTitle || "", 180) || null;
  const referrer = sanitizeText(body.referrer || "", 500) || null;
  const utmSource = sanitizeText(body.utmSource || "", 100) || null;
  const utmMedium = sanitizeText(body.utmMedium || "", 100) || null;
  const utmCampaign = sanitizeText(body.utmCampaign || "", 120) || null;

  if (!isValidUuid(visitorId) || !isValidUuid(sessionId)) {
    return { ok: false, error: "Invalid visitor or session identifier." };
  }

  if (!ALLOWED_EVENTS.has(eventType)) {
    return { ok: false, error: "Unsupported event type." };
  }

  if (!pagePath.startsWith("/") || pagePath.startsWith("/admin")) {
    return { ok: false, error: "Invalid or excluded page path." };
  }

  return {
    ok: true,
    data: {
      visitorId,
      sessionId,
      eventType,
      pagePath,
      pageTitle,
      referrer,
      utmSource,
      utmMedium,
      utmCampaign,
      sourceCategory: classifySource(referrer || "", utmSource || ""),
    },
  };
}

export function validateContactPayload(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, error: "Invalid contact payload." };
  }

  // Honeypot field check (bots often populate hidden fields)
  if (sanitizeText(body.website || body.company || "", 100)) {
    return { ok: false, isSpam: true, error: "Spam detected." };
  }

  const name = sanitizeText(body.name, 120);
  const email = sanitizeText(body.email, 160).toLowerCase();
  const subject = sanitizeText(body.subject, 180);
  const message = sanitizeText(body.message, 4000);
  const projectType = sanitizeText(body.projectType || "", 120) || null;
  const budget = sanitizeText(body.budget || "", 80) || null;
  const timeline = sanitizeText(body.timeline || "", 80) || null;

  if (name.length < 2) {
    return { ok: false, error: "Please enter your name (at least 2 characters)." };
  }
  if (!EMAIL_REGEX.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (subject.length < 2) {
    return { ok: false, error: "Please enter a subject." };
  }
  if (message.length < 10) {
    return {
      ok: false,
      error: "Please describe your inquiry (at least 10 characters).",
    };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      subject,
      message,
      projectType,
      budget,
      timeline,
    },
  };
}
