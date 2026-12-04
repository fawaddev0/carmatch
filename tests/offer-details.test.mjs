import { strict as assert } from 'node:assert';
import { compareOffer, decideOffer } from '../src/features/offers/offer-details-logic.ts';

const request = { make: 'Toyota', model: 'Corolla', variant: 'Grande', year: 2021, transmission: 'Automatic', color: 'White', fuel_type: 'Petrol', budget: 100, id: 'r', buyer_id: 'b', is_urgent: false, posted_at: '' };
const offer = { id: 'o', sellerId: 's', buyerId: 'b', requestId: 'r', vehicle: 'Toyota Corolla', variant: 'Grande', year: 2021, transmission: 'Automatic', color: 'Silver', buyer: 'Buyer', price: 90, sentDate: '', status: 'pending' };
const rows = compareOffer(offer, request);
assert.equal(rows.find(row => row.label === 'Car')?.result, 'match');
assert.equal(rows.find(row => row.label === 'Color')?.result, 'different');
assert.equal(rows.find(row => row.label === 'Fuel type')?.result, 'unavailable');
assert.equal(decideOffer([offer], 'o', 'b', 'accepted')[0].status, 'accepted');
assert.equal(decideOffer([offer], 'o', 'other', 'accepted')[0].status, 'pending');
assert.equal(decideOffer([{ ...offer, status: 'rejected' }], 'o', 'b', 'accepted')[0].status, 'rejected');
