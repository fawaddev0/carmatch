import { Text as NativeText, type TextProps } from 'react-native';
import { colors } from '@/constants/design-tokens';
import { systemFont, typography, type TypographyVariant } from '@/constants/typography';

export function Text({ variant = 'bodyMd', style, ...props }: TextProps & { variant?: TypographyVariant }) {
  return <NativeText {...props} style={[{ color: colors.body }, systemFont, typography[variant], style]} />;
}

export function Heading({ variant = 'displaySm', style, ...props }: TextProps & { variant?: TypographyVariant }) {
  return <Text {...props} accessibilityRole="header" variant={variant} style={[{ color: colors.ink }, style]} />;
}
