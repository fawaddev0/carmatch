import { useWindowDimensions, View } from 'react-native';
import { colors, spacing } from '@/constants/design-tokens';
import { Text } from './text';

export function SpecGrid({ items }: { items: readonly { label: string; value: string }[] }) {
  const { width } = useWindowDimensions();
  const columns = width < 768 ? 1 : width < 1024 ? 2 : 4;
  return <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>{items.map(item => <View key={item.label} accessible accessibilityLabel={`${item.label}: ${item.value}`} style={{ width: `${100 / columns}%`, padding: spacing.lg, backgroundColor: colors.surfaceSoft }}><Text variant="displaySm" style={{ color: colors.onDark }}>{item.value}</Text><Text variant="label" style={{ color: colors.onDark, textTransform: 'uppercase' }}>{item.label}</Text></View>)}</View>;
}
