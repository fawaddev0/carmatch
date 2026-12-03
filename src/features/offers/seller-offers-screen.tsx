import { useState } from 'react';
import { FlatList, Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconButton } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Card, Stack } from '@/components/ui/layout';
import { Heading, Text } from '@/components/ui/text';
import { colors, elevation, metrics, radii, spacing } from '@/constants/design-tokens';
import type { SellerOffer } from './mock-data';

type OfferFilter = 'all' | 'accepted' | 'rejected';
const filters: { label: string; value: OfferFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Accepted', value: 'accepted' },
  { label: 'Rejected', value: 'rejected' },
];

function OfferCard({ offer }: { offer: SellerOffer }) {
  const resolved = offer.status !== 'pending';
  const steps = [
    { label: 'Offer sent', detail: offer.sentDate, complete: true },
    { label: 'Awaiting response', detail: resolved ? 'Completed' : 'Current', complete: true },
    { label: resolved ? `Offer ${offer.status}` : 'Offer accepted / rejected', detail: resolved ? 'Current' : 'Pending', complete: resolved },
  ];

  return <Card variant="outlined" style={{ gap: spacing.base }}>
    <View style={{ gap: spacing.xs }}>
      <Text variant="displaySm" style={{ color: colors.ink }}>{offer.vehicle}</Text>
      <Text variant="bodySm" style={{ color: colors.muted }}>{offer.variant} · {offer.year} · {offer.transmission}</Text>
    </View>
    <View style={{ gap: spacing.sm }}>
      {steps.map((step, index) => <View key={step.label} style={{ flexDirection: 'row', gap: spacing.md }}>
        <View style={{ width: spacing.base, alignItems: 'center' }}>
          <View style={{ width: spacing.md, height: spacing.md, borderRadius: radii.full, borderWidth: 1, borderColor: step.complete ? colors.ink : colors.borderStrong, backgroundColor: step.complete ? colors.ink : colors.canvas }} />
          {index < steps.length - 1 ? <View style={{ width: 1, flex: 1, minHeight: spacing.lg, backgroundColor: colors.hairline }} /> : null}
        </View>
        <View style={{ flex: 1, paddingBottom: index < steps.length - 1 ? spacing.sm : 0 }}>
          <Text variant="caption" style={{ color: step.complete ? colors.ink : colors.muted }}>{step.label}</Text>
          <Text variant="captionSm" style={{ color: colors.muted }}>{step.detail}</Text>
        </View>
      </View>)}
    </View>
    <View style={{ gap: spacing.xxs, marginTop: spacing.sm, padding: spacing.base, borderRadius: radii.sm, backgroundColor: colors.surfaceSoft }}>
      <Text variant="caption" style={{ color: colors.muted }}>Offer price</Text>
      <Text variant="titleMd" style={{ color: colors.ink }}>PKR {offer.price.toLocaleString('en-PK')}</Text>
    </View>
  </Card>;
}

export function SellerOffersScreen({ offers }: { offers: SellerOffer[] }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<OfferFilter>('all');
  const term = query.trim().toLowerCase();
  const filteredOffers = offers.filter(offer =>
    (filter === 'all' || offer.status === filter) &&
    [offer.vehicle, offer.variant, String(offer.year), offer.transmission, offer.buyer].some(value => value.toLowerCase().includes(term))
  );

  return <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1, backgroundColor: colors.canvas }}>
    <FlatList
      data={filteredOffers}
      keyExtractor={offer => offer.id}
      contentContainerStyle={{ width: '100%', maxWidth: 488, alignSelf: 'center', padding: spacing.lg, gap: spacing.base }}
      ListHeaderComponent={<Stack space="lg">
        <Heading variant="displayXl">Sent Offers</Heading>
        <View style={{ ...elevation, borderRadius: radii.full }}>
          <Input containerStyle={{ minHeight: metrics.searchHeight, borderRadius: radii.full, paddingHorizontal: spacing.sm }} accessibilityLabel="Search offers" placeholder="Search offers" autoCapitalize="none" autoCorrect={false} returnKeyType="search" value={query} onChangeText={setQuery} leading={<Icon name="search" />} trailing={query.length ? <IconButton accessibilityLabel="Clear offer search" onPress={() => setQuery('')}><Icon name="close" /></IconButton> : null} />
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
          {filters.map(option => {
            const selected = filter === option.value;
            return <Pressable key={option.value} accessibilityRole="button" accessibilityState={{ selected }} onPress={() => setFilter(option.value)} style={{ minHeight: metrics.touchTarget, justifyContent: 'center' }}>
              <View style={{ paddingHorizontal: 20, paddingVertical: 10, borderRadius: radii.full, borderWidth: 1, borderColor: selected ? colors.primary : colors.hairline, backgroundColor: selected ? colors.primary : colors.canvas }}><Text variant="buttonSm" style={{ color: selected ? colors.onPrimary : colors.ink }}>{option.label}</Text></View>
            </Pressable>;
          })}
        </View>
        <Heading variant="displaySm">Your offers</Heading>
      </Stack>}
      ListEmptyComponent={<Text style={{ color: colors.muted }}>{offers.length ? 'No offers match your search or filter.' : 'You haven’t sent any offers yet.'}</Text>}
      renderItem={({ item }) => <OfferCard offer={item} />}
    />
  </SafeAreaView>;
}
