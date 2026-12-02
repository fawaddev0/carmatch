import React, { createContext, useContext, useReducer } from 'react';
import type { MockAccount } from './mock-accounts';
import { initialSession, sessionReducer, type ContactDetails, type DemoIdentity, type DemoSession, type UserRole } from './session-state';

type SessionContext = { session: DemoSession; startMockSession: (account: MockAccount) => void; startDemoSession: (identity: DemoIdentity) => void; setRole: (role: UserRole) => void; setContactDraft: (details: ContactDetails) => void; completeOnboarding: (details: ContactDetails) => void; resetDemoSession: () => void };
const Context = createContext<SessionContext | null>(null);
export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [session, dispatch] = useReducer(sessionReducer, initialSession);
  return <Context.Provider value={{ session, startMockSession: account => dispatch({ type: 'mock', account }), startDemoSession: identity => dispatch({ type: 'start', identity }), setRole: role => dispatch({ type: 'role', role }), setContactDraft: details => dispatch({ type: 'draft', details }), completeOnboarding: details => dispatch({ type: 'complete', details }), resetDemoSession: () => dispatch({ type: 'reset' }) }}>{children}</Context.Provider>;
}
export function useDemoSession() { const value = useContext(Context); if (!value) throw new Error('SessionProvider is missing'); return value; }
