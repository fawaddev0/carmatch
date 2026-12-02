import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { Image } from 'expo-image';
import { Animated, Modal, Platform, Pressable, ScrollView, View, type NativeScrollEvent, type NativeSyntheticEvent, type ViewStyle } from 'react-native';
import { IconButton } from '@/components/ui/button';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/ui/icon';
import { Stack } from '@/components/ui/layout';
import { Heading, Text } from '@/components/ui/text';
import { colors, radii, spacing } from '@/constants/design-tokens';
import type { InventoryCar } from './mock-data';

export function InventoryCarCard({ car, onEdit, onDelete }: { car: InventoryCar; onEdit: (car: InventoryCar) => void; onDelete: (car: InventoryCar) => void }) {
  const insets = useSafeAreaInsets();
  const [width, setWidth] = useState(0);
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [opacity] = useState(() => new Animated.Value(0));
  useEffect(() => {
    if (!menuOpen) { opacity.setValue(0); return; }
    const animation = Animated.timing(opacity, { toValue: 1, duration: 120, useNativeDriver: true });
    animation.start();
    return () => animation.stop();
  }, [menuOpen, opacity]);
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (width) setActive(Math.min(car.images.length - 1, Math.max(0, Math.round(event.nativeEvent.contentOffset.x / width))));
  };
  return <><Stack space="sm">
    <View onLayout={event => {
      const nextWidth = event.nativeEvent.layout.width;
      if (nextWidth !== width) {
        setWidth(nextWidth);
        if (width) requestAnimationFrame(() => scrollRef.current?.scrollTo({ x: active * nextWidth, animated: false }));
      }
    }}>
      <View style={{ borderRadius: radii.md, overflow: 'hidden', backgroundColor: colors.surfaceSoft }}>
        <ScrollView ref={scrollRef} horizontal pagingEnabled snapToInterval={width || undefined} decelerationRate="fast" showsHorizontalScrollIndicator={false} onScroll={onScroll} scrollEventThrottle={16} accessibilityLabel={`${car.title} photos`} style={Platform.OS === 'web' ? { scrollSnapType: 'x mandatory' } as ViewStyle : undefined}>
          {width > 0 && car.images.map((source, index) => <View key={index} style={[{ width, aspectRatio: 1.05 }, Platform.OS === 'web' ? { scrollSnapAlign: 'start' } as ViewStyle : undefined]}><Image source={source} contentFit="cover" accessibilityLabel={`${car.title}, photo ${index + 1} of ${car.images.length}`} style={{ width: '100%', height: '100%' }} /></View>)}
        </ScrollView>
      </View>
      <View style={{ position: 'absolute', top: spacing.xs, right: spacing.xs }}><IconButton accessibilityLabel={`More options for ${car.title}`} accessibilityState={{ expanded: menuOpen }} onPress={() => setMenuOpen(open => !open)}><Icon name="moreVertical" /></IconButton></View>
    </View>
    <Stack space="xxs">
    <Heading variant="titleMd" numberOfLines={1} accessibilityLabel={`${car.model} ${car.variant}`}>{car.model} {car.variant}</Heading>
    <Text variant="bodySm" style={{ color: colors.muted }}>{car.year} · PKR {car.price.toLocaleString('en-PK')}</Text>
    </Stack>
  </Stack>
    <Modal visible={menuOpen} transparent statusBarTranslucent navigationBarTranslucent animationType="none" onRequestClose={() => setMenuOpen(false)} accessibilityViewIsModal>
      <Animated.View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)', opacity }}>
        <Pressable onPress={() => setMenuOpen(false)} accessibilityRole="button" accessibilityLabel="Close car options" style={{ flex: 1 }} />
        <View style={{ backgroundColor: colors.surfaceCard, borderTopLeftRadius: radii.lg, borderTopRightRadius: radii.lg, paddingHorizontal: spacing.lg, paddingBottom: Math.max(spacing.lg, insets.bottom) }}>
          <View style={{ width: '100%', maxWidth: 488, alignSelf: 'center' }}>
            <View accessible={false} style={{ width: 40, height: 4, backgroundColor: colors.hairline, borderRadius: radii.full, alignSelf: 'center', marginTop: spacing.md, marginBottom: spacing.lg }} />
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm, marginBottom: spacing.base }}><Text variant="displaySm" style={{ color: colors.ink, flex: 1 }}>{car.title}</Text><IconButton accessibilityLabel="Close car options" onPress={() => setMenuOpen(false)}><Icon name="close" /></IconButton></View>
            <Pressable accessibilityRole="button" accessibilityLabel={`Edit ${car.title}`} onPress={() => { setMenuOpen(false); onEdit(car); }} style={({ pressed }) => ({ minHeight: 64, flexDirection: 'row', alignItems: 'center', gap: spacing.base, borderBottomWidth: 1, borderColor: colors.hairlineSoft, backgroundColor: pressed ? colors.surfaceSoft : colors.canvas })}><Icon name="edit" /><Text variant="titleMd" style={{ color: colors.ink }}>Edit</Text></Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel={`Delete ${car.title}`} onPress={() => { setMenuOpen(false); onDelete(car); }} style={({ pressed }) => ({ minHeight: 64, flexDirection: 'row', alignItems: 'center', gap: spacing.base, backgroundColor: pressed ? colors.surfaceSoft : colors.canvas })}><Icon name="trash" color={colors.primaryErrorText} /><Text variant="titleMd" style={{ color: colors.primaryErrorText }}>Delete</Text></Pressable>
          </View>
        </View>
      </Animated.View>
    </Modal>
  </>;
}
