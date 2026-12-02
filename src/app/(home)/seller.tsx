import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconButton } from '@/components/ui/bmw/button';
import { Icon } from '@/components/ui/bmw/icon';
import { Input } from '@/components/ui/bmw/input';
import { Stack } from '@/components/ui/bmw/layout';
import { Heading, Text } from '@/components/ui/bmw/text';
import { colors, spacing } from '@/constants/design-tokens';
export default function SellerHomeScreen() {
  const [query, setQuery] = useState('');
  return <SafeAreaView style={{ flex: 1, backgroundColor: colors.canvas }}><Stack space="xl" style={{ width: '100%', maxWidth: 440, alignSelf: 'center', paddingHorizontal: spacing.lg, paddingTop: spacing.lg }}>
    <Input accessibilityLabel="Search buyer requests" autoCapitalize="none" autoCorrect={false} onChangeText={setQuery} returnKeyType="search" value={query} leading={<Icon name="search" />} trailing={query.length ? <IconButton accessibilityLabel="Clear search" onPress={() => setQuery('')}><Icon name="close" /></IconButton> : null} />
    <Stack space="sm"><Heading>Welcome seller</Heading><Text>Buyer requests will appear here when available.</Text></Stack>
  </Stack></SafeAreaView>;
}
