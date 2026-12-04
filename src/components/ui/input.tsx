import { createContext, forwardRef, useContext, useId, useState, type ReactNode } from 'react';
import { TextInput, View, type TextInputProps, type TextInputInstance, type StyleProp, type ViewStyle } from 'react-native';
import { colors, metrics, radii, spacing } from '@/constants/design-tokens';
import { systemFont, typography } from '@/constants/typography';
import { Text } from './text';

export const FieldErrorContext = createContext<string | undefined>(undefined);

export function FormField({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  const errorId = useId();
  return <FieldErrorContext.Provider value={error ? errorId : undefined}><View style={{ gap: spacing.sm }}><Text variant="caption" style={{ color: colors.muted }}>{label}</Text>{children}{error ? <Text nativeID={errorId} accessibilityRole="alert" accessibilityLiveRegion="polite" variant="bodySm" style={{ color: colors.primaryErrorText }}>{error}</Text> : null}</View></FieldErrorContext.Provider>;
}

type InputProps = TextInputProps & { invalid?: boolean; leading?: ReactNode; trailing?: ReactNode; containerStyle?: StyleProp<ViewStyle> };
export const Input = forwardRef<TextInputInstance, InputProps>(function Input({ invalid, leading, trailing, containerStyle, style, onFocus, onBlur, ...props }, ref) {
  const [focused, setFocused] = useState(false);
  const errorId = useContext(FieldErrorContext);
  return <View style={[{ minHeight: props.multiline ? 96 : metrics.inputHeight, flexDirection: 'row', alignItems: 'center', backgroundColor: props.editable === false ? colors.surfaceSoft : colors.surfaceCard, borderRadius: radii.sm, borderWidth: 2, borderColor: invalid ? colors.primaryErrorText : focused ? colors.ink : colors.hairline }, focused && invalid && { outlineWidth: 2, outlineColor: colors.ink, outlineOffset: 2 }, containerStyle]}>
    {leading ? <View style={{ paddingLeft: spacing.base }}>{leading}</View> : null}
    <TextInput {...props} aria-describedby={errorId} aria-invalid={invalid || undefined} ref={ref} placeholderTextColor={colors.muted} onFocus={event => { setFocused(true); onFocus?.(event); }} onBlur={event => { setFocused(false); onBlur?.(event); }} style={[systemFont, typography.bodyMd, { color: colors.ink, flex: 1, minWidth: 0, minHeight: props.multiline ? 94 : 52, paddingHorizontal: metrics.inputHorizontalPadding, paddingVertical: metrics.inputVerticalPadding, textAlignVertical: props.multiline ? 'top' : 'center' }, style]} />
    {trailing}
  </View>;
});
export const TextArea = forwardRef<TextInputInstance, InputProps>(function TextArea(props, ref) { return <Input {...props} ref={ref} multiline />; });
