import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, ButtonText } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Radio, RadioGroup, RadioIndicator, RadioLabel } from '@/components/ui/radio';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { useDemoSession } from '@/features/auth/session';
import type { UserRole } from '@/features/auth/session-state';

export default function RoleOnboardingScreen() {
  const { session, setRole } = useDemoSession();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(session.role);
  const [showError, setShowError] = useState(false);

  const chooseRole = (value: string) => {
    if (value !== 'buyer' && value !== 'seller') return;
    const role = value as UserRole;
    setSelectedRole(role);
    setRole(role);
    setShowError(false);
  };

  const continueOnboarding = () => {
    if (!selectedRole) {
      setShowError(true);
      return;
    }
    router.push('/onboarding/details');
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top', 'bottom']}>
      <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          className="flex-1"
          contentContainerClassName="flex-grow justify-center px-4 py-8 web:mx-auto web:w-full web:max-w-[440px]"
          keyboardShouldPersistTaps="handled"
        >
          <VStack space="xl">
            <VStack space="sm">
              <Text className="text-sm font-medium text-primary">Step 1 of 2</Text>
              <Heading size="2xl" className="text-foreground">How will you use CarMatch?</Heading>
              <Text className="text-base text-muted-foreground">Choose the role that fits what you need.</Text>
            </VStack>

            <RadioGroup
              value={selectedRole ?? ''}
              onChange={chooseRole}
              accessibilityLabel="Choose how you will use CarMatch"
              className="gap-3"
            >
              <Radio
                value="buyer"
                accessibilityHint="Post what you need and connect with relevant sellers."
                className={`items-start rounded-lg p-4 shadow-sm ${selectedRole === 'buyer' ? 'bg-accent' : 'bg-white'}`}
              >
                <RadioIndicator className="mt-1 border-0 bg-input shadow-none data-[checked=true]:bg-primary web:focus-visible:ring-2 web:focus-visible:ring-primary" />
                <VStack className="flex-1" space="xs">
                  <RadioLabel size="md" className="font-semibold text-foreground">I’m buying a car</RadioLabel>
                  <Text className="text-sm leading-5 text-muted-foreground">Post what you need and connect with relevant sellers.</Text>
                </VStack>
              </Radio>
              <Radio
                value="seller"
                accessibilityHint="Find buyer requests that match the cars you can supply."
                className={`items-start rounded-lg p-4 shadow-sm ${selectedRole === 'seller' ? 'bg-accent' : 'bg-white'}`}
              >
                <RadioIndicator className="mt-1 border-0 bg-input shadow-none data-[checked=true]:bg-primary web:focus-visible:ring-2 web:focus-visible:ring-primary" />
                <VStack className="flex-1" space="xs">
                  <RadioLabel size="md" className="font-semibold text-foreground">I’m selling cars</RadioLabel>
                  <Text className="text-sm leading-5 text-muted-foreground">Find buyer requests that match the cars you can supply.</Text>
                </VStack>
              </Radio>
            </RadioGroup>

            {showError ? (
              <Text accessibilityRole="alert" accessibilityLiveRegion="polite" className="text-sm text-destructive">
                Choose a role to continue.
              </Text>
            ) : null}

            <Button size="lg" className="min-h-12 w-full" onPress={continueOnboarding} accessibilityLabel="Continue to contact details">
              <ButtonText>Continue</ButtonText>
            </Button>
          </VStack>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
