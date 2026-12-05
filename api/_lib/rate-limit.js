import { createHmac } from 'node:crypto';
import net from 'node:net';
import { supabaseServer } from './supabase.js';

// Vercel documents x-forwarded-for as the client/proxy chain. Vercel appends the
// connecting client address; use only the right-most validated address, never the
// left-most caller-provided portion. Outside Vercel, do not trust forwarding headers.
export function trustedRateLimitAddress(req) {
  if (process.env.VERCEL !== '1') return null;
  const chain = String(req.headers['x-forwarded-for'] || '').split(',').map(value => value.trim());
  if (!chain.length) return null;
  const address = chain.at(-1);
  return net.isIP(address) ? address : null;
}
export async function consumeRateLimit(req, kind, limit, seconds) {
  const secret = process.env.RATE_LIMIT_SECRET || process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  const address = trustedRateLimitAddress(req);
  // Fail closed rather than putting every missing/spoofed-header caller in one bucket.
  if (!secret || !address) throw Object.assign(new Error('Trusted Vercel client metadata unavailable'), { status: 503 });
  const bucket = createHmac('sha256', secret).update(`${kind}:${address}`).digest('hex');
  const { data, error } = await supabaseServer().rpc('consume_api_rate_limit', { p_bucket_key: bucket, p_limit: limit, p_window_seconds: seconds });
  if (error) throw new Error('Rate limiter unavailable');
  return data === true;
}
