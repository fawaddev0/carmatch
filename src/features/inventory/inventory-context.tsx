import { createContext, useContext, useState, type ReactNode } from 'react';
import { inventoryCars, type InventoryCar } from './mock-data';

type InventoryContextValue = { cars: InventoryCar[]; addCar: (car: InventoryCar) => void };
const InventoryContext = createContext<InventoryContextValue | null>(null);
export function InventoryProvider({ children }: { children: ReactNode }) {
  const [cars, setCars] = useState<InventoryCar[]>(inventoryCars);
  return <InventoryContext.Provider value={{ cars, addCar: car => setCars(existing => [...existing, car]) }}>{children}</InventoryContext.Provider>;
}
export function useInventory() {
  const value = useContext(InventoryContext);
  if (!value) throw new Error('InventoryProvider is missing');
  return value;
}
export function sellerInventoryKey(identity: { id?: string; email: string } | null): string | undefined {
  return identity ? identity.id ?? `email:${identity.email.trim().toLowerCase()}` : undefined;
}
