import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { setConsent, getConsent, clearConsent, CONSENT_VERSION } from '../src/lib/consent.js';
import { readFile } from 'node:fs/promises';

const analytics = await readFile(new URL('../src/lib/analytics.js', import.meta.url), 'utf8');
const originalLocalStorage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
const values = new Map();
const localStorageMock = {
  getItem(key) { return values.has(key) ? values.get(key) : null; },
  setItem(key, value) { values.set(String(key), String(value)); },
  removeItem(key) { values.delete(String(key)); },
  clear() { values.clear(); },
};
before(() => {
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: localStorageMock });
});
after(() => {
  if (originalLocalStorage) Object.defineProperty(globalThis, 'localStorage', originalLocalStorage);
  else delete globalThis.localStorage;
});

describe('consent state changes', () => {
  it('tracks only after explicit acceptance and stores accept/reject outside analytics', () => {
    clearConsent(); assert.equal(getConsent(), 'unset'); assert.match(analytics, /getConsent\(\) !== 'accepted'/);
    assert.equal(setConsent('accepted'), true); assert.equal(getConsent(), 'accepted');
    assert.equal(setConsent('rejected'), true); assert.equal(getConsent(), 'rejected');
    clearConsent(); assert.equal(getConsent(), 'unset'); assert.equal(CONSENT_VERSION, '2026-12-05');
    assert.doesNotMatch(analytics, /consent_reject|consent_accept/);
  });
});
