import { router } from 'expo-router';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { StepIndicator } from '@/components/ui/feedback';
import { Stack } from '@/components/ui/layout';
import { RadioGroup } from '@/components/ui/radio';
import { FormScreen } from '@/components/ui/screen';
import { Heading, Text } from '@/components/ui/text';
import { colors } from '@/constants/design-tokens';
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

  return <FormScreen><Stack space="xl" style={{ width: '100%', maxWidth: 440, alignSelf: 'center' }}>
    <Stack space="sm"><StepIndicator step={1} total={2} /><Heading>How will you use CarMatch?</Heading></Stack>
    <RadioGroup value={selectedRole ?? ''} onChange={chooseRole} label="Choose how you will use CarMatch" options={[{ label: 'Buyer', value: 'buyer' }, { label: 'Seller', value: 'seller' }]} />
    {showError ? <Text style={{ color: colors.primaryErrorText }} accessibilityRole="alert" accessibilityLiveRegion="polite">Choose a role to continue.</Text> : null}
    <Button accessibilityLabel="Continue to contact details" onPress={continueOnboarding}>Continue</Button>
    <Button variant="secondary" onPress={() => { setRole(selectedRole ?? 'buyer'); router.push('/onboarding/details'); }}>Continue with mock data</Button>
  </Stack></FormScreen>;
}
