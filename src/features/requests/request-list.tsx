import { useState } from 'react';
import { View } from 'react-native';
import { Button } from '@/components/ui/button';
import { Card, Stack } from '@/components/ui/layout';
import { Heading, Text } from '@/components/ui/text';
import { colors, radii, spacing } from '@/constants/design-tokens';
import type { BuyerRequest } from './mock-data';

function postedAgo(date: string): string {
  const days = Math.max(0, Math.floor((Date.now() - new Date(date).getTime()) / 86400000));
  return `Posted ${days}d ago`;
}

export function RequestList({ requests, emptyMessage }: { requests: BuyerRequest[]; emptyMessage: string }) {
  const [selectedRequest, setSelectedRequest] = useState<BuyerRequest | null>(null);
  if (!requests.length) return <Text>{emptyMessage}</Text>;
  return <Stack space="xl">{requests.map(request => <Card key={`${request.buyer_id}-${request.make}-${request.model}-${request.year}`} variant="outlined"><Stack space="md">
    <Stack space="xs">
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.md }}>
        <Heading variant="displaySm" style={{ flexShrink: 1 }}>{request.make} {request.model}</Heading>
        <Text variant="badge" style={{ color: colors.ink, borderRadius: radii.full, backgroundColor: colors.surfaceSoft, paddingHorizontal: spacing.md, paddingVertical: spacing.xs }}>Active</Text>
      </View>
      <Text variant="bodySm">{postedAgo(request.posted_at)}</Text>
    </Stack>
    <Stack space="xs" style={{ backgroundColor: colors.surfaceSoft, padding: spacing.base, borderRadius: radii.sm }}>
      <Text variant="bodySm" style={{ color: colors.muted }}>Buyer’s maximum budget</Text>
      <Text variant="displayMd" style={{ color: colors.ink }}>PKR {request.budget.toLocaleString('en-PK')}</Text>
    </Stack>
    <Stack space="md">
      {[
        { label: 'Year', value: String(request.year) },
        { label: 'Transmission', value: request.transmission },
        { label: 'Fuel type', value: request.fuel_type },
        { label: 'Color', value: request.color },
      ].map(item => <View key={item.label} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.base }}>
        <Text style={{ color: colors.muted }}>{item.label}</Text><Text style={{ color: colors.ink, textAlign: 'right', flexShrink: 1 }}>{item.value}</Text>
      </View>)}
    </Stack>
    <Button variant="primary" onPress={() => setSelectedRequest(request)}>View offer</Button>
    {selectedRequest === request && <Text>Offer details are not available yet.</Text>}
  </Stack></Card>)}</Stack>;
}
