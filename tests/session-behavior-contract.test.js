import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const source = await readFile(new URL('../supabase/migrations/202612050002_fix_session_rotation.sql', import.meta.url), 'utf8');
describe('event duplicate/session expiry contract', () => {
  it('checks duplicate IDs before updating session timestamps', () => {
    assert.ok(source.indexOf('select e.session_id into duplicate_session') < source.indexOf('update public.analytics_sessions s\n      set last_seen_at'));
  });
  it('expires only sessions past the 30-minute boundary and creates new ones at server now', () => {
    assert.match(source, /last_seen_at <= pg_catalog\.now\(\) - interval '30 minutes'/);
    assert.match(source, /started_at, last_seen_at, ended_at, page_count[\s\S]*pg_catalog\.now\(\), pg_catalog\.now\(\), null, 0/);
  });
});
