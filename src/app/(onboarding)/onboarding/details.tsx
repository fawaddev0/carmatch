import { router } from 'expo-router';
import { useRef, useState, type ComponentRef, type Ref } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import { FormControl, FormControlError, FormControlErrorText, FormControlLabel, FormControlLabelText } from '@/components/ui/form-control';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { Input, InputField } from '@/components/ui/input';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { useDemoSession } from '@/features/auth/session';
import type { ContactDetails } from '@/features/auth/session-state';
import { citiesByProvince, provinces, type Province } from '@/features/onboarding/locations';
import { hasContactValidationErrors, normalizePakistanPhone, validatePakistanContact, type ContactValidationErrors } from '@/features/onboarding/validation';

export default function ContactDetailsScreen() {
  const { session, setContactDraft, completeOnboarding } = useDemoSession();
  const [draft, setDraft] = useState<ContactDetails>(() => ({ ...session.contactDraft, phone: session.contactDraft.phone.replace(/^\+92/, '') }));
  const [open, setOpen] = useState<'province' | 'city' | null>(null);
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [showErrors, setShowErrors] = useState(false);
  const phoneRef = useRef<ComponentRef<typeof InputField> & { focus: () => void }>(null);
  const addressRef = useRef<ComponentRef<typeof InputField> & { focus: () => void }>(null);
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

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top', 'bottom']}>
      <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView className="flex-1" contentContainerClassName="flex-grow justify-center px-4 py-6 web:mx-auto web:w-full web:max-w-[440px]" keyboardShouldPersistTaps="handled">
          <VStack space="xl">
            <Pressable onPress={() => { setContactDraft(draft); router.replace('/onboarding/role'); }} accessibilityRole="button" accessibilityLabel="Back to role selection" className="min-h-12 self-start justify-center rounded-md px-2 web:focus-visible:ring-2 web:focus-visible:ring-primary">
              <Text className="text-base font-semibold text-primary">Back</Text>
            </Pressable>
            <VStack space="sm">
              <HStack space="sm" accessibilityLabel="Setup progress: step 2 of 2" aria-label="Setup progress: step 2 of 2" role="progressbar" aria-valuemin={1} aria-valuemax={2} aria-valuenow={2} accessibilityRole="progressbar" accessibilityValue={{ min: 1, max: 2, now: 2 }}>
                <Box className="h-2 flex-1 rounded-full bg-primary" /><Box className="h-2 flex-1 rounded-full bg-primary" />
              </HStack>
              <Heading size="2xl" className="text-foreground">Add your contact details</Heading>
              <Text className="text-base text-muted-foreground">Share a way to reach you about your car request or offer.</Text>
            </VStack>
            <VStack space="lg">
              <HStack space="sm" className="items-start">
                <FormControl className="w-24">
                  <Input className="min-h-[72px] rounded-md border-0 bg-input px-3 shadow-none">
                    <VStack className="flex-1 py-2">
                      <FormControlLabel><FormControlLabelText className="text-sm font-normal text-muted-foreground">Code</FormControlLabelText></FormControlLabel>
                      <InputField value="+92" editable={false} accessibilityLabel="Country code, plus 92" aria-label="Country code" className="h-auto min-h-0 py-0 text-base" />
                    </VStack>
                  </Input>
                </FormControl>
                <FormControl isInvalid={Boolean(errors.phone)} className="flex-1">
                  <Input className="min-h-[72px] rounded-md border-0 bg-input px-3 shadow-none">
                    <VStack className="flex-1 py-2">
                      <FormControlLabel><FormControlLabelText className="text-sm font-normal text-muted-foreground">Phone number</FormControlLabelText></FormControlLabel>
                      <InputField ref={phoneRef as unknown as Ref<ComponentRef<typeof InputField>>} value={draft.phone} onChangeText={phone => update({ ...draft, phone })} onBlur={validate} accessibilityLabel="Phone number" aria-label="Phone number" placeholder="300 1234567" keyboardType="phone-pad" autoComplete="tel-national" returnKeyType="next" className="h-auto min-h-0 py-0 text-base" />
                    </VStack>
                  </Input>
                  {errors.phone ? <FormControlError><FormControlErrorText accessibilityRole="alert" accessibilityLiveRegion="polite">{errors.phone}</FormControlErrorText></FormControlError> : null}
                </FormControl>
              </HStack>
              <FormControl isInvalid={Boolean(errors.province)}>
                <Pressable onPress={() => setOpen(open === 'province' ? null : 'province')} accessibilityRole="button" accessibilityLabel={`Province: ${draft.province || 'Select province'}`} accessibilityState={{ expanded: open === 'province' }} className="min-h-[72px] justify-center rounded-md bg-input px-3 py-2 web:focus-visible:ring-2 web:focus-visible:ring-primary">
                  <Text className="text-sm text-muted-foreground">Province</Text><Text className="text-base text-foreground">{draft.province || 'Select province'}</Text>
                </Pressable>
                {open === 'province' ? <VStack className="rounded-md bg-white p-2">{provinces.map(item => <Pressable key={item} accessibilityRole="button" accessibilityLabel={item} className="min-h-12 justify-center px-3" onPress={() => { update({ ...draft, province: item, city: '', otherCity: '' }); setOpen(null); }}><Text>{item}</Text></Pressable>)}</VStack> : null}
                {errors.province ? <FormControlError><FormControlErrorText accessibilityRole="alert">{errors.province}</FormControlErrorText></FormControlError> : null}
              </FormControl>
              <FormControl isInvalid={Boolean(errors.city)}>
                <Pressable onPress={() => province && setOpen(open === 'city' ? null : 'city')} accessibilityRole="button" accessibilityLabel={`City: ${draft.city || 'Select city'}`} accessibilityState={{ expanded: open === 'city', disabled: !province }} disabled={!province} className="min-h-[72px] justify-center rounded-md bg-input px-3 py-2 web:focus-visible:ring-2 web:focus-visible:ring-primary">
                  <Text className="text-sm text-muted-foreground">City</Text><Text className="text-base text-foreground">{draft.city || (province ? 'Select city' : 'Select a province first')}</Text>
                </Pressable>
                {open === 'city' && province ? <VStack className="rounded-md bg-white p-2">{[...citiesByProvince[province as Province], 'Other'].map(item => <Pressable key={item} accessibilityRole="button" accessibilityLabel={item} className="min-h-12 justify-center px-3" onPress={() => { update({ ...draft, city: item, otherCity: '' }); setOpen(null); }}><Text>{item}</Text></Pressable>)}</VStack> : null}
                {errors.city ? <FormControlError><FormControlErrorText accessibilityRole="alert">{errors.city}</FormControlErrorText></FormControlError> : null}
              </FormControl>
              {draft.city === 'Other' ? <FormControl><Input className="min-h-[72px] rounded-md border-0 bg-input px-3 shadow-none"><VStack className="flex-1 py-2"><FormControlLabel><FormControlLabelText className="text-sm font-normal text-muted-foreground">City name</FormControlLabelText></FormControlLabel><InputField accessibilityLabel="City name" aria-label="City name" value={draft.otherCity ?? ''} onChangeText={otherCity => update({ ...draft, otherCity })} onBlur={validate} placeholder="Enter your city" className="h-auto min-h-0 py-0 text-base" /></VStack></Input></FormControl> : null}
              <FormControl isInvalid={Boolean(errors.address)}>
                <Input className="min-h-[72px] rounded-md border-0 bg-input px-3 shadow-none"><VStack className="flex-1 py-2"><FormControlLabel><FormControlLabelText className="text-sm font-normal text-muted-foreground">Address</FormControlLabelText></FormControlLabel><InputField ref={addressRef as unknown as Ref<ComponentRef<typeof InputField>>} value={draft.address} onChangeText={address => update({ ...draft, address })} onBlur={validate} accessibilityLabel="Address" aria-label="Address" placeholder="Street address" autoComplete="street-address" returnKeyType="done" onSubmitEditing={finish} className="h-auto min-h-0 py-0 text-base" /></VStack></Input>
                {errors.address ? <FormControlError><FormControlErrorText accessibilityRole="alert" accessibilityLiveRegion="polite">{errors.address}</FormControlErrorText></FormControlError> : null}
              </FormControl>
            </VStack>
            <Button size="lg" className="min-h-12 w-full" onPress={finish} accessibilityLabel="Finish onboarding"><ButtonText>Finish setup</ButtonText></Button>
          </VStack>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
