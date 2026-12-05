import { createClient } from '@supabase/supabase-js';

let client;
export function supabaseServer() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('Server Supabase environment is not configured');
  if (!client) client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  return client;
}
export function json(res, status, body) { res.status(status).setHeader('Content-Type', 'application/json; charset=utf-8').end(JSON.stringify(body)); }
export function method(req, res, allowed) { if (!allowed.includes(req.method)) { res.setHeader('Allow', allowed.join(', ')); json(res, 405, { error: 'Method not allowed' }); return false; } return true; }
export async function readJson(req, maxBytes = 12000) {
  if (!req.headers['content-type']?.toLowerCase().includes('application/json')) throw Object.assign(new Error('Expected JSON'), { status: 415 });
  if (Number(req.headers['content-length'] || 0) > maxBytes) throw Object.assign(new Error('Request too large'), { status: 413 });
  let body = req.body;
  if (typeof body === 'string') { if (Buffer.byteLength(body) > maxBytes) throw Object.assign(new Error('Request too large'), { status: 413 }); try { body = JSON.parse(body); } catch { throw Object.assign(new Error('Invalid JSON body'), { status: 400 }); } }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw Object.assign(new Error('Invalid JSON body'), { status: 400 });
  return body;
}
export async function requireAdmin(req) {
  const token = (req.headers.authorization || '').startsWith('Bearer ') ? req.headers.authorization.slice(7) : '';
  if (!token) throw Object.assign(new Error('Authentication required'), { status: 401 });
  const url = process.env.SUPABASE_URL;
  const publishable = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY;
  if (!url || !publishable) throw new Error('Supabase authentication verification is not configured');
  const authClient = createClient(url, publishable, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: { user }, error } = await authClient.auth.getUser(token);
  if (error || !user?.id || !user.email) throw Object.assign(new Error('Invalid authentication'), { status: 401 });
  const expectedEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (expectedEmail && user.email.toLowerCase() !== expectedEmail) throw Object.assign(new Error('Forbidden'), { status: 403 });
  const { data: admin, error: adminError } = await supabaseServer().from('admin_users').select('user_id,role,enabled').eq('user_id', user.id).maybeSingle();
  if (adminError) throw new Error('Admin authorization lookup failed');
  if (!admin || admin.enabled !== true || !['admin', 'viewer'].includes(admin.role)) throw Object.assign(new Error('Forbidden'), { status: 403 });
  return { id: user.id, role: admin.role };
}
export function parseDateRange(req) {
  const start = new Date(String(req.query?.start || ''));
  const end = new Date(String(req.query?.end || ''));
  if (!Number.isFinite(start.getTime()) || !Number.isFinite(end.getTime()) || end <= start || end - start > 367 * 86400000) throw Object.assign(new Error('Provide valid start and end dates (maximum 367 days)'), { status: 400 });
  return { start: start.toISOString(), end: end.toISOString() };
}
export async function dashboardData(req) {
  const { start, end } = parseDateRange(req);
  const { data, error } = await supabaseServer().rpc('admin_dashboard_stats', { p_start: start, p_end: end });
  if (error) throw new Error('Unable to load analytics');
  return data;
}
export function fail(res, error) {
  const status = error?.status || 500;
  if (status === 500) console.error('API request failed', { message: error?.message || 'Unknown error' });
  json(res, status, { error: status === 500 ? 'Request could not be completed' : error.message });
}
