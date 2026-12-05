import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { trustedRateLimitAddress } from '../api/_lib/rate-limit.js';
describe('Vercel rate-limit address parsing', () => {
  it('rejects caller-supplied forwarding values outside Vercel', () => { const old = process.env.VERCEL; delete process.env.VERCEL; assert.equal(trustedRateLimitAddress({ headers: { 'x-forwarded-for': '203.0.113.5' } }), null); if (old !== undefined) process.env.VERCEL = old; });
  it('uses only the right-most validated address on Vercel', () => { const old = process.env.VERCEL; process.env.VERCEL = '1'; assert.equal(trustedRateLimitAddress({ headers: { 'x-forwarded-for': '198.51.100.1, 203.0.113.9' } }), '203.0.113.9'); assert.equal(trustedRateLimitAddress({ headers: { 'x-forwarded-for': 'malformed' } }), null); if (old === undefined) delete process.env.VERCEL; else process.env.VERCEL = old; });
});
