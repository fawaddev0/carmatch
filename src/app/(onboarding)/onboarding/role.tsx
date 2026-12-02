import { router } from 'expo-router';
import { useState } from 'react';
import { Button } from '@/components/ui/bmw/button';
import { StepIndicator } from '@/components/ui/bmw/feedback';
import { Stack } from '@/components/ui/bmw/layout';
import { RadioGroup } from '@/components/ui/bmw/radio';
import { FormScreen } from '@/components/ui/bmw/screen';
import { Heading, Text } from '@/components/ui/bmw/text';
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
    {showError ? <Text accessibilityRole="alert" accessibilityLiveRegion="polite">Choose a role to continue.</Text> : null}
    <Button accessibilityLabel="Continue to contact details" onPress={continueOnboarding}>Continue</Button>
    <Button variant="outline" onPress={() => { setRole(selectedRole ?? 'buyer'); router.push('/onboarding/details'); }}>Continue with mock data</Button>
  </Stack></FormScreen>;
}
