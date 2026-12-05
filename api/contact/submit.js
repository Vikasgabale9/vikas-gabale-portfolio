import { consumeRateLimit } from '../_lib/rate-limit.js';
import { fail, json, method, readJson } from '../_lib/server.js';
import { supabaseServer } from '../_lib/supabase.js';
import { randomUUID } from 'node:crypto';

const bounded = (value, max) => typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max) : '';
export default async function handler(req, res) {
  if (!method(req, res, ['POST'])) return;
  try {
    if (!await consumeRateLimit(req, 'contact', 3, 3600)) return json(res, 429, { error: 'Please wait before sending another inquiry.' });
    const body = await readJson(req, 9000);
    if (Object.keys(body).some(key => !['submissionId', 'name', 'email', 'subject', 'message', 'website'].includes(key))) return json(res, 400, { error: 'Unexpected form fields' });
    if (typeof body.website === 'string' && body.website.trim()) return json(res, 200, { ok: true });
    const name = bounded(body.name, 120);
    const email = bounded(body.email, 320).toLowerCase();
    const subject = bounded(body.subject, 200);
    const message = bounded(body.message, 5000);
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !subject || !message) return json(res, 400, { error: 'Check the required fields and try again.' });
    const submissionId = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.submissionId || '') ? body.submissionId : randomUUID();
    const { error } = await supabaseServer().from('contact_submissions').insert({ submission_id: submissionId, name, email, subject, message, status: 'new' });
    if (error?.code === '23505') return json(res, 200, { ok: true, submissionId });
    if (error) throw new Error('Contact storage failed');
    return json(res, 201, { ok: true, submissionId });
  } catch (error) { return fail(res, error); }
}
