import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Stack } from '@/components/ui/layout';
import { Heading, Text } from '@/components/ui/text';
import { colors, spacing } from '@/constants/design-tokens';

type Stats = { total: number; accepted: number; rejected: number };
function Stat({ label, value }: { label: string; value: number }) {
  return <Card variant="outlined" style={{ flex: 1, minWidth: 0 }}><Text variant="displayMd" style={{ color: colors.ink }}>{value}</Text><Text>{label}</Text></Card>;
}
export function SellerOffersScreen({ stats }: { stats: Stats }) {
  return <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1, backgroundColor: colors.canvas }}><Stack space="lg" style={{ width: '100%', maxWidth: 488, alignSelf: 'center', padding: spacing.lg }}>
    <Heading variant="displayMd">Your sent offers</Heading><Stat label="Total" value={stats.total} /><View style={{ flexDirection: 'row', gap: spacing.md }}><Stat label="Accepted" value={stats.accepted} /><Stat label="Rejected" value={stats.rejected} /></View>
  </Stack></SafeAreaView>;
}
