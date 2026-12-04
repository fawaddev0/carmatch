import { Redirect } from 'expo-router';
import { useDemoSession } from '@/features/auth/session';
import RequestCarScreen from '@/features/requests/request-car-screen';

export default function RequestCarRoute() {
  const { session } = useDemoSession();
  return session.role === 'buyer' ? <RequestCarScreen /> : <Redirect href="/home" />;
}
