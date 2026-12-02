import { Pressable, View } from 'react-native';
import { colors, radii, spacing } from '@/constants/design-tokens';
import { Text } from './text';

type Option = { value: string; label: string; disabled?: boolean };
export function RadioGroup({ label, value, options, onChange }: { label: string; value: string; options: readonly Option[]; onChange: (value: string) => void }) {
  return <View accessibilityRole="radiogroup" accessibilityLabel={label} style={{ gap: spacing.sm }}>{options.map(option => <RadioOption key={option.value} option={option} checked={value === option.value} onChange={onChange} />)}</View>;
}
function RadioOption({ option, checked, onChange }: { option: Option; checked: boolean; onChange: (value: string) => void }) {
  return <Pressable accessibilityRole="radio" accessibilityLabel={option.label} accessibilityState={{ checked, disabled: option.disabled }} disabled={option.disabled} onPress={() => onChange(option.value)} style={({ pressed }) => ({ minHeight: 48, padding: spacing.md, flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radii.sm, borderWidth: 2, borderColor: checked ? colors.ink : colors.hairline, backgroundColor: option.disabled || pressed ? colors.surfaceSoft : colors.surfaceCard })}>
    <View accessible={false} style={{ height: 20, width: 20, borderRadius: 10, borderWidth: 1, borderColor: colors.ink, alignItems: 'center', justifyContent: 'center' }}>{checked ? <View style={{ height: 10, width: 10, borderRadius: 5, backgroundColor: colors.ink }} /> : null}</View><Text style={{ color: colors.ink }}>{option.label}</Text>
  </Pressable>;
}
