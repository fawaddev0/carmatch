import type { MockAccount } from './mock-accounts';

export type UserRole = 'buyer' | 'seller';
export type DemoIdentity = { email: string; fullName: string | null; id?: string };
export type ContactDetails = { phone: string; address: string; province?: string; city?: string; otherCity?: string };
export type DemoSession = { identity: DemoIdentity | null; role: UserRole | null; contactDraft: ContactDetails; onboardingComplete: boolean };
export const initialSession: DemoSession = { identity: null, role: null, contactDraft: { phone: '', address: '' }, onboardingComplete: false };
type Action = { type: 'mock'; account: MockAccount } | { type: 'start'; identity: DemoIdentity } | { type: 'role'; role: UserRole } | { type: 'draft'; details: ContactDetails } | { type: 'complete'; details: ContactDetails } | { type: 'reset' };
export function sessionReducer(state: DemoSession, action: Action): DemoSession {
  switch (action.type) {
    case 'mock': return { identity: action.account.identity, role: action.account.role, contactDraft: action.account.details, onboardingComplete: true };
    case 'start': return { ...initialSession, identity: action.identity };
    case 'role': return { ...state, role: action.role };
    case 'draft': return { ...state, contactDraft: action.details };
    case 'complete': return state.identity && state.role && action.details.phone && action.details.address ? { ...state, contactDraft: action.details, onboardingComplete: true } : state;
    case 'reset': return initialSession;
  }
}
export function destination(state: DemoSession): '/login' | '/onboarding/role' | '/buyer' | '/seller' {
  if (!state.identity) return '/login';
  if (!state.onboardingComplete || !state.role) return '/onboarding/role';
  return state.role === 'buyer' ? '/buyer' : '/seller';
}
