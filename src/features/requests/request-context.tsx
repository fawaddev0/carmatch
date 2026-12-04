import { createContext, useContext, useState, type ReactNode } from 'react';
import { buyerRequests, type BuyerRequest } from './mock-data';

type RequestContextValue = { requests: BuyerRequest[]; addRequest: (request: BuyerRequest) => void };
const RequestContext = createContext<RequestContextValue | null>(null);

export function RequestProvider({ children }: { children: ReactNode }) {
  const [requests, setRequests] = useState<BuyerRequest[]>(buyerRequests);
  return <RequestContext.Provider value={{ requests, addRequest: request => setRequests(current => [request, ...current]) }}>{children}</RequestContext.Provider>;
}

export function useRequests() {
  const value = useContext(RequestContext);
  if (!value) throw new Error('RequestProvider is missing');
  return value;
}

export function buyerRequestKey(identity: { id?: string; email: string } | null): string | undefined {
  return identity ? identity.id ?? `email:${identity.email.trim().toLowerCase()}` : undefined;
}
