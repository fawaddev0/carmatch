import { useRef, useState, type ComponentRef } from 'react';
import { Image, type ImageSource } from 'expo-image';
import { router } from 'expo-router';
import { Platform, ScrollView, View, type NativeScrollEvent, type NativeSyntheticEvent, type ViewStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Button } from '@/components/ui/button';
import { Card, Stack } from '@/components/ui/layout';
import { Text } from '@/components/ui/text';
import { colors, metrics, radii, spacing } from '@/constants/design-tokens';
import { mockAccounts } from '@/features/auth/mock-accounts';
import type { SellerOffer } from './mock-data';

const statusColors = {
  pending: { text: colors.statusWarning, background: colors.statusWarningSurface },
  accepted: { text: colors.statusSuccess, background: colors.statusSuccessSurface },
  rejected: { text: colors.statusError, background: colors.statusErrorSurface },
} as const;

export function BuyerOfferCard({ offer, buyerBudget, photos }: { offer: SellerOffer; buyerBudget?: number; photos: ImageSource[] }) {
  const [width, setWidth] = useState(0);
  const [activePhoto, setActivePhoto] = useState(0);
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (width) setActivePhoto(Math.min(photos.length - 1, Math.max(0, Math.round(event.nativeEvent.contentOffset.x / width))));
  };
  const status = statusColors[offer.status];
  const seller = mockAccounts.find(account => account.role === 'seller' && account.identity.id === offer.sellerId);
  const sellerName = seller?.identity.fullName?.trim() || 'Seller';
  const initials = sellerName.split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();
  return <Card variant="outlined" style={{ padding: 0, overflow: 'hidden' }}>
    {photos.length ? <View onLayout={event => {
      const nextWidth = event.nativeEvent.layout.width;
      if (nextWidth !== width) {
        setWidth(nextWidth);
        if (width) requestAnimationFrame(() => scrollRef.current?.scrollTo({ x: activePhoto * nextWidth, animated: false }));
      }
    }} style={{ backgroundColor: colors.surfaceSoft, borderBottomLeftRadius: radii.md, borderBottomRightRadius: radii.md, overflow: 'hidden' }}>
      <ScrollView ref={scrollRef} horizontal pagingEnabled snapToInterval={width || undefined} decelerationRate="fast" showsHorizontalScrollIndicator={false} onScroll={onScroll} scrollEventThrottle={16} accessibilityLabel={`Photos of ${offer.vehicle}`} style={Platform.OS === 'web' ? { scrollSnapType: 'x mandatory' } as ViewStyle : undefined}>
        {width > 0 && photos.map((photo, index) => <View key={index} style={[{ width, aspectRatio: 1.5 }, Platform.OS === 'web' ? { scrollSnapAlign: 'start' } as ViewStyle : undefined]}><Image source={photo} contentFit="cover" accessibilityLabel={`${offer.vehicle}, photo ${index + 1} of ${photos.length}`} style={{ width: '100%', height: '100%' }} /></View>)}
      </ScrollView>
      {photos.length > 1 ? <View pointerEvents="none" accessible accessibilityLabel={`Photo ${activePhoto + 1} of ${photos.length}`} style={{ position: 'absolute', bottom: spacing.md, alignSelf: 'center', flexDirection: 'row', gap: spacing.xs, backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: radii.full, padding: spacing.xs }}>
        {photos.map((_, index) => <View key={index} style={{ width: spacing.sm, height: spacing.sm, borderRadius: radii.full, backgroundColor: colors.onDark, opacity: index === activePhoto ? 1 : 0.45 }} />)}
      </View> : null}
    </View> : <View style={{ minHeight: 160, backgroundColor: colors.surfaceSoft, borderBottomLeftRadius: radii.md, borderBottomRightRadius: radii.md, alignItems: 'center', justifyContent: 'center', padding: spacing.base }}><Text variant="bodySm" style={{ color: colors.muted }}>No photos available</Text></View>}
    <Stack space="base" style={{ padding: metrics.cardPadding }}>
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm }}>
      <Text variant="displayMd" style={{ color: colors.ink, flexShrink: 1 }}>{offer.vehicle}</Text>
      <Text variant="badge" style={{ color: status.text, backgroundColor: status.background, borderRadius: radii.full, paddingHorizontal: spacing.md, paddingVertical: spacing.xs }}>{offer.status}</Text>
    </View>
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: -spacing.md }}>
      <View accessible={false} style={{ width: spacing.lg, height: spacing.lg, borderRadius: radii.full, backgroundColor: colors.surfaceStrong, alignItems: 'center', justifyContent: 'center' }}><Text variant="badge" style={{ color: colors.ink }}>{initials}</Text></View>
      <Text variant="caption" style={{ color: colors.ink, flexShrink: 1 }}>{sellerName}</Text>
    </View>
    <View>
      {[
        { label: 'Variant', value: offer.variant },
        { label: 'Year', value: String(offer.year) },
        { label: 'Color', value: offer.color?.trim() || 'Unavailable' },
        { label: 'Transmission', value: offer.transmission },
      ].map(({ label, value }) => <View key={label} style={{ flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md, paddingVertical: spacing.sm, borderBottomWidth: label === 'Transmission' ? 0 : 1, borderBottomColor: colors.hairlineSoft }}><Text variant="bodySm" style={{ color: colors.muted }}>{label}</Text><Text variant="bodySm" style={{ color: colors.ink, flexShrink: 1, textAlign: 'right' }}>{value}</Text></View>)}
    </View>
    <View style={{ flexDirection: 'row', marginHorizontal: -spacing.xs }}>
      <View style={{ width: '50%', paddingHorizontal: spacing.xs }}><View style={{ flex: 1, backgroundColor: colors.surfaceSoft, borderRadius: radii.sm, padding: spacing.md, gap: spacing.xs }}><Text variant="bodySm" style={{ color: colors.muted }}>Your budget</Text><Text variant="titleMd" style={{ color: colors.ink }}>{buyerBudget === undefined ? 'Unavailable' : `PKR ${buyerBudget.toLocaleString('en-PK')}`}</Text></View></View>
      <View style={{ width: '50%', paddingHorizontal: spacing.xs }}><View style={{ flex: 1, backgroundColor: colors.surfaceSoft, borderRadius: radii.sm, padding: spacing.md, gap: spacing.xs }}><Text variant="bodySm" style={{ color: colors.muted }}>Seller price</Text><Text variant="titleMd" style={{ color: colors.ink }}>PKR {offer.price.toLocaleString('en-PK')}</Text></View></View>
    </View>
    <View><Button variant="secondary" style={{ paddingHorizontal: spacing.xl }} accessibilityLabel={`View offer for ${offer.vehicle}`} onPress={() => router.push({ pathname: '/offer-details/[id]', params: { id: offer.id } })}>View offer</Button><View pointerEvents="none" style={{ position: 'absolute', right: spacing.lg, top: 0, bottom: 0, justifyContent: 'center' }}><Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke={colors.ink} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" accessible={false}><Path d="M5 12h14m-7-7 7 7-7 7" /></Svg></View></View>
  </Stack></Card>;
}
