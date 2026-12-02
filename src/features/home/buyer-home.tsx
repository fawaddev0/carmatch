import { useState } from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack } from '@/components/ui/layout';
import { Heading, Text } from '@/components/ui/text';
import { colors, spacing } from '@/constants/design-tokens';
import { useDemoSession } from '@/features/auth/session';
import { requestsForBuyer } from '@/features/requests/mock-data';
import { RequestList } from '@/features/requests/request-list';

export default function BuyerHomeScreen() {
  const [selectedRequestId, setSelectedRequestId] = useState<string>();
  const { session } = useDemoSession();
  const requests = requestsForBuyer(session.identity?.id);
  return <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: colors.canvas }}>
    <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
      <Stack space="lg" style={{ width: '100%', maxWidth: 440, alignSelf: 'center' }}>
        <Stack space="xs"><Heading>Welcome {session.identity?.fullName ?? 'buyer'}</Heading><Text>Your buyer requests</Text></Stack>
        <RequestList requests={requests} emptyMessage="You have no buyer requests yet." feedbackRequestId={selectedRequestId} onViewOffer={request => setSelectedRequestId(request.id)} />
      </Stack>
    </ScrollView>
  </SafeAreaView>;
}
