import { createHmac } from 'node:crypto';
import { trustedRateLimitAddress } from './rate-limit-identity.js';
import { supabaseServer } from './supabase.js';

// Vercel documents x-forwarded-for as the client/proxy chain. Use only its right-most
// validated address and do not trust forwarding headers outside the Vercel runtime.
export { trustedRateLimitAddress } from './rate-limit-identity.js';
export async function consumeRateLimit(req, kind, limit, seconds) {
  const secret = process.env.RATE_LIMIT_SECRET || process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  const address = trustedRateLimitAddress(req);
  if (!secret || !address) throw Object.assign(new Error('Trusted Vercel client metadata unavailable'), { status: 503 });
  const bucket = createHmac('sha256', secret).update(`${kind}:${address}`).digest('hex');
  const { data, error } = await supabaseServer().rpc('consume_api_rate_limit', { p_bucket_key: bucket, p_limit: limit, p_window_seconds: seconds });
  if (error) throw new Error('Rate limiter unavailable');
  return data === true;
}
