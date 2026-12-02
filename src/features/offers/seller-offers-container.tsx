import { useDemoSession } from '@/features/auth/session';
import { PlaceholderScreen } from '@/features/home/placeholder-screen';
import { sellerOfferStats } from './mock-data';
import { SellerOffersScreen } from './seller-offers-screen';
export default function SellerOffersContainer() {
  const { session } = useDemoSession();
  if (session.role !== 'seller') return <PlaceholderScreen title="Offers" />;
  return <SellerOffersScreen stats={sellerOfferStats(session.identity?.id)} />;
}
