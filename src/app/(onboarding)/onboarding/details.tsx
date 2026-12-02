import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { View, type TextInputInstance } from 'react-native';
import { Button } from '@/components/ui/bmw/button';
import { StepIndicator } from '@/components/ui/bmw/feedback';
import { FormField, Input } from '@/components/ui/bmw/input';
import { Stack } from '@/components/ui/bmw/layout';
import { FormScreen } from '@/components/ui/bmw/screen';
import { Select } from '@/components/ui/bmw/select';
import { Heading, Text } from '@/components/ui/bmw/text';
import { useDemoSession } from '@/features/auth/session';
import type { ContactDetails } from '@/features/auth/session-state';
import { citiesByProvince, provinces, type Province } from '@/features/onboarding/locations';
import { hasContactValidationErrors, normalizePakistanPhone, validatePakistanContact, type ContactValidationErrors } from '@/features/onboarding/validation';

export default function ContactDetailsScreen() {
  const { session, setContactDraft, completeOnboarding } = useDemoSession();
  const [draft, setDraft] = useState<ContactDetails>(() => ({ ...session.contactDraft, phone: session.contactDraft.phone.replace(/^\+92/, '') }));
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [showErrors, setShowErrors] = useState(false);
  const phoneRef = useRef<TextInputInstance>(null);
  const addressRef = useRef<TextInputInstance>(null);
  const province = provinces.find(item => item === draft.province);
  const city = draft.city === 'Other' ? draft.otherCity ?? '' : draft.city ?? '';

  function update(next: ContactDetails) {
    setDraft(next);
    setContactDraft(next);
    if (showErrors) setErrors(validatePakistanContact(next.phone, next.province ?? '', next.city === 'Other' ? next.otherCity ?? '' : next.city ?? '', next.address));
  }
  function validate() {
    const next = validatePakistanContact(draft.phone, draft.province ?? '', city, draft.address);
    setErrors(next);
    setShowErrors(true);
    return next;
  }
  function finish() {
    const next = validate();
    if (hasContactValidationErrors(next)) {
      if (next.phone) phoneRef.current?.focus();
      else if (next.address && !next.province && !next.city) addressRef.current?.focus();
      return;
    }
    completeOnboarding({ ...draft, phone: normalizePakistanPhone(draft.phone) ?? '', city: city.trim(), address: draft.address.trim() });
    router.replace('/');
  }

  return <FormScreen><Stack space="xl" style={{ width: '100%', maxWidth: 440, alignSelf: 'center' }}>
    <Button variant="ghost" onPress={() => { setContactDraft(draft); router.replace('/onboarding/role'); }} accessibilityLabel="Back to role selection">Back</Button>
    <Stack space="sm"><StepIndicator step={2} total={2} /><Heading>Add your contact details</Heading><Text>Share a way to reach you about your car request or offer.</Text></Stack>
    <Stack space="lg"><Stack horizontal space="sm" style={{ alignItems: 'flex-start' }}><View style={{ width: 96 }}><FormField label="Code"><Input value="+92" editable={false} accessibilityLabel="Country code, plus 92" /></FormField></View><View style={{ flex: 1 }}><FormField label="Phone number" error={errors.phone}><Input ref={phoneRef} value={draft.phone} onChangeText={phone => update({ ...draft, phone })} onBlur={validate} accessibilityLabel="Phone number" accessibilityHint={errors.phone} invalid={Boolean(errors.phone)} placeholder="300 1234567" keyboardType="phone-pad" autoComplete="tel-national" returnKeyType="next" /></FormField></View></Stack>
      <FormField label="Province" error={errors.province}><Select label="Province" value={draft.province ?? ''} onChange={value => update({ ...draft, province: value, city: '', otherCity: '' })} placeholder="Select province" invalid={Boolean(errors.province)} options={provinces.map(item => ({ label: item, value: item }))} /></FormField>
      <FormField label="City" error={errors.city}><Select label="City" value={draft.city ?? ''} onChange={value => update({ ...draft, city: value, otherCity: '' })} disabled={!province} invalid={Boolean(errors.city)} placeholder={province ? 'Select city' : 'Select a province first'} options={province ? [...citiesByProvince[province as Province], 'Other'].map(item => ({ label: item, value: item })) : []} /></FormField>
      {draft.city === 'Other' ? <FormField label="City name"><Input accessibilityLabel="City name" value={draft.otherCity ?? ''} onChangeText={otherCity => update({ ...draft, otherCity })} onBlur={validate} placeholder="Enter your city" /></FormField> : null}
      <FormField label="Address" error={errors.address}><Input ref={addressRef} value={draft.address} onChangeText={address => update({ ...draft, address })} onBlur={validate} accessibilityLabel="Address" accessibilityHint={errors.address} invalid={Boolean(errors.address)} placeholder="Street address" autoComplete="street-address" returnKeyType="done" onSubmitEditing={finish} /></FormField>
    </Stack><Button onPress={finish} accessibilityLabel="Finish onboarding">Finish setup</Button>
    <Button variant="outline" onPress={() => { completeOnboarding({ phone: '+923001234567', province: 'Sindh', city: 'Karachi', address: '123 Example Street' }); router.replace('/'); }}>Continue with mock data</Button>
  </Stack></FormScreen>;
}
