import type { ImageSource } from 'expo-image';
export type InventoryCar = { id: string; sellerId: string; title: string; price: number; make: string; model: string; variant: string; year: number; transmission: string; fuelType: string; color: string; images: ImageSource[] };
export const inventoryCars: InventoryCar[] = [
  { id: 'corolla-demo', sellerId: 'alex', title: '2021 Toyota Corolla Altis Grande', price: 6500000, make: 'Toyota', model: 'Corolla', variant: 'Altis Grande', year: 2021, transmission: 'Automatic', fuelType: 'Petrol', color: 'White', images: [require('../../../assets/inventory/car-1/car1.jpeg'), require('../../../assets/inventory/car-1/car2.jpg'), require('../../../assets/inventory/car-1/car3.jpeg')] },
  { id: 'civic-demo', sellerId: 'alex', title: '2020 Honda Civic Oriel', price: 6000000, make: 'Honda', model: 'Civic', variant: 'Oriel', year: 2020, transmission: 'Automatic', fuelType: 'Petrol', color: 'Black', images: [require('../../../assets/inventory/car-2/car4.jpeg'), require('../../../assets/inventory/car-2/car5.jpeg')] },
];
export function inventoryForSeller(sellerId: string | undefined): InventoryCar[] {
  return sellerId ? inventoryCars.filter(car => car.sellerId === sellerId) : [];
}
