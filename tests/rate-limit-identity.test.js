import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { trustedRateLimitAddress } from '../api/_lib/rate-limit-identity.js';
describe('Vercel rate-limit address parsing', () => {
  it('rejects caller-supplied forwarding values outside Vercel', () => {
    assert.equal(trustedRateLimitAddress({ headers: { 'x-forwarded-for': '203.0.113.5' } }, false), null);
  });
  it('uses only the right-most validated address on Vercel', () => {
    assert.equal(trustedRateLimitAddress({ headers: { 'x-forwarded-for': '198.51.100.1, 203.0.113.9' } }, true), '203.0.113.9');
    assert.equal(trustedRateLimitAddress({ headers: { 'x-forwarded-for': 'malformed' } }, true), null);
  });
});
