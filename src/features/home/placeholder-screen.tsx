import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack } from '@/components/ui/bmw/layout';
import { Heading, Text } from '@/components/ui/bmw/text';
import { colors, spacing } from '@/constants/design-tokens';

export function PlaceholderScreen({ title }: { title: string }) {
  return <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1, backgroundColor: colors.canvas }}>
    <Stack space="xs" style={{ width: '100%', maxWidth: 488, alignSelf: 'center', padding: spacing.lg }}>
      <Heading>{title}</Heading>
      <Text>This section is coming soon.</Text>
    </Stack>
  </SafeAreaView>;
}
