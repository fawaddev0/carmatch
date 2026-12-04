import { Tabs } from 'expo-router';
import { Platform, View } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDemoSession } from '@/features/auth/session';
import { theme } from '@/constants/theme';
const { colors, elevation, radii, spacing, typography } = theme;

type TabIconName = 'home' | 'offers' | 'inventory' | 'account';

function TabIcon({ name, color }: { name: TabIconName; color: string }) {
  return <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={color === colors.primary ? 2.8 : 1.8} strokeLinecap="round" strokeLinejoin="round" accessible={false}>
    {name === 'home' ? <Path d="M3 10.5 12 3l9 7.5M5.5 9.5V21h13V9.5M9.5 21v-7h5v7" /> : null}
    {name === 'offers' ? <><Path d="M3 12V5h7l10 10-7 7L3 12Z" /><Circle cx={7.5} cy={8.5} r={1} /></> : null}
    {name === 'inventory' ? <><Path d="m4 15 1.5-5h13L20 15v4H4v-4ZM7 10l1-3h8l1 3M4 16h16M7 19v2m10-2v2" /><Circle cx={7.5} cy={13} r={0.7} /><Circle cx={16.5} cy={13} r={0.7} /></> : null}
    {name === 'account' ? <><Circle cx={12} cy={7.5} r={4} /><Path d="M4.5 21v-2a7.5 7.5 0 0 1 15 0v2h-15Z" /></> : null}
  </Svg>;
}

export default function HomeLayout() {
  const insets = useSafeAreaInsets();
  const { session } = useDemoSession();
  const isBuyer = session.role === 'buyer';
  return <Tabs screenOptions={{
    headerShown: false,
    tabBarActiveTintColor: colors.primary,
    tabBarInactiveTintColor: colors.muted,
    tabBarLabelStyle: { ...typography.captionSm, fontFamily: 'Figtree' },
    tabBarStyle: { ...elevation, ...Platform.select({ web: { boxShadow: '0 -4px 12px rgba(0,0,0,0.24)' }, default: { shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.24, shadowRadius: 12, elevation: 12 } }), backgroundColor: colors.canvas, borderTopWidth: 0, borderTopLeftRadius: radii.lg, borderTopRightRadius: radii.lg, paddingTop: spacing.sm, paddingBottom: insets.bottom + spacing.base, height: 48 + spacing.sm + spacing.base + insets.bottom },
    tabBarItemStyle: { minHeight: 48 },
  }}>
    <Tabs.Screen name="home" options={{ title: 'Home', tabBarIcon: ({ focused }) => <TabIcon name="home" color={focused ? colors.primary : colors.muted} /> }} />
    <Tabs.Screen name="offers" options={{ href: isBuyer ? null : undefined, title: 'Offers', tabBarIcon: ({ focused }) => <TabIcon name="offers" color={focused ? colors.primary : colors.muted} /> }} />
    <Tabs.Screen name="inventory" options={{ href: isBuyer ? null : undefined, title: 'Inventory', tabBarIcon: ({ focused }) => <TabIcon name="inventory" color={focused ? colors.primary : colors.muted} /> }} />
    <Tabs.Screen name="request-car" options={{ href: isBuyer ? undefined : null, title: 'Request car', tabBarIcon: () => <View pointerEvents="none" style={{ width: 56, height: 56, borderRadius: radii.full, backgroundColor: colors.primary, borderWidth: 2, borderColor: colors.canvas, alignItems: 'center', justifyContent: 'center', transform: [{ translateY: -16 }] }}><Svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke={colors.onPrimary} strokeWidth={2} strokeLinecap="round" accessible={false}><Path d="M12 5v14M5 12h14" /></Svg></View> }} />
    <Tabs.Screen name="account" options={{ title: 'Account', tabBarIcon: ({ focused }) => <TabIcon name="account" color={focused ? colors.primary : colors.muted} /> }} />
    <Tabs.Screen name="buyer" options={{ href: null }} />
    <Tabs.Screen name="seller" options={{ href: null }} />
  </Tabs>;
}
