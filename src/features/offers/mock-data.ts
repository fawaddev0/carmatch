export type SellerOffer = {
  id: string;
  sellerId: string;
  buyerId?: string;
  requestId?: string;
  vehicle: string;
  variant: string;
  year: number;
  color?: string;
  transmission: string;
  buyer: string;
  price: number;
  sentDate: string;
  status: 'pending' | 'accepted' | 'rejected';
};

export const sellerOffers: SellerOffer[] = [
  { id: 'buyer-offer-1', sellerId: 'alex', buyerId: 'williams', requestId: 'corolla-grande', vehicle: 'Toyota Corolla', variant: 'Altis Grande', year: 2021, color: 'White', transmission: 'Automatic', buyer: 'Williams Khan', price: 6350000, sentDate: '2 Dec 2026', status: 'pending' },
  { id: 'buyer-offer-2', sellerId: 'jason', buyerId: 'williams', requestId: 'corolla-grande', vehicle: 'Toyota Corolla', variant: 'Altis Grande', year: 2021, color: 'White', transmission: 'Automatic', buyer: 'Williams Khan', price: 6450000, sentDate: '3 Dec 2026', status: 'pending' },
  { id: 'buyer-offer-3', sellerId: 'alex', buyerId: 'newton', requestId: 'city-aspire', vehicle: 'Honda City', variant: 'Aspire', year: 2021, color: 'Silver', transmission: 'Automatic', buyer: 'Newton Ahmed', price: 5100000, sentDate: '2 Dec 2026', status: 'pending' },
  { id: 'offer-1', sellerId: 'alex', vehicle: 'Toyota Corolla', variant: 'Altis Grande', year: 2021, color: 'White', transmission: 'Automatic', buyer: 'Ahmed Khan', price: 6500000, sentDate: '28 Nov 2026', status: 'pending' },
  { id: 'offer-2', sellerId: 'alex', vehicle: 'Honda Civic', variant: 'Oriel', year: 2020, color: 'Black', transmission: 'Automatic', buyer: 'Sara Malik', price: 6000000, sentDate: '24 Nov 2026', status: 'accepted' },
  { id: 'offer-3', sellerId: 'alex', vehicle: 'Toyota Corolla', variant: 'Altis Grande', year: 2021, color: 'Silver', transmission: 'Automatic', buyer: 'Ali Raza', price: 6300000, sentDate: '18 Nov 2026', status: 'rejected' },
  { id: 'offer-4', sellerId: 'jason', vehicle: 'Suzuki Swift', variant: 'GLX', year: 2019, color: 'Gray', transmission: 'Automatic', buyer: 'Fatima Ahmed', price: 3400000, sentDate: '26 Nov 2026', status: 'pending' },
  { id: 'offer-5', sellerId: 'jason', vehicle: 'Honda City', variant: 'Aspire', year: 2022, color: 'White', transmission: 'Automatic', buyer: 'Usman Ali', price: 5400000, sentDate: '20 Nov 2026', status: 'accepted' },
];

export function offersForSeller(sellerId: string | undefined, records: readonly SellerOffer[] = sellerOffers) {
  return sellerId ? records.filter(offer => offer.sellerId === sellerId) : [];
}

export function sellerOfferStats(sellerId: string | undefined, records: readonly SellerOffer[] = sellerOffers) {
  const offers = offersForSeller(sellerId, records);
  return { total: offers.length, accepted: offers.filter(offer => offer.status === 'accepted').length, rejected: offers.filter(offer => offer.status === 'rejected').length };
}

export function offersForBuyer(buyerId: string | undefined, requestIds: readonly string[], records: readonly SellerOffer[] = sellerOffers) {
  return buyerId ? records.filter(offer => offer.buyerId === buyerId && !!offer.requestId && requestIds.includes(offer.requestId)) : [];
}
