import { useState } from 'react';
import { View } from 'react-native';
import { Button } from '@/components/ui/bmw/button';
import { Stack } from '@/components/ui/bmw/layout';
import { Heading, Text } from '@/components/ui/bmw/text';
import { colors, spacing } from '@/constants/design-tokens';
import type { BuyerRequest } from './mock-data';

function postedAgo(date: string): string {
  const days = Math.max(0, Math.floor((Date.now() - new Date(date).getTime()) / 86400000));
  return `Posted ${days}d ago`;
}

export function RequestList({ requests, emptyMessage }: { requests: BuyerRequest[]; emptyMessage: string }) {
  const [selectedRequest, setSelectedRequest] = useState<BuyerRequest | null>(null);
  if (!requests.length) return <Text>{emptyMessage}</Text>;
  return <Stack space="xl">{requests.map(request => <Stack key={`${request.buyer_id}-${request.make}-${request.model}-${request.year}`} space="md" style={{ backgroundColor: colors.surfaceCard, padding: spacing.lg }}>
    <Stack space="xs">
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.sm }}>
        <Heading variant="displaySm" style={{ fontSize: 20, flexShrink: 1 }}>{request.make} {request.model}</Heading>
        <Text variant="caption" style={{ color: colors.success, backgroundColor: colors.surfaceSoft, paddingHorizontal: spacing.sm, paddingVertical: spacing.xxs }}>Active</Text>
      </View>
      <Text variant="bodySm">{postedAgo(request.posted_at)}</Text>
    </Stack>
    <Stack space="xs" style={{ backgroundColor: colors.surfaceElevated, padding: spacing.md }}>
      <Text variant="bodySm">Buyer’s maximum budget</Text>
      <Text variant="titleLg" style={{ color: colors.onDark }}>PKR {request.budget.toLocaleString('en-PK')}</Text>
    </Stack>
    <Stack space="md">
      {[
        { label: 'Year', value: String(request.year) },
        { label: 'Transmission', value: request.transmission },
        { label: 'Fuel type', value: request.fuel_type },
        { label: 'Color', value: request.color },
      ].map(item => <View key={item.label} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.md }}>
        <Text>{item.label}</Text><Text style={{ color: colors.onDark, textAlign: 'right', flexShrink: 1 }}>{item.value}</Text>
      </View>)}
    </Stack>
    <Button variant="primary" style={{ backgroundColor: colors.offerOrange, borderColor: colors.offerOrange }} onPress={() => setSelectedRequest(request)}>View offer</Button>
    {selectedRequest === request && <Text>Offer details are not available yet.</Text>}
  </Stack>)}</Stack>;
}
