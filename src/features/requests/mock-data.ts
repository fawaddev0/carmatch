export type BuyerRequest = {
  id: string; make: string; model: string; variant: string; year: number; budget: number;
  transmission: string; fuel_type: string; color: string; is_urgent: boolean; buyer_id: string; posted_at: string;
};

export const buyerRequests: BuyerRequest[] = [
  { id: 'corolla-grande', make: 'Toyota', model: 'Corolla', variant: 'Altis Grande', year: 2021, budget: 6500000, transmission: 'Automatic', fuel_type: 'Petrol', color: 'White', is_urgent: true, buyer_id: 'williams', posted_at: '2026-11-30T00:00:00+05:00' },
  { id: 'civic-oriel', make: 'Honda', model: 'Civic', variant: 'Oriel', year: 2020, budget: 6000000, transmission: 'Automatic', fuel_type: 'Petrol', color: 'Black', is_urgent: false, buyer_id: 'williams', posted_at: '2026-11-29T00:00:00+05:00' },
  { id: 'swift-glx', make: 'Suzuki', model: 'Swift', variant: 'GLX', year: 2022, budget: 4800000, transmission: 'Automatic', fuel_type: 'Petrol', color: 'Silver', is_urgent: false, buyer_id: 'williams', posted_at: '2026-11-28T00:00:00+05:00' },
  { id: 'sportage-awd', make: 'Kia', model: 'Sportage', variant: 'AWD', year: 2021, budget: 8000000, transmission: 'Automatic', fuel_type: 'Petrol', color: 'Gray', is_urgent: true, buyer_id: 'williams', posted_at: '2026-11-27T00:00:00+05:00' },
  { id: 'yaris-ativ', make: 'Toyota', model: 'Yaris', variant: 'ATIV', year: 2022, budget: 5000000, transmission: 'Manual', fuel_type: 'Petrol', color: 'Blue', is_urgent: false, buyer_id: 'williams', posted_at: '2026-11-26T00:00:00+05:00' },
  { id: 'city-aspire', make: 'Honda', model: 'City', variant: 'Aspire', year: 2021, budget: 5200000, transmission: 'Automatic', fuel_type: 'Petrol', color: 'White', is_urgent: false, buyer_id: 'newton', posted_at: '2026-11-30T00:00:00+05:00' },
  { id: 'alto-vxl', make: 'Suzuki', model: 'Alto', variant: 'VXL', year: 2023, budget: 3200000, transmission: 'Automatic', fuel_type: 'Petrol', color: 'Silver', is_urgent: true, buyer_id: 'newton', posted_at: '2026-11-28T00:00:00+05:00' },
];

export function requestsForBuyer(buyerId: string | undefined, records: readonly BuyerRequest[] = buyerRequests): BuyerRequest[] {
  return records.filter(request => request.buyer_id === buyerId);
}

export function filterBuyerRequests(query: string, records: readonly BuyerRequest[] = buyerRequests): BuyerRequest[] {
  const term = query.trim().toLowerCase();
  return records.filter(request => [request.make, request.model, request.variant, String(request.year), request.transmission, request.fuel_type, request.color].some(value => value.toLowerCase().includes(term)));
}

export function requestById(id: string, records: readonly BuyerRequest[] = buyerRequests): BuyerRequest | undefined {
  return records.find(request => request.id === id);
}

// Demo viewers are tied to fixture request IDs; newly posted requests start empty.
const requestViewerNames: Record<string, readonly string[]> = {
  'corolla-grande': ['Alex Carter', 'Jason Malik'],
  'civic-oriel': ['Alex Carter'],
  'city-aspire': ['Alex Carter', 'Jason Malik'],
  'alto-vxl': ['Jason Malik'],
};

export function viewersForRequest(requestId: string): readonly string[] {
  return requestViewerNames[requestId] ?? [];
}
