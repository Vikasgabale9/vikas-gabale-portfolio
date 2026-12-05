import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { validateAnalyticsPayload } from '../api/_lib/validation.js';
const sample = () => ({ visitorKey: randomUUID(), sessionId: randomUUID(), eventId: randomUUID(), eventType: 'page_view', pagePath: '/projects', pageTitle: 'Projects', referrer: null, utm: { source: 'newsletter', medium: 'email', campaign: 'winter' }, deviceCategory: 'desktop', browserCategory: 'Chrome', operatingSystem: 'Linux' });
describe('analytics payload validation', () => {
  it('accepts valid page views and returns normalized UTM fields', () => { const result = validateAnalyticsPayload(sample()); assert.equal(result.pagePath, '/projects'); assert.equal(result.utmSource, 'newsletter'); assert.equal(result.utmMedium, 'email'); assert.equal(result.utmCampaign, 'winter'); });
  it('rejects unknown event fields, invalid IDs, event names and paths', () => {
    assert.throws(() => validateAnalyticsPayload({ ...sample(), extra: true }));
    assert.throws(() => validateAnalyticsPayload({ ...sample(), eventId: 'bad' }));
    assert.throws(() => validateAnalyticsPayload({ ...sample(), eventType: 'identify' }));
    assert.throws(() => validateAnalyticsPayload({ ...sample(), pagePath: '//evil.example' }));
  });
  it('rejects unrecognized nested UTM properties', () => assert.throws(() => validateAnalyticsPayload({ ...sample(), utm: { source: 'x', term: 'private' } })));
});
