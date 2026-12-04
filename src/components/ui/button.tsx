import { useState, type ReactNode } from 'react';
import { ActivityIndicator, Pressable, View, type PressableProps } from 'react-native';
import { Link, type Href } from 'expo-router';
import { colors, metrics, radii } from '@/constants/design-tokens';
import { systemFont, typography } from '@/constants/typography';
import { Text } from './text';

type Props = Omit<PressableProps, 'children'> & { children: string; variant?: 'primary' | 'secondary' | 'tertiary' | 'pill' | 'subtle' | 'danger'; size?: 'sm' | 'md'; loading?: boolean; leading?: ReactNode };
export function Button({ children, variant = 'primary', size = 'md', loading = false, disabled = false, style, accessibilityState, leading, ...props }: Props) {
  const [focused, setFocused] = useState(false);
  const inactive = disabled || loading;
  const primary = variant === 'primary';
  const foreground = primary ? colors.onPrimary : inactive ? colors.mutedSoft : variant === 'danger' ? colors.primaryErrorText : colors.ink;
  return <Pressable {...props} disabled={inactive} accessibilityRole="button" accessibilityState={{ ...accessibilityState, disabled: inactive, busy: loading }} onFocus={e => { setFocused(true); props.onFocus?.(e); }} onBlur={e => { setFocused(false); props.onBlur?.(e); }} style={state => [{ minHeight: metrics.buttonHeight, paddingHorizontal: size === 'sm' ? 16 : primary ? 24 : 23, paddingVertical: size === 'sm' ? 8 : primary ? 14 : 13, borderRadius: variant === 'pill' ? radii.full : radii.sm, borderWidth: variant === 'secondary' || variant === 'pill' ? 1 : 0, borderColor: inactive ? colors.borderStrong : colors.ink, backgroundColor: primary ? inactive ? colors.primaryDisabled : state.pressed ? colors.primaryActive : colors.primary : variant === 'subtle' || variant === 'danger' ? state.pressed ? colors.surfaceStrong : colors.surfaceSoft : state.pressed ? colors.surfaceSoft : 'transparent', justifyContent: 'center', alignItems: 'center', flexDirection: 'row', gap: 8 }, focused && { outlineWidth: 2, outlineColor: colors.ink, outlineOffset: 2 }, typeof style === 'function' ? style(state) : style]}>
    {loading ? <ActivityIndicator color={foreground} /> : <>{leading}<Text variant={size === 'sm' ? 'buttonSm' : 'buttonMd'} style={{ color: foreground, textAlign: 'center' }}>{children}</Text></>}
  </Pressable>;
}
export function IconButton({ children, style, accessibilityLabel, size = 32, variant = 'neutral', ...props }: Omit<PressableProps, 'children'> & { children: ReactNode; accessibilityLabel: string; size?: 24 | 32 | 40 | 48; variant?: 'neutral' | 'primary' }) {
  const [focused, setFocused] = useState(false);
  return <Pressable {...props} accessibilityLabel={accessibilityLabel} accessibilityRole="button" onFocus={e => { setFocused(true); props.onFocus?.(e); }} onBlur={e => { setFocused(false); props.onBlur?.(e); }} style={state => [{ width: metrics.touchTarget, height: metrics.touchTarget, alignItems: 'center', justifyContent: 'center' }, focused && { outlineWidth: 2, outlineColor: colors.ink, outlineOffset: 2, borderRadius: radii.full }, typeof style === 'function' ? style(state) : style]}>{state => <View style={{ width: size, height: size, borderRadius: radii.full, backgroundColor: variant === 'primary' ? state.pressed ? colors.primaryActive : colors.primary : colors.surfaceStrong, alignItems: 'center', justifyContent: 'center' }}>{children}</View>}</Pressable>;
}
export function TextLink({ href, children }: { href: Href; children: string }) {
  return <Link href={href} style={{ ...systemFont, ...typography.link, color: colors.ink, textDecorationLine: 'underline' }}>{children}</Link>;
}
