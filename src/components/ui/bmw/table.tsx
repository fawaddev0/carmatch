import { ScrollView, View } from 'react-native';
import { colors, spacing } from '@/constants/design-tokens';
import { Text } from './text';

export function Table({ columns, rows, empty = 'No data available.' }: { columns: readonly string[]; rows: readonly (readonly string[])[]; empty?: string }) {
  return <ScrollView horizontal><View style={{ minWidth: Math.max(320, columns.length * 140) }}><View style={{ flexDirection: 'row', borderBottomWidth: 1, borderColor: colors.hairline }}>{columns.map((column, i) => <View key={i} style={{ flex: 1, padding: spacing.md }}><Text variant="label" style={{ color: colors.onDark }}>{column}</Text></View>)}</View>{rows.length ? rows.map((row, i) => <View key={i} style={{ flexDirection: 'row', borderBottomWidth: 1, borderColor: colors.hairline }}>{columns.map((column, j) => <View key={j} accessible accessibilityLabel={`${column}: ${row[j] ?? ''}`} style={{ flex: 1, padding: spacing.md }}><Text>{row[j] ?? ''}</Text></View>)}</View>) : <Text style={{ padding: spacing.md }}>{empty}</Text>}</View></ScrollView>;
}
export { SpecGrid } from './spec-grid';
