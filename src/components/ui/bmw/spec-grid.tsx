import { ScrollView, useWindowDimensions, View } from 'react-native';
import { colors, spacing } from '@/constants/design-tokens';
import { Text } from './text';

export function SpecGrid({ items, horizontal = false }: { items: readonly { label: string; value: string }[]; horizontal?: boolean }) {
  const { width } = useWindowDimensions();
  const columns = width < 768 ? 1 : width < 1024 ? 2 : 4;
  if (horizontal) return <ScrollView horizontal showsHorizontalScrollIndicator accessibilityLabel="Car specifications"><View style={{ flexDirection: 'row' }}>{items.map((item, index) => <View key={item.label} accessible accessibilityLabel={`${item.label}: ${item.value}`} style={{ minWidth: 180, padding: spacing.lg, backgroundColor: colors.surfaceSoft, borderLeftWidth: index ? 1 : 0, borderColor: colors.hairline }}><Text variant="titleMd" style={{ color: colors.onDark, fontWeight: '700' }}>{item.value}</Text><Text variant="caption" style={{ color: colors.muted, textTransform: 'uppercase' }}>{item.label}</Text></View>)}</View></ScrollView>;
  return <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>{items.map(item => <View key={item.label} accessible accessibilityLabel={`${item.label}: ${item.value}`} style={{ width: `${100 / columns}%`, padding: spacing.lg, backgroundColor: colors.surfaceSoft }}><Text variant="displaySm" style={{ color: colors.onDark }}>{item.value}</Text><Text variant="label" style={{ color: colors.onDark, textTransform: 'uppercase' }}>{item.label}</Text></View>)}</View>;
}
