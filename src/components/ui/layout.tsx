import { View, type ViewProps } from 'react-native';
import { colors, metrics, radii, spacing } from '@/constants/design-tokens';

type Space = keyof typeof spacing;
export function Stack({ space = 'md', horizontal = false, style, ...props }: ViewProps & { space?: Space; horizontal?: boolean }) {
  return <View {...props} style={[{ flexDirection: horizontal ? 'row' : 'column', gap: spacing[space] }, style]} />;
}
export function Divider(props: ViewProps) {
  return <View {...props} style={[{ height: metrics.dividerWidth, backgroundColor: colors.hairline }, props.style]} />;
}
export function Card({ variant = 'surface', style, ...props }: ViewProps & { variant?: 'surface' | 'canvas' | 'outlined' }) {
  return <View {...props} style={[{ backgroundColor: variant === 'surface' ? colors.surfaceCard : colors.canvas, padding: metrics.cardPadding, borderRadius: radii.md, borderWidth: variant === 'outlined' ? 1 : 0, borderColor: colors.hairline }, style]} />;
}
