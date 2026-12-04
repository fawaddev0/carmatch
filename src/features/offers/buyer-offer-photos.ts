import type { ImageSource } from 'expo-image';

const toyotaPhotos: ImageSource[] = [
  require('../../../assets/inventory/car-1/car1.jpeg'),
  require('../../../assets/inventory/car-1/car2.jpg'),
  require('../../../assets/inventory/car-1/car3.jpeg'),
];

const offerPhotos: Record<string, ImageSource[]> = {
  'buyer-offer-1': toyotaPhotos,
  'buyer-offer-2': toyotaPhotos,
};

export function photosForBuyerOffer(offerId: string): ImageSource[] {
  return offerPhotos[offerId] ?? [];
}
