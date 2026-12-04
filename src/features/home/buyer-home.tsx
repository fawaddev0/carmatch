import { useState } from 'react';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { PixelRatio, Platform, Pressable, ScrollView, View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, IconButton } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Card, Stack } from '@/components/ui/layout';
import { Heading, Text } from '@/components/ui/text';
import { colors, metrics, radii, spacing } from '@/constants/design-tokens';
import { useDemoSession } from '@/features/auth/session';
import { BuyerOfferCard } from '@/features/offers/buyer-offer-card';
import { photosForBuyerOffer } from '@/features/offers/buyer-offer-photos';
import { useOffers } from '@/features/offers/offer-context';
import { offersForBuyer } from '@/features/offers/mock-data';
import { requestsForBuyer, viewersForRequest } from '@/features/requests/mock-data';
import { buyerRequestKey, useRequests } from '@/features/requests/request-context';

export default function BuyerHomeScreen() {
  const [requestIndex, setRequestIndex] = useState(0);
  const [offerQuery, setOfferQuery] = useState('');
  const [offerFilter, setOfferFilter] = useState<'all' | 'pending' | 'accepted'>('all');
  const [requestCardWidth, setRequestCardWidth] = useState(0);
  const insets = useSafeAreaInsets();
  const [gradientHeight, setGradientHeight] = useState(0);
  const { session } = useDemoSession();
  const { requests: allRequests } = useRequests();
  const { offers: allOffers } = useOffers();
  const buyerId = buyerRequestKey(session.identity);
  const requests = requestsForBuyer(buyerId, allRequests);
  const offers = offersForBuyer(buyerId, requests.map(request => request.id), allOffers);
  const offerTerm = offerQuery.trim().toLowerCase();
  const filteredOffers = offers.filter(offer => (offerFilter === 'all' || offer.status === offerFilter) && [offer.vehicle, offer.variant, String(offer.year), offer.transmission].some(value => value.toLowerCase().includes(offerTerm)));
  const currentRequestIndex = Math.min(requestIndex, Math.max(0, requests.length - 1));
  const activeDot = requests.length > 1 ? Math.round(currentRequestIndex * 2 / (requests.length - 1)) : 0;
  const name = session.identity?.fullName?.trim() || 'buyer';
  return <SafeAreaView edges={['left', 'right']} style={{ flex: 1, backgroundColor: colors.canvas }}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: spacing.xxl }}>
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
        <Stack space="base" onLayout={event => setRequestCardWidth(PixelRatio.roundToNearestPixel(event.nativeEvent.layout.width))}>
          <Heading variant="displayMd">Active requests</Heading>
          {requests.length && requestCardWidth > 0 ? <><ScrollView horizontal showsHorizontalScrollIndicator={false} snapToOffsets={requests.map((_, index) => PixelRatio.roundToNearestPixel(index * (requestCardWidth + spacing.base)))} snapToAlignment="start" decelerationRate="fast" pagingEnabled={Platform.OS === 'web'} onScroll={event => setRequestIndex(Math.max(0, Math.min(requests.length - 1, Math.round(event.nativeEvent.contentOffset.x / (requestCardWidth + spacing.base)))))} scrollEventThrottle={16} contentContainerStyle={{ gap: spacing.base }} accessibilityLabel="Active requests">{requests.map(request => <Card key={request.id} variant="outlined" style={{ width: requestCardWidth }}><Stack space="md">
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.md }}><Heading variant="displaySm" style={{ flexShrink: 1 }}>{request.make} {request.model}</Heading><Text variant="badge" style={{ color: colors.statusSuccess, backgroundColor: colors.statusSuccessSurface, borderRadius: radii.full, paddingHorizontal: spacing.md, paddingVertical: spacing.xs }}>Active</Text></View>
            <Text variant="bodySm">{request.variant} · {request.year} · {request.transmission}</Text>
            <View style={{ flexDirection: 'row', marginTop: spacing.md + spacing.sm, marginBottom: spacing.sm }}>
              <View style={{ flex: 1, paddingRight: spacing.md, gap: spacing.sm }}><Text variant="bodySm" style={{ color: colors.muted }}>Viewed by</Text>{viewersForRequest(request.id).length ? <View accessibilityLabel={`${viewersForRequest(request.id).length} dealers viewed this request`} style={{ flexDirection: 'row', alignItems: 'center' }}>
                {viewersForRequest(request.id).slice(0, 3).map((name, index) => <View key={name} accessible={false} style={{ width: 32, height: 32, marginLeft: index ? -spacing.sm : 0, borderRadius: radii.full, borderWidth: 2, borderColor: colors.canvas, backgroundColor: colors.surfaceStrong, alignItems: 'center', justifyContent: 'center' }}><Text variant="badge" style={{ color: colors.ink }}>{name.split(' ').map(part => part[0]).join('')}</Text></View>)}
                <Text variant="caption" style={{ color: colors.ink, marginLeft: spacing.xs }}>+{viewersForRequest(request.id).length}</Text>
              </View> : <Text variant="caption" style={{ color: colors.muted }}>No views yet</Text>}</View>
              <View style={{ width: 1, backgroundColor: colors.hairline }} />
              <View style={{ flex: 1, paddingLeft: spacing.md, gap: spacing.sm }}><Text variant="bodySm" style={{ color: colors.muted }}>Offers</Text><Text variant="titleMd" style={{ color: colors.ink }}>{offers.filter(offer => offer.requestId === request.id).length}</Text></View>
            </View>
            <View><Button variant="secondary" style={{ paddingHorizontal: spacing.section }} accessibilityLabel={`View request for ${request.make} ${request.model}`} onPress={() => router.push({ pathname: '/request-details/[id]', params: { id: request.id } })}>View request</Button><View pointerEvents="none" style={{ position: 'absolute', right: spacing.lg, top: 0, bottom: 0, justifyContent: 'center' }}><Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={colors.ink} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" accessible={false}><Path d="M5 12h14m-7-7 7 7-7 7" /></Svg></View></View>
          </Stack></Card>)}</ScrollView>
          {requests.length > 1 ? <View accessible accessibilityLabel={`Request ${currentRequestIndex + 1} of ${requests.length}`} style={{ flexDirection: 'row', justifyContent: 'center', gap: spacing.sm }}>{[0, 1, 2].map(index => <View key={index} style={{ width: spacing.sm, height: spacing.sm, borderRadius: radii.full, backgroundColor: index === activeDot ? colors.ink : colors.hairline }} />)}</View> : null}</> : !requests.length ? <Text style={{ color: colors.muted }}>You haven’t posted a car request yet.</Text> : null}
        </Stack>
        <Stack space="base">
          <Heading variant="displayMd">Your offers</Heading>
          <View style={{ borderRadius: radii.full, boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)' }}><Input containerStyle={{ minHeight: metrics.searchHeight, borderRadius: radii.full, paddingHorizontal: spacing.sm }} accessibilityLabel="Search offers" placeholder="Search offers" autoCapitalize="none" autoCorrect={false} returnKeyType="search" value={offerQuery} onChangeText={setOfferQuery} leading={<Icon name="search" />} trailing={offerQuery.length ? <IconButton accessibilityLabel="Clear offer search" onPress={() => setOfferQuery('')}><Icon name="close" /></IconButton> : null} /></View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
            {(['all', 'pending', 'accepted'] as const).map(filter => <Pressable key={filter} accessibilityRole="button" accessibilityState={{ selected: offerFilter === filter }} onPress={() => setOfferFilter(filter)} style={{ minHeight: metrics.touchTarget, justifyContent: 'center' }}><View style={{ paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radii.full, borderWidth: 1, borderColor: offerFilter === filter ? colors.ink : colors.surfaceSoft, backgroundColor: offerFilter === filter ? colors.ink : colors.surfaceSoft }}><Text variant="buttonSm" style={{ color: offerFilter === filter ? colors.onDark : colors.muted }}>{filter === 'all' ? 'All' : filter === 'pending' ? 'Pending' : 'Accepted'}</Text></View></Pressable>)}
          </View>
          {filteredOffers.length ? <Stack space="lg">{filteredOffers.map(offer => <BuyerOfferCard key={offer.id} offer={offer} buyerBudget={requests.find(request => request.id === offer.requestId)?.budget} photos={photosForBuyerOffer(offer.id)} />)}</Stack> : <Text style={{ color: colors.muted }}>{offers.length ? 'No offers match your search or filter.' : 'No offers yet. Offers from sellers will appear here.'}</Text>}
        </Stack>
      </Stack>
    </ScrollView>
  </SafeAreaView>;
}
