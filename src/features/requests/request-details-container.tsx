import { router, useLocalSearchParams } from 'expo-router';
import { useDemoSession } from '@/features/auth/session';
import { sellerInventoryKey, useInventory } from '@/features/inventory/inventory-context';
import { mockAccounts } from '@/features/auth/mock-accounts';
import { useRequests } from './request-context';
import { requestById } from './mock-data';
import { RequestDetailsScreen } from './request-details-screen';

export default function RequestDetailsContainer() {
  const { session } = useDemoSession();
  const { requests } = useRequests();
  const { cars } = useInventory();
  const sellerId = sellerInventoryKey(session.identity);
  const inventory = cars.filter(car => sellerId && car.sellerId === sellerId);
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const request = typeof id === 'string' ? requestById(id, requests) : undefined;
  const items = request ? [
    { label: 'Make', value: request.make }, { label: 'Model', value: request.model },
    { label: 'Variant', value: request.variant }, { label: 'Year', value: String(request.year) },
    { label: 'Transmission', value: request.transmission }, { label: 'Fuel type', value: request.fuel_type },
    { label: 'Color', value: request.color },
  ] : undefined;
  const buyer = request ? mockAccounts.find(account => account.role === 'buyer' && account.identity.id === request.buyer_id) : undefined;
  return <RequestDetailsScreen buyer={buyer ? { name: buyer.identity.fullName ?? 'Buyer', address: buyer.details.address } : undefined} budget={request ? `PKR ${request.budget.toLocaleString('en-PK')}` : undefined} title={request ? `${request.make} ${request.model} ${request.variant}` : undefined} items={items} onBack={() => router.canGoBack() ? router.back() : router.replace('/home')} cars={inventory} />;
}
