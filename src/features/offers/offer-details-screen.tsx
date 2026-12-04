import { useState } from 'react';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, IconButton } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Heading, Text } from '@/components/ui/text';
import { colors, radii, spacing } from '@/constants/design-tokens';
import { useDemoSession } from '@/features/auth/session';
import { buyerRequestKey, useRequests } from '@/features/requests/request-context';
import { photosForBuyerOffer } from './buyer-offer-photos';
import { compareOffer } from './offer-details-logic';
import { useOffers } from './offer-context';

export default function OfferDetailsScreen() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const { session } = useDemoSession();
  const buyerId = buyerRequestKey(session.identity);
  const { requests } = useRequests();
  const { offers, decide } = useOffers();
  const [selectedPhoto, setSelectedPhoto] = useState(0);
  const insets = useSafeAreaInsets();
  const offer = session.role === 'buyer' && typeof id === 'string' && buyerId ? offers.find(item => item.id === id && item.buyerId === buyerId) : undefined;
  const request = offer ? requests.find(item => item.id === offer.requestId && item.buyer_id === buyerId) : undefined;
  const photos = offer && request ? photosForBuyerOffer(offer.id).slice(0, 5) : [];
  const back = () => router.canGoBack() ? router.back() : router.replace('/home');
  return <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1, backgroundColor: colors.canvas }}>
    <View style={{ borderBottomWidth: 1, borderBottomColor: colors.hairlineSoft }}><View style={{ width: '100%', maxWidth: 488, alignSelf: 'center', paddingHorizontal: spacing.lg, paddingTop: spacing.base, paddingBottom: spacing.sm, flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}><IconButton accessibilityLabel="Back" onPress={back}><Icon name="arrowLeft" /></IconButton><Heading variant="displaySm">Offer details</Heading></View></View>
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ width: '100%', maxWidth: 488, alignSelf: 'center', padding: spacing.lg, gap: spacing.lg }}>
      {offer && request ? <>
        <Heading variant="displayXl">{offer.vehicle} {offer.variant}</Heading>
        {photos.length ? <View style={{ gap: spacing.sm }}>
          <Image source={photos[Math.min(selectedPhoto, photos.length - 1)]} contentFit="cover" accessibilityLabel={`${offer.vehicle}, photo ${selectedPhoto + 1} of ${photos.length}`} style={{ width: '100%', aspectRatio: 1.5, borderRadius: radii.md, backgroundColor: colors.surfaceSoft }} />
          {photos.length > 1 ? <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>{photos.map((photo, index) => <Pressable key={index} accessibilityRole="button" accessibilityLabel={`Show photo ${index + 1} of ${photos.length}`} accessibilityState={{ selected: selectedPhoto === index }} onPress={() => setSelectedPhoto(index)} style={{ width: '20%' }}><Image source={photo} contentFit="cover" accessible={false} style={{ width: '100%', aspectRatio: 1, borderRadius: radii.sm, borderWidth: selectedPhoto === index ? 2 : 0, borderColor: colors.ink, backgroundColor: colors.surfaceSoft }} /></Pressable>)}</View> : null}
        </View> : <View style={{ minHeight: 200, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.surfaceSoft, borderRadius: radii.md }}><Text style={{ color: colors.muted }}>No photos available</Text></View>}
        <View style={{ gap: spacing.sm }}><Heading variant="displaySm">How this car matches</Heading><Text variant="bodySm" style={{ color: colors.muted }}>Compared with your request</Text>
          {compareOffer(offer, request).map(row => <View key={row.label} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.hairlineSoft }}><View style={{ width: 24, alignItems: 'center' }}>{row.result === 'match' ? <Icon name="check" color={colors.ink} /> : <Text style={{ color: colors.muted }}>{row.result === 'different' ? '−' : '?'}</Text>}</View><View style={{ flex: 1, gap: spacing.xxs }}><Text variant="titleSm">{row.label}</Text>{row.result === 'match' ? <Text variant="bodySm" style={{ color: colors.muted }}>{row.offered}</Text> : <><Text variant="bodySm" style={{ color: colors.muted }}>Offered: {row.offered || 'Unavailable'}</Text><Text variant="bodySm" style={{ color: colors.muted }}>Requested: {row.requested}</Text></>}</View></View>)}
        </View>
        <View style={{ backgroundColor: colors.surfaceSoft, padding: spacing.base, borderRadius: radii.sm, gap: spacing.xs }}><Text style={{ color: colors.muted }}>Seller offered price</Text><Text variant="displayMd">PKR {offer.price.toLocaleString('en-PK')}</Text></View>
        {offer.status !== 'pending' ? <Text variant="titleMd">Offer {offer.status}</Text> : null}
      </> : <Heading variant="displayMd">Offer not found</Heading>}
    </ScrollView>
    {offer && request && buyerId && offer.status === 'pending' ? <View style={{ width: '100%', maxWidth: 488, alignSelf: 'center', flexDirection: 'row', gap: spacing.md, paddingHorizontal: spacing.lg, paddingTop: spacing.base, paddingBottom: Math.max(insets.bottom, spacing.base) }}><Button style={{ flex: 1 }} onPress={() => decide(offer.id, buyerId, 'accepted')}>Accept</Button><Button variant="secondary" style={{ flex: 1 }} onPress={() => decide(offer.id, buyerId, 'rejected')}>Reject</Button></View> : null}
  </SafeAreaView>;
}
