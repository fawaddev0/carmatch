import { Pressable, View } from 'react-native';
import { colors, spacing } from '@/constants/design-tokens';
import { Text } from './text';

type Option = { value: string; label: string; disabled?: boolean };
export function RadioGroup({ label, value, options, onChange }: { label: string; value: string; options: readonly Option[]; onChange: (value: string) => void }) {
  return <View accessibilityRole="radiogroup" accessibilityLabel={label} style={{ gap: spacing.xs }}>{options.map(option => <RadioOption key={option.value} option={option} checked={value === option.value} onChange={onChange} />)}</View>;
}
function RadioOption({ option, checked, onChange }: { option: Option; checked: boolean; onChange: (value: string) => void }) {
  return <Pressable accessibilityRole="radio" accessibilityLabel={option.label} accessibilityState={{ checked, disabled: option.disabled }} disabled={option.disabled} onPress={() => onChange(option.value)} style={({ pressed }) => ({ minHeight: 48, padding: spacing.sm, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, backgroundColor: colors.surfaceCard, borderWidth: 1, borderColor: checked ? colors.onDark : colors.hairline, opacity: option.disabled ? 0.5 : pressed ? 0.75 : 1 })}>
    <View accessible={false} style={{ height: 20, width: 20, borderRadius: 10, borderWidth: 1, borderColor: colors.onDark, alignItems: 'center', justifyContent: 'center' }}>{checked ? <View style={{ height: 10, width: 10, borderRadius: 5, backgroundColor: colors.onDark }} /> : null}</View><Text style={{ color: colors.onDark }}>{option.label}</Text>
  </Pressable>;
}
