import { createContext, forwardRef, useContext, useId, useState, type ReactNode } from 'react';
import { TextInput, View, type TextInputProps, type TextInputInstance } from 'react-native';
import { colors, metrics, spacing } from '@/constants/design-tokens';
import { typography } from '@/constants/typography';
import { Text } from './text';

export const FieldErrorContext = createContext<string | undefined>(undefined);

export function FormField({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  const errorId = useId();
  return <FieldErrorContext.Provider value={error ? errorId : undefined}><View style={{ gap: spacing.xs }}><Text variant="bodySm" style={{ color: colors.onDark, textTransform: 'uppercase', fontWeight: '500' }}>{label}</Text>{children}{error ? <Text nativeID={errorId} accessibilityRole="alert" accessibilityLiveRegion="polite" variant="bodySm" style={{ color: colors.onDark }}>{error}</Text> : null}</View></FieldErrorContext.Provider>;
}

type InputProps = TextInputProps & { invalid?: boolean; leading?: ReactNode; trailing?: ReactNode };
export const Input = forwardRef<TextInputInstance, InputProps>(function Input({ invalid, leading, trailing, style, onFocus, onBlur, ...props }, ref) {
  const [focused, setFocused] = useState(false);
  const errorId = useContext(FieldErrorContext);
  return <View style={{ minHeight: props.multiline ? 96 : metrics.controlHeight, flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surfaceCard, borderWidth: focused ? 2 : 1, borderColor: focused || invalid ? colors.onDark : colors.hairline }}>
    {leading ? <View style={{ paddingLeft: spacing.md }}>{leading}</View> : null}
    <TextInput {...props} aria-describedby={errorId} aria-invalid={invalid || undefined} ref={ref} placeholderTextColor={colors.muted} onFocus={event => { setFocused(true); onFocus?.(event); }} onBlur={event => { setFocused(false); onBlur?.(event); }} style={[typography.bodyMd, { color: colors.onDark, flex: 1, minWidth: 0, minHeight: props.multiline ? 94 : 46, paddingHorizontal: metrics.inputHorizontalPadding, paddingVertical: props.multiline ? metrics.inputVerticalPadding : 0, textAlignVertical: props.multiline ? 'top' : 'center' }, style]} />
    {trailing}
  </View>;
});
export const TextArea = forwardRef<TextInputInstance, InputProps>(function TextArea(props, ref) { return <Input {...props} ref={ref} multiline />; });
