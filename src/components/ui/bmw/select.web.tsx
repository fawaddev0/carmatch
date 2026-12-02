import { useContext } from 'react';
import { FieldErrorContext } from './input';
import { colors, metrics } from '@/constants/design-tokens';
import type { SelectProps } from './select';
export function Select({ label, value, placeholder, options, disabled, invalid, onChange }: SelectProps) {
  const errorId = useContext(FieldErrorContext);
  return <select aria-describedby={errorId} aria-label={label} aria-invalid={invalid || undefined} value={value} disabled={disabled} onChange={event => onChange(event.currentTarget.value)} style={{ minHeight: metrics.controlHeight, width: '100%', boxSizing: 'border-box', backgroundColor: colors.surfaceCard, color: value ? colors.onDark : colors.muted, border: `1px solid ${invalid ? colors.onDark : colors.hairline}`, borderRadius: 0, padding: '0 16px', fontSize: 16, opacity: disabled ? 0.5 : 1 }}><option value="" disabled>{placeholder}</option>{options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select>;
}
