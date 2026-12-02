export type SellerOffer = { id: string; sellerId: string; status: 'pending' | 'accepted' | 'rejected' };
export const sellerOffers: SellerOffer[] = [];
export function sellerOfferStats(sellerId: string | undefined, records: readonly SellerOffer[] = sellerOffers) {
  const offers = sellerId ? records.filter(offer => offer.sellerId === sellerId) : [];
  return { total: offers.length, accepted: offers.filter(offer => offer.status === 'accepted').length, rejected: offers.filter(offer => offer.status === 'rejected').length };
}
