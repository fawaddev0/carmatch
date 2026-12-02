import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heading } from '@/components/ui/bmw/text';
import { colors, spacing } from '@/constants/design-tokens';
export default function BuyerHomeScreen() {
  return <SafeAreaView style={{ flex: 1, backgroundColor: colors.canvas }}><View style={{ flex: 1, justifyContent: 'center', width: '100%', maxWidth: 440, alignSelf: 'center', paddingHorizontal: spacing.lg }}><Heading>Welcome buyer</Heading></View></SafeAreaView>;
}
