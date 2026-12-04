import { Image } from 'expo-image';
import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/button';
import { Card, Stack } from '@/components/ui/layout';
import { Heading, Text } from '@/components/ui/text';
import { colors, metrics, radii, spacing } from '@/constants/design-tokens';
import { useDemoSession } from '@/features/auth/session';
import { offersForBuyer } from '@/features/offers/mock-data';
import { requestsForBuyer } from '@/features/requests/mock-data';
import { buyerRequestKey, useRequests } from '@/features/requests/request-context';

export default function BuyerHomeScreen() {
  const { session } = useDemoSession();
  const { requests: allRequests } = useRequests();
  const buyerId = buyerRequestKey(session.identity);
  const requests = requestsForBuyer(buyerId, allRequests);
  const offers = offersForBuyer(buyerId, requests.map(request => request.id));
  const name = session.identity?.fullName?.trim() || 'buyer';
  return <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.canvas }}>
    <ScrollView contentContainerStyle={{ width: '100%', maxWidth: 488, alignSelf: 'center', paddingHorizontal: spacing.lg, paddingTop: spacing.xl, paddingBottom: spacing.xxl }}>
      <Stack space="xl">
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.base }}>
          <View style={{ flex: 1 }}><Text variant="bodySm">Welcome</Text><Heading variant="displayXl">{name}</Heading></View>
          <Image source={require('../../../assets/images/mock-avatar.webp')} accessible={false} contentFit="cover" style={{ width: metrics.iconLarge, height: metrics.iconLarge, borderRadius: radii.full, backgroundColor: colors.surfaceStrong }} />
        </View>
        <View style={{ backgroundColor: colors.surfaceSoft, borderRadius: radii.md, padding: spacing.lg, gap: spacing.base }}>
          <Heading variant="displayMd">Find your next car</Heading>
          <Text>Tell us what you’re looking for and connect with sellers.</Text>
          <Button onPress={() => router.navigate('/request-car')}>Find me a car</Button>
        </View>
        <Stack space="base">
          <Heading variant="displayMd">Active requests</Heading>
          {requests.length ? requests.map(request => <Card key={request.id} variant="outlined"><Stack space="md">
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.md }}><Heading variant="displaySm" style={{ flexShrink: 1 }}>{request.make} {request.model}</Heading><Text variant="badge" style={{ color: colors.ink, backgroundColor: colors.surfaceSoft, borderRadius: radii.full, paddingHorizontal: spacing.md, paddingVertical: spacing.xs }}>Active</Text></View>
            <Text variant="bodySm">{request.variant} · {request.year} · {request.transmission}</Text>
            <View style={{ backgroundColor: colors.surfaceSoft, borderRadius: radii.sm, padding: spacing.base, gap: spacing.xs }}><Text variant="bodySm" style={{ color: colors.muted }}>Maximum budget</Text><Text variant="titleMd" style={{ color: colors.ink }}>PKR {request.budget.toLocaleString('en-PK')}</Text></View>
          </Stack></Card>) : <Text style={{ color: colors.muted }}>You haven’t posted a car request yet.</Text>}
        </Stack>
        <Stack space="base">
          <Heading variant="displayMd">Your offers</Heading>
          {offers.length ? offers.map(offer => <Card key={offer.id} variant="outlined"><Stack space="sm"><Text variant="titleMd" style={{ color: colors.ink }}>{offer.vehicle}</Text><Text variant="bodySm">{offer.variant} · {offer.year} · {offer.transmission}</Text><Text variant="titleMd" style={{ color: colors.ink }}>PKR {offer.price.toLocaleString('en-PK')}</Text><Text variant="bodySm" style={{ color: colors.muted }}>Status: {offer.status}</Text></Stack></Card>) : <Text style={{ color: colors.muted }}>No offers yet. Offers from sellers will appear here.</Text>}
        </Stack>
      </Stack>
    </ScrollView>
  </SafeAreaView>;
}
