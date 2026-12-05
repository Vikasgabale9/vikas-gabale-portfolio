import { randomUUID } from 'node:crypto';
import { fail, json, method, rateLimit, readJson, supabaseServer } from '../_lib/server.js';

const bounded = (v, max) => typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,max) : '';
export default async function handler(req,res) {
  if (!method(req,res,['POST'])) return;
  try {
    if (!await rateLimit(req,'contact',3,3600)) return json(res,429,{error:'Please wait before sending another inquiry.'});
    const b = await readJson(req,9000);
    if (Object.keys(b).some(k=>!['submissionId','name','email','subject','message','website'].includes(k))) return json(res,400,{error:'Unexpected form fields'});
    if (typeof b.website === 'string' && b.website.trim()) return json(res,200,{ok:true});
    const name=bounded(b.name,120), email=bounded(b.email,320).toLowerCase(), subject=bounded(b.subject,200), message=bounded(b.message,5000);
    if (!name || name.length<1 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !subject || !message) return json(res,400,{error:'Check the required fields and try again.'});
    const submissionId=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(b.submissionId||'')?b.submissionId:randomUUID();
    const {error}=await supabaseServer().from('contact_submissions').insert({submission_id:submissionId,name,email,subject,message,status:'new'});
    if (error?.code==='23505') return json(res,200,{ok:true,submissionId});
    if (error) throw new Error('Contact storage failed');
    return json(res,201,{ok:true,submissionId});
  } catch(error) { return fail(res,error); }
}
