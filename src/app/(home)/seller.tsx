import { useState } from 'react';
import { useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { CloseIcon, SearchIcon } from '@/components/ui/icon';
import { Input, InputField, InputIcon, InputSlot } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { theme } from '@/constants/theme';

export default function SellerHomeScreen() {
  const [query, setQuery] = useState('');
  const { width } = useWindowDimensions();
  const horizontalPadding = width < 360 ? 16 : 24;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <Box className="flex-1 w-full max-w-[440px] self-center" style={{ paddingHorizontal: horizontalPadding }}>
        <VStack className="flex-1 pt-6" space="xl">
          <VStack space="sm">
            <Text
              className="text-foreground"
              size="sm"
              style={{ fontFamily: theme.font.medium }}
            >
              Search buyer requests
            </Text>
            <Input className="min-h-12 rounded-lg border-0 bg-input px-4 shadow-none">
              <InputIcon as={SearchIcon} className="h-5 w-5 text-muted-foreground" />
              <InputField
                accessibilityLabel="Search buyer requests"
                aria-label="Search buyer requests"
                autoCapitalize="none"
                autoCorrect={false}
                onChangeText={setQuery}
                placeholder="Search buyer requests"
                returnKeyType="search"
                style={{ color: theme.text, fontFamily: theme.font.regular, fontSize: 16 }}
                value={query}
              />
              {query.length > 0 ? (
                <InputSlot
                  accessibilityLabel="Clear search"
                  accessibilityRole="button"
                  className="min-h-12 min-w-12"
                  hitSlop={8}
                  onPress={() => setQuery('')}
                >
                  <InputIcon as={CloseIcon} className="h-5 w-5 text-muted-foreground" />
                </InputSlot>
              ) : null}
            </Input>
          </VStack>

          <VStack space="sm">
            <Heading
              accessibilityRole="header"
              className="text-foreground"
              size="2xl"
              style={{ fontFamily: theme.font.semibold }}
            >
              Welcome seller
            </Heading>
            <Text
              className="text-muted-foreground"
              size="md"
              style={{ fontFamily: theme.font.regular }}
            >
              Buyer requests will appear here when available.
            </Text>
          </VStack>
        </VStack>
      </Box>
    </SafeAreaView>
  );
}
