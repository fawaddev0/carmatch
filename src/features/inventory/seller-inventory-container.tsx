import { useState } from 'react';
import { useDemoSession } from '@/features/auth/session';
import { PlaceholderScreen } from '@/features/home/placeholder-screen';
import { inventoryForSeller } from './mock-data';
import { SellerInventoryScreen } from './seller-inventory-screen';
export default function SellerInventoryContainer() {
  const { session } = useDemoSession();
  const [query, setQuery] = useState('');
  if (session.role !== 'seller') return <PlaceholderScreen title="Inventory" />;
  const inventory = inventoryForSeller(session.identity?.id);
  const term = query.trim().toLowerCase();
  const cars = inventory.filter(car => [car.title, car.make, car.model, car.variant, String(car.year), car.transmission, car.color].some(value => value.toLowerCase().includes(term)));
  return <SellerInventoryScreen cars={cars} query={query} onQueryChange={setQuery} hasInventory={inventory.length > 0} onAdd={() => {}} onEdit={() => {}} onDelete={() => {}} />;
}
