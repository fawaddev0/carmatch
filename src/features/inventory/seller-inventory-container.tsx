import { router } from 'expo-router';
import { useState } from 'react';
import { useDemoSession } from '@/features/auth/session';
import { PlaceholderScreen } from '@/features/home/placeholder-screen';
import { sellerInventoryKey, useInventory } from './inventory-context';
import { SellerInventoryScreen } from './seller-inventory-screen';
export default function SellerInventoryContainer() {
  const { session } = useDemoSession();
  const { cars: allCars } = useInventory();
  const [query, setQuery] = useState('');
  if (session.role !== 'seller') return <PlaceholderScreen title="Inventory" />;
  const sellerId = sellerInventoryKey(session.identity);
  const inventory = allCars.filter(car => sellerId && car.sellerId === sellerId);
  const term = query.trim().toLowerCase();
  const cars = inventory.filter(car => [car.title, car.make, car.model, car.variant, String(car.year), car.transmission, car.color].some(value => value.toLowerCase().includes(term)));
  return <SellerInventoryScreen cars={cars} query={query} onQueryChange={setQuery} hasInventory={inventory.length > 0} onAdd={() => router.push('/add-inventory')} onEdit={() => {}} onDelete={() => {}} />;
}
