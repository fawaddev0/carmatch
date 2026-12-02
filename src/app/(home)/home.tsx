import { useDemoSession } from '@/features/auth/session';
import BuyerHomeScreen from '@/features/home/buyer-home';
import SellerHomeScreen from '@/features/home/seller-home';

export default function HomeScreen() {
  const { session } = useDemoSession();
  return session.role === 'seller' ? <SellerHomeScreen /> : <BuyerHomeScreen />;
}
