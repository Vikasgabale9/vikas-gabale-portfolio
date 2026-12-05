import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { calculateDateRange } from '../src/lib/date-ranges.js';
const time = value => new Date(value);
describe('Asia/Kolkata calendar date ranges', () => {
  const now = time('2026-12-05T12:00:00.000Z');
  it('uses today bounds', () => assert.deepEqual(calculateDateRange('today', '', '', now), { start: '2026-12-04T18:30:00.000Z', end: now.toISOString() }));
  it('uses inclusive 7, 30 and 90 calendar-day ranges', () => {
    assert.equal(calculateDateRange('7d', '', '', now).start, '2026-11-28T18:30:00.000Z');
    assert.equal(calculateDateRange('30d', '', '', now).start, '2026-11-05T18:30:00.000Z');
    assert.equal(calculateDateRange('90d', '', '', now).start, '2026-09-06T18:30:00.000Z');
  });
  it('validates and includes custom end date', () => {
    assert.deepEqual(calculateDateRange('custom', '2026-12-01', '2026-12-02', now), { start: '2026-11-30T18:30:00.000Z', end: '2026-12-02T18:30:00.000Z' });
    assert.throws(() => calculateDateRange('custom', '2026-12-03', '2026-12-02', now), RangeError);
    assert.throws(() => calculateDateRange('custom', '2026-02-30', '2026-03-01', now), RangeError);
    assert.throws(() => calculateDateRange('custom', '2025-01-01', '2026-12-31', now), RangeError);
  });
});
