import { useEffect, useMemo, useRef, useState } from 'react';
import { Image } from 'expo-image';
import { Modal, PanResponder, Pressable, ScrollView, useWindowDimensions, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, IconButton } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Heading, Text } from '@/components/ui/text';
import type { InventoryCar } from '@/features/inventory/mock-data';
import { BuyerOfferCard } from '@/features/offers/buyer-offer-card';
import { photosForBuyerOffer } from '@/features/offers/buyer-offer-photos';
import type { SellerOffer } from '@/features/offers/mock-data';
import { colors, radii, spacing } from '@/constants/design-tokens';

function createSheetPanResponder(minHeight: number, maxHeight: number, setHeight: React.Dispatch<React.SetStateAction<number>>) {
  let previousDy = 0;
  return PanResponder.create({
    onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dy) > 4,
    onPanResponderGrant: () => { previousDy = 0; },
    onPanResponderMove: (_, gesture) => {
      const delta = gesture.dy - previousDy;
      previousDy = gesture.dy;
      setHeight(current => Math.min(maxHeight, Math.max(minHeight, current - delta)));
    },
  });
}

type Props = { title?: string; items?: readonly { label: string; value: string }[]; budget?: string; buyer?: { name: string; address: string }; onBack: () => void; cars: InventoryCar[]; canSendOffer: boolean; buyerOffers?: SellerOffer[]; buyerBudget?: number };
export function RequestDetailsScreen({ title, items, budget, buyer, onBack, cars, canSendOffer, buyerOffers, buyerBudget }: Props) {
  const insets = useSafeAreaInsets();
  const { height: screenHeight } = useWindowDimensions();
  const [sheetHeight, setSheetHeight] = useState(() => screenHeight * 0.7);
  const minHeight = screenHeight * 0.5;
  const maxHeight = screenHeight - insets.top;
  const resizeSheet = (height: number) => {
    const next = Math.min(maxHeight, Math.max(minHeight, height));
    setSheetHeight(next);
  };
  const panResponder = useMemo(() => createSheetPanResponder(minHeight, maxHeight, setSheetHeight), [minHeight, maxHeight]);
  const [offerOpen, setOfferOpen] = useState(false);
  const [query, setQuery] = useState('');
  const filteredCars = cars.filter(car => car.title.toLowerCase().includes(query.trim().toLowerCase()));
  const [selectedId, setSelectedId] = useState<string>();
  const [loading, setLoading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  function closeOffer() { if (!loading) { setOfferOpen(false); setSelectedId(undefined); setQuery(''); } }
  function confirm() {
    if (!selectedId || loading) return;
    setLoading(true);
    timer.current = setTimeout(() => { setLoading(false); setOfferOpen(false); setSelectedId(undefined); setQuery(''); timer.current = null; }, 3000);
  }
  return <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1, backgroundColor: colors.canvas }}>
    <View style={{ borderBottomWidth: 1, borderBottomColor: colors.hairlineSoft, backgroundColor: colors.canvas }}><View style={{ width: '100%', maxWidth: 488, alignSelf: 'center', paddingHorizontal: spacing.lg, paddingTop: spacing.base, paddingBottom: spacing.sm, flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}><IconButton accessibilityLabel="Back" onPress={onBack}><Icon name="arrowLeft" /></IconButton><Heading variant="displaySm" style={{ flexShrink: 1 }}>Request details</Heading></View></View>
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ width: '100%', maxWidth: 488, alignSelf: 'center', padding: spacing.lg, paddingTop: spacing.lg + spacing.base, gap: spacing.lg }}>
      {title && items ? <>
        <Heading variant="displayXl">{title}</Heading>
        <View>{items.map(item => <View key={item.label} style={{ flexDirection: 'row', gap: spacing.base, paddingVertical: spacing.md, borderBottomWidth: 1, borderColor: colors.hairline }}><Text variant="titleSm" style={{ color: colors.muted, flex: 1 }}>{item.label}</Text><Text style={{ color: colors.ink, flex: 1, textAlign: 'right' }}>{item.value}</Text></View>)}</View>
        <View style={{ gap: spacing.xs, backgroundColor: colors.surfaceSoft, padding: spacing.base, borderRadius: radii.sm }}><Text style={{ color: colors.muted }}>Maximum budget</Text><Text variant="displayMd" style={{ color: colors.ink }}>{budget}</Text></View>
        {canSendOffer ? <View style={{ marginTop: spacing.lg, gap: spacing.md }}><Text variant="titleMd" style={{ color: colors.ink }}>Requested by</Text><View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginTop: spacing.sm }}><Image source={require('../../../assets/images/mock-avatar.webp')} accessible={false} contentFit="cover" style={{ width: 48, height: 48, borderRadius: radii.full, backgroundColor: colors.surfaceSoft }} /><View style={{ flex: 1 }}><Text variant="titleMd" style={{ color: colors.ink }}>{buyer?.name ?? 'Buyer'}</Text><Text>{buyer?.address ?? 'Address unavailable'}</Text></View></View></View> : null}
        {buyerOffers ? <View style={{ gap: spacing.base, marginTop: spacing.lg }}><Heading variant="displayXl" style={{ textAlign: 'center', fontWeight: '700', marginVertical: spacing.md }}>Offers</Heading>{buyerOffers.length ? buyerOffers.map(offer => <BuyerOfferCard key={offer.id} offer={offer} buyerBudget={buyerBudget} photos={photosForBuyerOffer(offer.id)} />) : <Text style={{ color: colors.muted }}>No offers received yet.</Text>}</View> : null}
      </> : <Heading variant="displayMd">Request not found</Heading>}
    </ScrollView>
    {title && items && canSendOffer ? <View style={{ width: '100%', maxWidth: 488, alignSelf: 'center', paddingHorizontal: spacing.lg, paddingTop: spacing.base, paddingBottom: Math.max(insets.bottom, spacing.base) }}><Button onPress={() => { resizeSheet(screenHeight * 0.7); setOfferOpen(true); }}>Send offer</Button></View> : null}
    <Modal visible={offerOpen} transparent statusBarTranslucent navigationBarTranslucent animationType="fade" onRequestClose={closeOffer} accessibilityViewIsModal>
      <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)' }}><Pressable accessibilityRole="button" accessibilityLabel="Close offer options" onPress={closeOffer} style={{ flex: 1 }} />
        <View style={{ height: Math.min(maxHeight, Math.max(minHeight, sheetHeight)), backgroundColor: colors.canvas, borderTopLeftRadius: radii.lg, borderTopRightRadius: radii.lg, paddingHorizontal: spacing.lg, paddingBottom: Math.max(insets.bottom, spacing.lg) }}>
          <View style={{ width: '100%', maxWidth: 488, alignSelf: 'center', flex: 1 }}>
            <View {...panResponder.panHandlers} accessible accessibilityRole="adjustable" accessibilityLabel="Offer sheet height" accessibilityValue={{ min: Math.round(minHeight), max: Math.round(maxHeight), now: Math.round(sheetHeight) }} accessibilityActions={[{ name: 'increment', label: 'Expand sheet' }, { name: 'decrement', label: 'Shrink sheet' }]} onAccessibilityAction={event => resizeSheet(sheetHeight + (event.nativeEvent.actionName === 'increment' ? 100 : -100))} style={{ alignItems: 'center', paddingVertical: spacing.md }}><View style={{ width: 40, height: 4, backgroundColor: colors.hairline, borderRadius: radii.full }} /></View>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md, marginBottom: spacing.md }}><Heading variant="displaySm" style={{ flex: 1 }}>Choose a car</Heading><IconButton accessibilityLabel="Close offer options" disabled={loading} onPress={closeOffer}><Icon name="close" /></IconButton></View>
            <View style={{ marginBottom: spacing.md }}><Input accessibilityLabel="Search inventory" placeholder="Search inventory" value={query} onChangeText={setQuery} autoCapitalize="none" autoCorrect={false} returnKeyType="search" leading={<Icon name="search" />} trailing={query.length ? <IconButton accessibilityLabel="Clear inventory search" onPress={() => setQuery('')}><Icon name="close" /></IconButton> : null} /></View>
            <ScrollView style={{ flex: 1 }} keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: spacing.md }}>
              {filteredCars.length ? <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -spacing.sm }}>{filteredCars.map(car => <Pressable key={car.id} disabled={loading} accessibilityRole="radio" accessibilityState={{ checked: selectedId === car.id, disabled: loading }} accessibilityLabel={car.title} onPress={() => setSelectedId(car.id)} style={{ width: '50%', paddingHorizontal: spacing.sm, marginBottom: spacing.lg, gap: spacing.sm }}><View><Image source={car.images[0]} contentFit="cover" accessible={false} style={{ width: '100%', aspectRatio: 1.05, borderRadius: radii.md, backgroundColor: colors.surfaceSoft }} />{selectedId === car.id ? <View style={{ position: 'absolute', top: spacing.sm, right: spacing.sm, width: 32, height: 32, borderRadius: radii.full, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.canvas }}><Icon name="check" color={colors.ink} /></View> : null}</View><View style={{ gap: spacing.xxs }}><Text variant="titleMd" numberOfLines={1}>{car.model} {car.variant}</Text><Text variant="bodySm" style={{ color: colors.muted }}>{car.year} · PKR {car.price.toLocaleString('en-PK')}</Text></View></Pressable>)}</View> : <Text>{cars.length ? 'No cars match your search.' : 'No cars in your inventory yet.'}</Text>}
            </ScrollView>
            <Button disabled={!selectedId} loading={loading} onPress={confirm}>Confirm</Button>
          </View>
        </View>
      </View>
    </Modal>
  </SafeAreaView>;
}
