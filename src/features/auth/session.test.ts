/// <reference types="jest" />
import { initialSession, sessionReducer, destination } from './session-state';

test('a new identity starts incomplete without storing credentials', () => {
  const session = sessionReducer(initialSession, { type: 'start', identity: { email: 'a@b.com', fullName: null } });
  expect(destination(session)).toBe('/onboarding/role');
  expect(JSON.stringify(session)).not.toContain('password');
});

test('completion requires identity and role and selects the role home', () => {
  const details = { phone: '+923001234567', address: 'Street, City' };
  expect(sessionReducer(initialSession, { type: 'complete', details })).toEqual(initialSession);
  const started = sessionReducer(initialSession, { type: 'start', identity: { email: 'a@b.com', fullName: null } });
  expect(sessionReducer(started, { type: 'complete', details })).toEqual(started);
  const selected = sessionReducer(started, { type: 'role', role: 'seller' });
  expect(destination(sessionReducer(selected, { type: 'complete', details }))).toBe('/seller');
});

test('role changes preserve drafts', () => {
  const draft = { phone: '+92', address: 'Home' };
  const session = sessionReducer(sessionReducer(initialSession, { type: 'draft', details: draft }), { type: 'role', role: 'buyer' });
  expect(session.contactDraft).toEqual(draft);
});

test('a fresh session clears an earlier completed profile', () => {
  const started = sessionReducer(initialSession, { type: 'start', identity: { email: 'first@example.com', fullName: null } });
  const selected = sessionReducer(started, { type: 'role', role: 'buyer' });
  const complete = sessionReducer(selected, { type: 'complete', details: { phone: '+12345678901', address: 'Home' } });
  expect(destination(complete)).toBe('/buyer');
  const fresh = sessionReducer(complete, { type: 'start', identity: { email: 'next@example.com', fullName: null } });
  expect(destination(fresh)).toBe('/onboarding/role');
  expect(fresh.contactDraft).toEqual({ phone: '', address: '' });
  expect(sessionReducer(fresh, { type: 'reset' })).toEqual(initialSession);
});
