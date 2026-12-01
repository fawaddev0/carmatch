import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import { SessionProvider, useDemoSession } from '@/features/auth/session';
import '../../global.css';

function Routes() {
  const { session } = useDemoSession();
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#FAF8F6' } }}>
    <Stack.Screen name="index" />
    <Stack.Protected guard={!session.identity}><Stack.Screen name="(auth)/login" /><Stack.Screen name="(auth)/signup" /></Stack.Protected>
    <Stack.Protected guard={!!session.identity && !session.onboardingComplete}><Stack.Screen name="(onboarding)/onboarding/role" /><Stack.Protected guard={!!session.role}><Stack.Screen name="(onboarding)/onboarding/details" /></Stack.Protected></Stack.Protected>
    <Stack.Protected guard={!!session.identity && session.onboardingComplete && session.role === 'buyer'}><Stack.Screen name="(home)/buyer" /></Stack.Protected>
    <Stack.Protected guard={!!session.identity && session.onboardingComplete && session.role === 'seller'}><Stack.Screen name="(home)/seller" /></Stack.Protected>
  </Stack>;
}
export default function RootLayout() {
  const [loaded, error] = useFonts({ ManropeRegular: require('../../assets/fonts/Manrope-regular.ttf'), ManropeMedium: require('../../assets/fonts/Manrope-medium.ttf'), ManropeSemibold: require('../../assets/fonts/Manrope-semibold.ttf') });
  if (!loaded && !error) return null;
  return <GluestackUIProvider mode="light"><SessionProvider><StatusBar style="dark" /><Routes /></SessionProvider></GluestackUIProvider>;
}
