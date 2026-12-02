import { useId } from 'react';
import { colors, spacing } from '@/constants/design-tokens';
type Option = { value: string; label: string; disabled?: boolean };
export function RadioGroup({ label, value, options, onChange }: { label: string; value: string; options: readonly Option[]; onChange: (value: string) => void }) {
  const name = useId();
  return <fieldset aria-label={label} style={{ border: 0, margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: spacing.xs }}>{options.map(option => <label key={option.value} style={{ minHeight: 48, boxSizing: 'border-box', padding: spacing.sm, display: 'flex', alignItems: 'center', gap: spacing.sm, color: colors.onDark, backgroundColor: colors.surfaceCard, border: `1px solid ${value === option.value ? colors.onDark : colors.hairline}`, opacity: option.disabled ? 0.5 : 1, cursor: option.disabled ? 'default' : 'pointer' }}><input type="radio" name={name} value={option.value} checked={value === option.value} disabled={option.disabled} onChange={() => onChange(option.value)} style={{ width: 20, height: 20, margin: 0, accentColor: colors.onDark }} />{option.label}</label>)}</fieldset>;
}
