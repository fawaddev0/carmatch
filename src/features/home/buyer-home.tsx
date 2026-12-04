import { useState } from 'react';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Platform, ScrollView, useWindowDimensions, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@/components/ui/button';
import { Card, Stack } from '@/components/ui/layout';
import { Heading, Text } from '@/components/ui/text';
import { colors, metrics, radii, spacing } from '@/constants/design-tokens';
import { useDemoSession } from '@/features/auth/session';
import { offersForBuyer } from '@/features/offers/mock-data';
import { requestsForBuyer, viewersForRequest } from '@/features/requests/mock-data';
import { buyerRequestKey, useRequests } from '@/features/requests/request-context';

export default function BuyerHomeScreen() {
  const [expandedRequestId, setExpandedRequestId] = useState<string>();
  const [requestIndex, setRequestIndex] = useState(0);
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [gradientHeight, setGradientHeight] = useState(0);
  const requestCardWidth = Math.max(0, Math.min(width, 488) - 2 * spacing.lg);
  const { session } = useDemoSession();
  const { requests: allRequests } = useRequests();
  const buyerId = buyerRequestKey(session.identity);
  const requests = requestsForBuyer(buyerId, allRequests);
  const offers = offersForBuyer(buyerId, requests.map(request => request.id));
  const currentRequestIndex = Math.min(requestIndex, Math.max(0, requests.length - 1));
  const activeDot = requests.length > 1 ? Math.round(currentRequestIndex * 2 / (requests.length - 1)) : 0;
  const name = session.identity?.fullName?.trim() || 'buyer';
  return <SafeAreaView edges={['left', 'right']} style={{ flex: 1, backgroundColor: colors.canvas }}>
    <ScrollView contentContainerStyle={{ paddingBottom: spacing.xxl }}>
      {gradientHeight > 0 ? <Svg pointerEvents="none" accessible={false} width="100%" height={gradientHeight} style={{ position: 'absolute', top: 0, left: 0 }}><Defs><LinearGradient id="buyer-home-fade" x1="0" y1="0" x2="0" y2="1"><Stop offset="0" stopColor={colors.primary} stopOpacity={0.45} /><Stop offset="1" stopColor={colors.canvas} /></LinearGradient></Defs><Rect width="100%" height="100%" fill="url(#buyer-home-fade)" /></Svg> : null}
      <Stack space="xl" style={{ width: '100%', maxWidth: 488, alignSelf: 'center', paddingHorizontal: spacing.lg, paddingTop: insets.top + spacing.xl }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.base }}>
          <View style={{ flex: 1 }}><Text variant="bodySm">Welcome</Text><Heading variant="displayXl">{name}</Heading></View>
          <Image source={require('../../../assets/images/mock-avatar.webp')} accessible={false} contentFit="cover" style={{ width: metrics.iconLarge, height: metrics.iconLarge, borderRadius: radii.full, borderWidth: 2, borderColor: colors.ink, backgroundColor: colors.surfaceStrong }} />
        </View>
        <View onLayout={event => { const { y, height } = event.nativeEvent.layout; setGradientHeight(y + height / 2); }} style={{ boxShadow: '0 8px 12px rgba(0, 0, 0, 0.1)', backgroundColor: colors.canvas, borderWidth: 1, borderColor: colors.hairline, borderRadius: radii.md, padding: spacing.lg, gap: spacing.base }}>
          <Heading variant="displayMd">Find your next car</Heading>
          <Text>Tell us what you’re looking for and connect with sellers.</Text>
          <Button onPress={() => router.navigate('/request-car')}>Make request</Button>
        </View>
        <Stack space="base">
          <Heading variant="displayMd">Active requests</Heading>
          {requests.length ? <><ScrollView horizontal showsHorizontalScrollIndicator={false} snapToInterval={requestCardWidth + spacing.base} snapToAlignment="start" decelerationRate="fast" pagingEnabled={Platform.OS === 'web'} onScroll={event => setRequestIndex(Math.max(0, Math.min(requests.length - 1, Math.round(event.nativeEvent.contentOffset.x / (requestCardWidth + spacing.base)))))} scrollEventThrottle={16} contentContainerStyle={{ gap: spacing.base }} accessibilityLabel="Active requests">{requests.map(request => <Card key={request.id} variant="outlined" style={{ width: requestCardWidth }}><Stack space="md">
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.md }}><Heading variant="displaySm" style={{ flexShrink: 1 }}>{request.make} {request.model}</Heading><Text variant="badge" style={{ color: colors.ink, backgroundColor: colors.surfaceSoft, borderRadius: radii.full, paddingHorizontal: spacing.md, paddingVertical: spacing.xs }}>Active</Text></View>
            <Text variant="bodySm">{request.variant} · {request.year} · {request.transmission}</Text>
            <View style={{ backgroundColor: colors.surfaceSoft, borderRadius: radii.sm, padding: spacing.base, gap: spacing.xs }}><Text variant="bodySm" style={{ color: colors.muted }}>Maximum budget</Text><Text variant="titleMd" style={{ color: colors.ink }}>PKR {request.budget.toLocaleString('en-PK')}</Text></View>
            <View style={{ flexDirection: 'row', marginTop: spacing.md }}>
              <View style={{ flex: 1, paddingRight: spacing.md, gap: spacing.sm }}><Text variant="bodySm" style={{ color: colors.muted }}>Viewed by</Text>{viewersForRequest(request.id).length ? <View accessibilityLabel={`${viewersForRequest(request.id).length} dealers viewed this request`} style={{ flexDirection: 'row', alignItems: 'center' }}>
                {viewersForRequest(request.id).slice(0, 3).map((name, index) => <View key={name} accessible={false} style={{ width: 32, height: 32, marginLeft: index ? -spacing.sm : 0, borderRadius: radii.full, borderWidth: 2, borderColor: colors.canvas, backgroundColor: colors.surfaceStrong, alignItems: 'center', justifyContent: 'center' }}><Text variant="badge" style={{ color: colors.ink }}>{name.split(' ').map(part => part[0]).join('')}</Text></View>)}
                <Text variant="caption" style={{ color: colors.ink, marginLeft: spacing.xs }}>+{viewersForRequest(request.id).length}</Text>
              </View> : <Text variant="caption" style={{ color: colors.muted }}>No views yet</Text>}</View>
              <View style={{ width: 1, backgroundColor: colors.hairline }} />
              <View style={{ flex: 1, paddingLeft: spacing.md, gap: spacing.sm }}><Text variant="bodySm" style={{ color: colors.muted }}>Offers</Text><Text variant="titleMd" style={{ color: colors.ink }}>{offers.filter(offer => offer.requestId === request.id).length}</Text></View>
            </View>
            {expandedRequestId === request.id ? <Stack space="xs">
              <Text variant="bodySm">Fuel type: {request.fuel_type}</Text>
              <Text variant="bodySm">Color: {request.color}</Text>
            </Stack> : null}
            <Button variant="secondary" style={{ marginTop: spacing.md }} accessibilityLabel={`View request for ${request.make} ${request.model}`} accessibilityState={{ expanded: expandedRequestId === request.id }} onPress={() => setExpandedRequestId(current => current === request.id ? undefined : request.id)}>{expandedRequestId === request.id ? 'Hide details' : 'View request'}</Button>
          </Stack></Card>)}</ScrollView>
          {requests.length > 1 ? <View accessible accessibilityLabel={`Request ${currentRequestIndex + 1} of ${requests.length}`} style={{ flexDirection: 'row', justifyContent: 'center', gap: spacing.sm }}>{[0, 1, 2].map(index => <View key={index} style={{ width: spacing.sm, height: spacing.sm, borderRadius: radii.full, backgroundColor: index === activeDot ? colors.ink : colors.hairline }} />)}</View> : null}</> : <Text style={{ color: colors.muted }}>You haven’t posted a car request yet.</Text>}
        </Stack>
        <Stack space="base">
          <Heading variant="displayMd">Your offers</Heading>
          {offers.length ? offers.map(offer => <Card key={offer.id} variant="outlined"><Stack space="sm"><Text variant="titleMd" style={{ color: colors.ink }}>{offer.vehicle}</Text><Text variant="bodySm">{offer.variant} · {offer.year} · {offer.transmission}</Text><Text variant="titleMd" style={{ color: colors.ink }}>PKR {offer.price.toLocaleString('en-PK')}</Text><Text variant="bodySm" style={{ color: colors.muted }}>Status: {offer.status}</Text></Stack></Card>) : <Text style={{ color: colors.muted }}>No offers yet. Offers from sellers will appear here.</Text>}
        </Stack>
      </Stack>
    </ScrollView>
  </SafeAreaView>;
}
