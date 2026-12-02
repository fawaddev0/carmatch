import { useState } from 'react';
import { Image } from 'expo-image';
import { ScrollView, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconButton } from '@/components/ui/bmw/button';
import { Icon } from '@/components/ui/bmw/icon';
import { Input } from '@/components/ui/bmw/input';
import { Stack } from '@/components/ui/bmw/layout';
import { Heading, Text } from '@/components/ui/bmw/text';
import { colors, spacing } from '@/constants/design-tokens';
import { filterBuyerRequests } from '@/features/requests/mock-data';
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
    <View style={{ flexDirection: 'row', gap: spacing.md }}>
      {brandColumns.map(column => <Stack key={column[0]} space="md">
        {column.map(brand => <Stack key={brand} space="xs" style={{ width: 80, alignItems: 'center' }}>
          <View accessible={false} style={{ width: 72, height: 72, backgroundColor: colors.surfaceCard, alignItems: 'center', justifyContent: 'center' }}>
            {brandIcons[brand] ? <Image source={brandIcons[brand]} style={{ width: 48, height: 48 }} contentFit="contain" accessible={false} /> : <Svg width={32} height={32} viewBox="0 0 32 32" fill="none" stroke={colors.onDark} strokeWidth={1.5} aria-hidden>
              <Path d="M5 20h22l-2-7-3-4H10l-3 4-2 7Zm2 0v3m18-3v3M8 15h16" strokeLinecap="round" strokeLinejoin="round" />
              <Circle cx={10} cy={20} r={2} fill={colors.surfaceCard} /><Circle cx={22} cy={20} r={2} fill={colors.surfaceCard} />
            </Svg>}
          </View>
          <Text numberOfLines={1} style={{ color: colors.onDark, textAlign: 'center' }}>{brand}</Text>
        </Stack>)}
      </Stack>)}
    </View>
  </ScrollView>;
}

export default function SellerHomeScreen() {
  const [query, setQuery] = useState('');
  return <SafeAreaView style={{ flex: 1, backgroundColor: colors.canvas }}>
    <ScrollView keyboardShouldPersistTaps="handled">
      <View style={{ width: '100%', paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: spacing.xl }}>
        <View pointerEvents="none" style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 }}>
        <Svg width="100%" height="100%" aria-hidden>
          <Defs><LinearGradient id="seller-header-gradient" x1="0" y1="0" x2="0" y2="1"><Stop offset="0" stopColor={colors.headerOrange} stopOpacity={0.4} /><Stop offset="1" stopColor={colors.canvas} /></LinearGradient></Defs>
          <Rect width="100%" height="100%" fill="url(#seller-header-gradient)" />
        </Svg>
        </View>
        <Stack space="lg" style={{ width: '100%', maxWidth: 440, alignSelf: 'center' }}>
          <Heading variant="titleLg">CARMATCH</Heading>
          <Input accessibilityLabel="Search buyer requests" autoCapitalize="none" autoCorrect={false} onChangeText={setQuery} returnKeyType="search" value={query} leading={<Icon name="search" />} trailing={query.length ? <IconButton accessibilityLabel="Clear search" onPress={() => setQuery('')}><Icon name="close" /></IconButton> : null} />
        </Stack>
      </View>
      <Stack space="lg" style={{ width: '100%', maxWidth: 488, alignSelf: 'center', paddingHorizontal: spacing.lg }}>
        <BrandGrid />
        <Heading variant="titleLg" style={{ fontSize: 20, marginTop: spacing.lg }}>Buyer requests</Heading>
        <RequestList requests={filterBuyerRequests(query)} emptyMessage="No buyer requests match your search." />
      </Stack>
    </ScrollView>
  </SafeAreaView>;
}
