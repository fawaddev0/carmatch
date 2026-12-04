import { useState } from 'react';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconButton } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Stack } from '@/components/ui/layout';
import { Heading, Text } from '@/components/ui/text';
import { colors, elevation, metrics, radii, spacing } from '@/constants/design-tokens';
import { useDemoSession } from '@/features/auth/session';
import { filterBuyerRequests } from '@/features/requests/mock-data';
import { useRequests } from '@/features/requests/request-context';
import { RequestList } from '@/features/requests/request-list';

const brandIcons: Record<string, number> = {
  Suzuki: require('../../../assets/car-icons/suzuki.webp'),
  Nissan: require('../../../assets/car-icons/nissan.png'),
  Toyota: require('../../../assets/car-icons/toyota.png'),
  Mitsubishi: require('../../../assets/car-icons/mitsubishi.png'),
  Honda: require('../../../assets/car-icons/honda.png'),
  Hyundai: require('../../../assets/car-icons/hyundai.png'),
  Daihatsu: require('../../../assets/car-icons/daihatsu.png'),
};

const brandColumns = [
  ['Suzuki', 'Nissan'],
  ['Toyota', 'Mitsubishi'],
  ['Honda', 'Hyundai'],
  ['Daihatsu', 'Kia'],
  ['Changan', 'MG'],
  ['BMW', 'Mercedes'],
];

function BrandGrid() {
  return <ScrollView horizontal showsHorizontalScrollIndicator={false} accessibilityLabel="Car brands">
    <View style={{ flexDirection: 'row', gap: spacing.base }}>
      {brandColumns.map(column => <Stack key={column[0]} space="md">
        {column.map(brand => <Stack key={brand} space="xs" style={{ width: 64, alignItems: 'center' }}>
          <View accessible={false} style={{ width: 48, height: 48, backgroundColor: colors.surfaceSoft, borderRadius: radii.md, alignItems: 'center', justifyContent: 'center' }}>
            {brandIcons[brand] ? <Image source={brandIcons[brand]} style={{ width: 32, height: 32 }} contentFit="contain" accessible={false} /> : <Svg width={32} height={32} viewBox="0 0 32 32" fill="none" stroke={colors.ink} strokeWidth={1.5} aria-hidden>
              <Path d="M5 20h22l-2-7-3-4H10l-3 4-2 7Zm2 0v3m18-3v3M8 15h16" strokeLinecap="round" strokeLinejoin="round" />
              <Circle cx={10} cy={20} r={2} fill={colors.surfaceCard} /><Circle cx={22} cy={20} r={2} fill={colors.surfaceCard} />
            </Svg>}
          </View>
          <Text variant="captionSm" numberOfLines={1} style={{ color: colors.ink, textAlign: 'center' }}>{brand}</Text>
        </Stack>)}
      </Stack>)}
    </View>
  </ScrollView>;
}

export default function SellerHomeScreen() {
  const [query, setQuery] = useState('');
  const { session } = useDemoSession();
  const { requests } = useRequests();
  const name = session.identity?.fullName?.trim() || 'seller';
  return <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.canvas }}>
    <ScrollView keyboardShouldPersistTaps="handled">
      <View style={{ width: '100%', paddingHorizontal: spacing.lg, paddingTop: spacing.xl, paddingBottom: spacing.xxl }}>
        <Stack space="lg" style={{ width: '100%', maxWidth: 440, alignSelf: 'center' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.base }}>
            <View style={{ flex: 1 }}><Text variant="bodySm">Welcome</Text><Heading variant="displayXl">{name}</Heading></View>
            <Image source={require('../../../assets/images/mock-avatar.webp')} accessible={false} contentFit="cover" style={{ width: metrics.iconLarge, height: metrics.iconLarge, borderRadius: radii.full, backgroundColor: colors.surfaceStrong }} />
          </View>
          <View style={{ ...elevation, borderRadius: radii.full }}><Input containerStyle={{ minHeight: metrics.searchHeight, borderRadius: radii.full, paddingHorizontal: spacing.sm }} accessibilityLabel="Search buyer requests" placeholder="Search buyer requests" autoCapitalize="none" autoCorrect={false} onChangeText={setQuery} returnKeyType="search" value={query} leading={<Icon name="search" />} trailing={query.length ? <IconButton accessibilityLabel="Clear search" onPress={() => setQuery('')}><Icon name="close" /></IconButton> : null} /></View>
        </Stack>
      </View>
      <Stack space="lg" style={{ width: '100%', maxWidth: 488, alignSelf: 'center', paddingHorizontal: spacing.lg }}>
        <BrandGrid />
        <Heading variant="displayMd" style={{ marginTop: spacing.lg }}>Buyer requests</Heading>
        <RequestList seller requests={filterBuyerRequests(query, requests)} emptyMessage="No buyer requests match your search." onViewOffer={request => router.push({ pathname: '/request-details/[id]', params: { id: request.id } })} />
      </Stack>
    </ScrollView>
  </SafeAreaView>;
}
