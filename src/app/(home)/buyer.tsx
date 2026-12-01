import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { VStack } from '@/components/ui/vstack';
import { theme } from '@/constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useWindowDimensions } from 'react-native';

export default function BuyerHomeScreen() {
  const { width } = useWindowDimensions();
  const horizontalPadding = width < 360 ? 16 : 24;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <Box className="flex-1 w-full max-w-[440px] self-center" style={{ paddingHorizontal: horizontalPadding }}>
        <VStack className="flex-1 justify-center">
          <Heading
            accessibilityRole="header"
            className="text-foreground"
            size="2xl"
            style={{ fontFamily: theme.font.semibold }}
          >
            Welcome buyer
          </Heading>
        </VStack>
      </Box>
    </SafeAreaView>
  );
}
