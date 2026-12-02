import { ActivityIndicator, View, type ViewProps } from 'react-native';
import { colors, spacing } from '@/constants/design-tokens';

export function Spinner({ label = 'Loading' }: { label?: string }) {
  return <ActivityIndicator accessibilityLabel={label} accessibilityState={{ busy: true }} color={colors.onDark} />;
}
export function Skeleton({ style, ...props }: ViewProps) { return <View {...props} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[{ height: 24, backgroundColor: colors.surfaceElevated }, style]} />; }
export function Progress({ value, label }: { value: number; label: string }) {
  const current = Math.max(0, Math.min(100, value));
  return <View accessibilityRole="progressbar" accessibilityLabel={label} accessibilityValue={{ min: 0, max: 100, now: current }} style={{ height: 4, backgroundColor: colors.hairline }}><View style={{ width: `${current}%`, height: '100%', backgroundColor: colors.onDark }} /></View>;
}
export function StepIndicator({ step, total }: { step: number; total: number }) {
  return <View accessibilityRole="progressbar" accessibilityLabel={`Setup progress: step ${step} of ${total}`} accessibilityValue={{ min: 1, max: total, now: step }} style={{ flexDirection: 'row', gap: spacing.sm }}>{Array.from({ length: total }, (_, index) => <View key={index} style={{ flex: 1, height: 4, backgroundColor: index < step ? colors.onDark : colors.hairline }} />)}</View>;
}
