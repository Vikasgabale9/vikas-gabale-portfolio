import { describe,it } from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const sql=await readFile(new URL('../supabase/migrations/202612050001_portfolio_analytics.sql',import.meta.url),'utf8');
describe('analytics migration security and correctness contracts',()=>{
it('enables RLS and revokes direct browser access',()=>{for(const t of ['admin_users','analytics_sessions','analytics_events','contact_submissions','api_rate_limits'])assert.match(sql,new RegExp(`alter table public\\.${t} enable row level security`));assert.match(sql,/revoke all on public\.admin_users[\s\S]+from anon, authenticated/)});
it('enforces event idempotency and serial session operations',()=>{assert.match(sql,/event_id uuid not null unique/);assert.match(sql,/pg_advisory_xact_lock/);assert.match(sql,/on conflict \(event_id\) do nothing/);assert.match(sql,/interval '30 minutes'/)});
it('does not store an IP field and exposes no direct read policy',()=>{assert.doesNotMatch(sql,/\bip_address\b/i);assert.match(sql,/Intentionally no policies/)});
});
