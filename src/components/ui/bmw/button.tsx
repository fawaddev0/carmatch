import { useState, type ReactNode } from 'react';
import { ActivityIndicator, Pressable, type PressableProps } from 'react-native';
import { Link, type Href } from 'expo-router';
import { colors, metrics, spacing } from '@/constants/design-tokens';
import { Text } from './text';

type Props = Omit<PressableProps, 'children'> & { children: string; variant?: 'primary' | 'outline' | 'onLight' | 'ghost'; loading?: boolean };
export function Button({ children, variant = 'primary', loading = false, disabled = false, style, accessibilityState, ...props }: Props) {
  const [focused, setFocused] = useState(false);
  const inactive = disabled || loading;
  const foreground = variant === 'primary' ? colors.onPrimary : colors.onDark;
  return <Pressable {...props} disabled={inactive} accessibilityRole="button" accessibilityState={{ ...accessibilityState, disabled: inactive, busy: loading }} onFocus={e => { setFocused(true); props.onFocus?.(e); }} onBlur={e => { setFocused(false); props.onBlur?.(e); }} style={state => [{ minHeight: metrics.controlHeight, paddingHorizontal: metrics.buttonHorizontalPadding, paddingVertical: spacing.sm, borderWidth: variant === 'ghost' ? 0 : 1, borderColor: colors.onDark, backgroundColor: variant === 'primary' ? colors.primary : variant === 'onLight' ? colors.canvas : 'transparent', justifyContent: 'center', alignItems: 'center', opacity: inactive ? 0.5 : state.pressed ? 0.75 : 1 }, focused && { outlineWidth: 2, outlineColor: colors.onDark, outlineOffset: 2 }, typeof style === 'function' ? style(state) : style]}>
    {loading ? <ActivityIndicator color={foreground} /> : <Text variant="button" style={{ color: foreground, textTransform: 'uppercase', textAlign: 'center' }}>{children}</Text>}
  </Pressable>;
}
export function IconButton({ children, style, accessibilityLabel, ...props }: Omit<PressableProps, 'children'> & { children: ReactNode; accessibilityLabel: string }) {
  const [focused, setFocused] = useState(false);
  return <Pressable {...props} accessibilityLabel={accessibilityLabel} accessibilityRole="button" onFocus={e => { setFocused(true); props.onFocus?.(e); }} onBlur={e => { setFocused(false); props.onBlur?.(e); }} style={state => [{ width: metrics.iconButtonSize, height: metrics.iconButtonSize, borderRadius: 9999, backgroundColor: colors.surfaceCard, alignItems: 'center', justifyContent: 'center', opacity: props.disabled ? 0.5 : state.pressed ? 0.75 : 1 }, focused && { outlineWidth: 2, outlineColor: colors.onDark, outlineOffset: 2 }, typeof style === 'function' ? style(state) : style]}>{children}</Pressable>;
}
export function TextLink({ href, children }: { href: Href; children: string }) {
  return <Link href={href} style={{ color: colors.onDark, fontSize: 14, fontWeight: '700', lineHeight: 18.2, letterSpacing: 1.5, textTransform: 'uppercase' }}>{children}</Link>;
}
