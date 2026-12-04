import { ScrollView, useWindowDimensions, View } from 'react-native';
import { breakpoints, colors, radii, spacing } from '@/constants/design-tokens';
import { Text } from './text';

export function SpecGrid({ items, horizontal = false, columns: columnOverride }: { items: readonly { label: string; value: string }[]; horizontal?: boolean; columns?: 1 | 2 | 4 }) {
  const { width } = useWindowDimensions();
  const columns = columnOverride ?? (width < breakpoints.medium ? 1 : width < breakpoints.large ? 2 : 4);
  if (horizontal) return <ScrollView horizontal showsHorizontalScrollIndicator accessibilityLabel="Car specifications"><View style={{ flexDirection: 'row' }}>{items.map((item, index) => <View key={item.label} accessible accessibilityLabel={`${item.label}: ${item.value}`} style={{ minWidth: 180, padding: spacing.lg, borderRadius: radii.md, backgroundColor: colors.surfaceSoft, borderLeftWidth: index ? 1 : 0, borderColor: colors.hairline }}><Text variant="titleMd" style={{ color: colors.ink }}>{item.value}</Text><Text variant="caption" style={{ color: colors.muted }}>{item.label}</Text></View>)}</View></ScrollView>;
  return <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>{items.map(item => <View key={item.label} accessible accessibilityLabel={`${item.label}: ${item.value}`} style={{ width: `${100 / columns}%`, padding: spacing.lg, borderRadius: radii.md, backgroundColor: colors.surfaceSoft }}><Text variant="displaySm" style={{ color: colors.ink }}>{item.value}</Text><Text variant="caption" style={{ color: colors.ink }}>{item.label}</Text></View>)}</View>;
}
