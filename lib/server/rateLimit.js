import crypto from "node:crypto";

const buckets = new Map();

function getEphemeralClientHash(req, scope) {
  const forwarded = req.headers?.["x-forwarded-for"] || "";
  const firstHop = String(forwarded).split(",")[0].trim();
  const ua = String(req.headers?.["user-agent"] || "");
  // Ephemeral one-way hash in memory only; never persisted or returned
  return crypto
    .createHash("sha256")
    .update(`${scope}:${firstHop}:${ua.slice(0, 64)}`)
    .digest("hex");
}

export function checkRateLimit(req, { scope, maxRequests, windowMs }) {
  const now = Date.now();
  const key = getEphemeralClientHash(req, scope);
  const entry = buckets.get(key);

  if (!entry || now > entry.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: maxRequests - 1 };
  }

  if (entry.count >= maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil((entry.resetAt - now) / 1000),
    };
  }

  entry.count += 1;
  return { allowed: true, remaining: maxRequests - entry.count };
}
