import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { SessionProvider, useDemoSession } from '@/features/auth/session';
import { RequestProvider } from '@/features/requests/request-context';
import { OfferProvider } from '@/features/offers/offer-context';
import { InventoryProvider } from '@/features/inventory/inventory-context';
import { theme } from '@/constants/theme';

function Routes() {
  const { session } = useDemoSession();
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.colors.canvas } }}>
    <Stack.Screen name="index" />
    <Stack.Protected guard={__DEV__}><Stack.Screen name="(dev)/design-system" /></Stack.Protected>
    <Stack.Protected guard={!session.identity}><Stack.Screen name="(auth)/login" /><Stack.Screen name="(auth)/signup" /></Stack.Protected>
    <Stack.Protected guard={!!session.identity && !session.onboardingComplete}><Stack.Screen name="(onboarding)/onboarding/role" /><Stack.Protected guard={!!session.role}><Stack.Screen name="(onboarding)/onboarding/details" /></Stack.Protected></Stack.Protected>
    <Stack.Protected guard={!!session.identity && session.onboardingComplete && !!session.role}><Stack.Screen name="(home)" /><Stack.Screen name="request-details/[id]" /><Stack.Protected guard={session.role === 'buyer'}><Stack.Screen name="offer-details/[id]" /></Stack.Protected><Stack.Protected guard={session.role === 'seller'}><Stack.Screen name="add-inventory" /></Stack.Protected></Stack.Protected>
  </Stack>;
}
export default function RootLayout() {
  const [loaded, error] = useFonts([{ fontFamily: 'Figtree', fontDefinitions: [{ path: require('../../assets/fonts/Figtree-Variable.ttf'), weight: '300 900' }] }]);
  if (!loaded && !error) return null;
  return <SessionProvider><InventoryProvider><RequestProvider><OfferProvider><StatusBar style="dark" /><Routes /></OfferProvider></RequestProvider></InventoryProvider></SessionProvider>;
}
