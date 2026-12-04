import { createContext, useContext, useState, type ReactNode } from 'react';
import { sellerOffers, type SellerOffer } from './mock-data';
import { decideOffer } from './offer-details-logic';

type OfferContextValue = { offers: SellerOffer[]; decide: (id: string, buyerId: string, status: 'accepted' | 'rejected') => void };
const OfferContext = createContext<OfferContextValue | null>(null);
export function OfferProvider({ children }: { children: ReactNode }) {
  const [offers, setOffers] = useState<SellerOffer[]>(sellerOffers);
  return <OfferContext.Provider value={{ offers, decide: (id, buyerId, status) => setOffers(current => decideOffer(current, id, buyerId, status)) }}>{children}</OfferContext.Provider>;
}
export function useOffers() {
  const value = useContext(OfferContext);
  if (!value) throw new Error('OfferProvider is missing');
  return value;
}
