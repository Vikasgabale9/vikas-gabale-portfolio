import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { setConsent, getConsent, clearConsent, CONSENT_VERSION } from '../src/lib/consent.js';
import { readFile } from 'node:fs/promises';
const analytics = await readFile(new URL('../src/lib/analytics.js', import.meta.url), 'utf8');
describe('consent state changes', () => {
  it('tracks only after explicit acceptance and stores accept/reject outside analytics', () => {
    clearConsent(); assert.equal(getConsent(), 'unset'); assert.match(analytics, /getConsent\(\) !== 'accepted'/);
    assert.equal(setConsent('accepted'), true); assert.equal(getConsent(), 'accepted');
    assert.equal(setConsent('rejected'), true); assert.equal(getConsent(), 'rejected');
    clearConsent(); assert.equal(getConsent(), 'unset'); assert.equal(CONSENT_VERSION, '2026-12-05');
    assert.doesNotMatch(analytics, /consent_reject|consent_accept/);
  });
});
