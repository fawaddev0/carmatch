import { ActivityIndicator, View, type ViewProps } from 'react-native';
import { colors, radii, spacing } from '@/constants/design-tokens';

export function Spinner({ label = 'Loading' }: { label?: string }) {
  return <ActivityIndicator accessibilityLabel={label} accessibilityState={{ busy: true }} color={colors.primary} />;
}
export function Skeleton({ style, ...props }: ViewProps) { return <View {...props} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[{ height: 24, backgroundColor: colors.surfaceStrong, borderRadius: radii.sm }, style]} />; }
export function Progress({ value, label }: { value: number; label: string }) {
  const current = Math.max(0, Math.min(100, value));
  return <View accessibilityRole="progressbar" accessibilityLabel={label} accessibilityValue={{ min: 0, max: 100, now: current }} style={{ height: 4, borderRadius: radii.full, backgroundColor: colors.hairline }}><View style={{ width: `${current}%`, height: '100%', borderRadius: radii.full, backgroundColor: colors.primary }} /></View>;
}
export function StepIndicator({ step, total }: { step: number; total: number }) {
  return <View accessibilityRole="progressbar" accessibilityLabel={`Setup progress: step ${step} of ${total}`} accessibilityValue={{ min: 1, max: total, now: step }} style={{ flexDirection: 'row', gap: spacing.md }}>{Array.from({ length: total }, (_, index) => <View key={index} style={{ flex: 1, height: 4, borderRadius: radii.full, backgroundColor: index < step ? colors.primary : colors.hairline }} />)}</View>;
}
