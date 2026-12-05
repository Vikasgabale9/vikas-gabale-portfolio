import { fail, json, method, requireAdmin, dashboardData } from '../_lib/server.js';
export default async function handler(req,res){if(!method(req,res,['GET']))return;try{await requireAdmin(req);const d=await dashboardData(req);return json(res,200,{devices:d.devices||[],browsers:d.browsers||[]})}catch(e){return fail(res,e)}}
