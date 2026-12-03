import { useDemoSession } from '@/features/auth/session';
import { PlaceholderScreen } from '@/features/home/placeholder-screen';
import { offersForSeller } from './mock-data';
import { SellerOffersScreen } from './seller-offers-screen';

export default function SellerOffersContainer() {
  const { session } = useDemoSession();
  if (session.role !== 'seller') return <PlaceholderScreen title="Offers" />;
  const sellerId = session.identity?.id;
  return <SellerOffersScreen offers={offersForSeller(sellerId)} />;
}
