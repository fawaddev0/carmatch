import type { BuyerRequest } from '../requests/mock-data';
import type { SellerOffer } from './mock-data';

export function compareOffer(offer: SellerOffer, request: BuyerRequest) {
  const fields: { label: string; offered?: string; requested: string }[] = [
    { label: 'Car', offered: offer.vehicle, requested: `${request.make} ${request.model}` },
    { label: 'Variant', offered: offer.variant, requested: request.variant },
    { label: 'Year', offered: String(offer.year), requested: String(request.year) },
    { label: 'Transmission', offered: offer.transmission, requested: request.transmission },
    { label: 'Fuel type', requested: request.fuel_type },
    { label: 'Color', offered: offer.color, requested: request.color },
  ];
  return fields.map(field => ({ ...field, result: !field.offered?.trim() ? 'unavailable' as const : field.offered.trim().toLowerCase() === field.requested.trim().toLowerCase() ? 'match' as const : 'different' as const }));
}

export function decideOffer(offers: SellerOffer[], id: string, buyerId: string, status: 'accepted' | 'rejected'): SellerOffer[] {
  return offers.map(offer => offer.id === id && offer.buyerId === buyerId && offer.status === 'pending' ? { ...offer, status } : offer);
}
