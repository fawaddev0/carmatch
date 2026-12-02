import { Image } from 'expo-image';
import { ScrollView, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, IconButton } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Heading, Text } from '@/components/ui/text';
import { colors, radii, spacing } from '@/constants/design-tokens';

type Props = { title?: string; items?: readonly { label: string; value: string }[]; budget?: string; buyer?: { name: string; address: string }; onBack: () => void; onSendOffer: () => void };
export function RequestDetailsScreen({ title, items, budget, buyer, onBack, onSendOffer }: Props) {
  const insets = useSafeAreaInsets();
  return <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1, backgroundColor: colors.canvas }}>
    <View style={{ width: '100%', maxWidth: 488, alignSelf: 'center', paddingHorizontal: spacing.lg, flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}><IconButton accessibilityLabel="Back" onPress={onBack}><Icon name="arrowLeft" /></IconButton><Heading variant="displaySm" style={{ flexShrink: 1 }}>Request details</Heading></View>
    <ScrollView style={{ flex: 1 }} contentContainerStyle={{ width: '100%', maxWidth: 488, alignSelf: 'center', padding: spacing.lg, gap: spacing.lg }}>
      {title && items ? <>
        <Heading variant="displayXl">{title}</Heading>
        <View>{items.map(item => <View key={item.label} style={{ flexDirection: 'row', gap: spacing.base, paddingVertical: spacing.md, borderBottomWidth: 1, borderColor: colors.hairline }}><Text variant="titleSm" style={{ color: colors.muted, flex: 1 }}>{item.label}</Text><Text style={{ color: colors.ink, flex: 1, textAlign: 'right' }}>{item.value}</Text></View>)}</View>
        <View style={{ gap: spacing.xs, backgroundColor: colors.surfaceSoft, padding: spacing.base, borderRadius: radii.sm }}><Text style={{ color: colors.muted }}>Maximum budget</Text><Text variant="displayMd" style={{ color: colors.ink }}>{budget}</Text></View>
        <View style={{ marginTop: spacing.lg, gap: spacing.md }}><Text variant="titleMd" style={{ color: colors.ink }}>Requested by</Text><View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, marginTop: spacing.sm }}><Image source={require('../../../assets/images/mock-avatar.webp')} accessible={false} contentFit="cover" style={{ width: 48, height: 48, borderRadius: radii.full, backgroundColor: colors.surfaceSoft }} /><View style={{ flex: 1 }}><Text variant="titleMd" style={{ color: colors.ink }}>{buyer?.name ?? 'Buyer'}</Text><Text>{buyer?.address ?? 'Address unavailable'}</Text></View></View></View>
      </> : <Heading variant="displayMd">Request not found</Heading>}
    </ScrollView>
    {title && items ? <View style={{ width: '100%', maxWidth: 488, alignSelf: 'center', paddingHorizontal: spacing.lg, paddingTop: spacing.base, paddingBottom: Math.max(insets.bottom, spacing.base) }}><Button onPress={onSendOffer}>Send offer</Button></View> : null}
  </SafeAreaView>;
}
