import { useId } from 'react';
import { colors, radii, spacing } from '@/constants/design-tokens';
import { webFontFamily } from '@/constants/typography';
type Option = { value: string; label: string; disabled?: boolean };
export function RadioGroup({ label, value, options, onChange }: { label: string; value: string; options: readonly Option[]; onChange: (value: string) => void }) {
  const name = useId();
  return <fieldset aria-label={label} style={{ border: 0, margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: spacing.sm }}>{options.map(option => <label key={option.value} style={{ minHeight: 48, boxSizing: 'border-box', padding: `${spacing.lg}px ${spacing.lg}px`, display: 'flex', alignItems: 'center', gap: spacing.md, fontFamily: webFontFamily, color: colors.ink, borderRadius: radii.sm, backgroundColor: colors.surfaceCard, border: `2px solid ${colors.ink}`, opacity: option.disabled ? 0.5 : 1, cursor: option.disabled ? 'default' : 'pointer' }}><input type="radio" name={name} value={option.value} checked={value === option.value} disabled={option.disabled} onChange={() => onChange(option.value)} style={{ width: 20, height: 20, margin: 0, appearance: 'none', flexShrink: 0, borderRadius: '50%', border: `1px solid ${colors.body}`, backgroundColor: value === option.value ? colors.body : colors.canvas }} />{option.label}</label>)}</fieldset>;
}
