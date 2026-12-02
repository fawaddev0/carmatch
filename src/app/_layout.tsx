import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SessionProvider, useDemoSession } from '@/features/auth/session';
import { colors } from '@/constants/design-tokens';

function Routes() {
  const { session } = useDemoSession();
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.canvas } }}>
    <Stack.Screen name="index" />
    <Stack.Protected guard={__DEV__}><Stack.Screen name="(dev)/design-system" /></Stack.Protected>
    <Stack.Protected guard={!session.identity}><Stack.Screen name="(auth)/login" /><Stack.Screen name="(auth)/signup" /></Stack.Protected>
    <Stack.Protected guard={!!session.identity && !session.onboardingComplete}><Stack.Screen name="(onboarding)/onboarding/role" /><Stack.Protected guard={!!session.role}><Stack.Screen name="(onboarding)/onboarding/details" /></Stack.Protected></Stack.Protected>
    <Stack.Protected guard={!!session.identity && session.onboardingComplete && session.role === 'buyer'}><Stack.Screen name="(home)/buyer" /></Stack.Protected>
    <Stack.Protected guard={!!session.identity && session.onboardingComplete && session.role === 'seller'}><Stack.Screen name="(home)/seller" /></Stack.Protected>
  </Stack>;
}
export default function RootLayout() {
  return <SessionProvider><StatusBar style="light" /><Routes /></SessionProvider>;
}
