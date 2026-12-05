import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const migration = await readFile(new URL('../supabase/migrations/202612050002_fix_session_rotation.sql', import.meta.url), 'utf8');
describe('session SQL contract', () => {
  it('closes the old session at its inactivity boundary and starts a clean one', () => {
    assert.match(migration, /last_seen_at \+ interval '30 minutes'/);
    assert.match(migration, /pg_catalog\.gen_random_uuid\(\)/);
    assert.match(migration, /started_at, last_seen_at, ended_at, page_count[\s\S]*pg_catalog\.now\(\), pg_catalog\.now\(\), null, 0/);
  });
  it('serializes visitor events and returns duplicate IDs without incrementing counts', () => {
    assert.match(migration, /pg_advisory_xact_lock/);
    assert.match(migration, /select e\.session_id into duplicate_session[\s\S]*if duplicate_session is not null then return duplicate_session/);
    assert.match(migration, /on conflict \(event_id\) do nothing/);
    assert.match(migration, /if inserted_event is not null then[\s\S]*page_count = s\.page_count \+ 1/);
  });
  it('allows execution only by service_role', () => { assert.match(migration, /revoke all on function public\.record_analytics_page_view[\s\S]*from public, anon, authenticated/); assert.match(migration, /grant execute on function public\.record_analytics_page_view[\s\S]*to service_role/); });
});
