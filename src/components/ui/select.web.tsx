import { useContext, useState } from 'react';
import { FieldErrorContext } from './input';
import { colors, metrics, radii } from '@/constants/design-tokens';
import { webFontFamily } from '@/constants/typography';
import type { SelectProps } from './select';
export function Select({ label, value, placeholder, options, disabled, invalid, onChange }: SelectProps) {
  const errorId = useContext(FieldErrorContext);
  const [focused, setFocused] = useState(false);
  return <select aria-describedby={errorId} aria-label={label} aria-invalid={invalid || undefined} value={value} disabled={disabled} onChange={event => onChange(event.currentTarget.value)} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} style={{ minHeight: metrics.inputHeight, width: '100%', boxSizing: 'border-box', backgroundColor: disabled ? colors.surfaceSoft : colors.surfaceCard, color: value ? colors.ink : colors.muted, border: `1px solid ${invalid ? colors.primaryErrorText : colors.hairline}`, borderRadius: radii.sm, outline: focused ? `2px solid ${colors.ink}` : 'none', outlineOffset: 2, padding: '14px 12px', fontFamily: webFontFamily, fontSize: 16 }}><option value="" disabled>{placeholder}</option>{options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select>;
}
