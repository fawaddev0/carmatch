/// <reference types="jest" />
import { initialSession, sessionReducer, destination } from './session-state';

test('a new identity starts incomplete without storing credentials', () => {
  const session = sessionReducer(initialSession, { type: 'start', identity: { email: 'a@b.com' } });
  expect(destination(session)).toBe('/onboarding/role');
  expect(JSON.stringify(session)).not.toContain('password');
});

test('completion requires identity and role and selects the role home', () => {
  const details = { phone: '+923001234567', address: 'Street, City' };
  expect(sessionReducer(initialSession, { type: 'complete', details })).toEqual(initialSession);
  const started = sessionReducer(initialSession, { type: 'start', identity: { email: 'a@b.com' } });
  expect(sessionReducer(started, { type: 'complete', details })).toEqual(started);
  const selected = sessionReducer(started, { type: 'role', role: 'seller' });
  expect(destination(sessionReducer(selected, { type: 'complete', details }))).toBe('/seller');
});

test('role changes preserve drafts', () => {
  const draft = { phone: '+92', address: 'Home' };
  const session = sessionReducer(sessionReducer(initialSession, { type: 'draft', details: draft }), { type: 'role', role: 'buyer' });
  expect(session.contactDraft).toEqual(draft);
});
