import { router } from 'expo-router';
import { useRef, useState, type ComponentRef, type Ref } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, ButtonText } from '@/components/ui/button';
import {
  FormControl,
  FormControlError,
  FormControlErrorText,
  FormControlHelper,
  FormControlHelperText,
  FormControlLabel,
  FormControlLabelText,
} from '@/components/ui/form-control';
import { Heading } from '@/components/ui/heading';
import { Input, InputField } from '@/components/ui/input';
import { Pressable } from '@/components/ui/pressable';
import { Textarea, TextareaInput } from '@/components/ui/textarea';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { useDemoSession } from '@/features/auth/session';
import {
  hasContactValidationErrors,
  normalizeInternationalPhone,
  validateContactDetails,
  type ContactValidationErrors,
} from '@/features/onboarding/validation';

export default function ContactDetailsScreen() {
  const { session, setContactDraft, completeOnboarding } = useDemoSession();
  const [phone, setPhone] = useState(session.contactDraft.phone);
  const [address, setAddress] = useState(session.contactDraft.address);
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [showErrors, setShowErrors] = useState(false);
  const phoneRef = useRef<ComponentRef<typeof InputField> & { focus: () => void }>(null);
  const addressRef = useRef<ComponentRef<typeof TextareaInput> & { focus: () => void }>(null);

  const updatePhone = (value: string) => {
    setPhone(value);
    const nextDraft = { phone: value, address };
    setContactDraft(nextDraft);
    if (showErrors) setErrors(validateContactDetails(value, address));
  };

  const updateAddress = (value: string) => {
    setAddress(value);
    const nextDraft = { phone, address: value };
    setContactDraft(nextDraft);
    if (showErrors) setErrors(validateContactDetails(phone, value));
  };

  const validateOnBlur = (field: keyof ContactValidationErrors) => {
    setShowErrors(true);
    const nextErrors = validateContactDetails(phone, address);
    setErrors(nextErrors);
    return nextErrors[field];
  };

  const finishSetup = () => {
    const nextErrors = validateContactDetails(phone, address);
    setErrors(nextErrors);
    setShowErrors(true);
    if (hasContactValidationErrors(nextErrors)) {
      if (nextErrors.phone) phoneRef.current?.focus();
      else addressRef.current?.focus();
      return;
    }

    const details = {
      phone: normalizeInternationalPhone(phone) ?? '',
      address: address.trim(),
    };
    setContactDraft(details);
    completeOnboarding(details);
    router.replace('/');
  };

  const goBack = () => {
    setContactDraft({ phone, address });
    router.replace('/onboarding/role');
  };

  const phoneError = showErrors ? errors.phone : undefined;
  const addressError = showErrors ? errors.address : undefined;

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top', 'bottom']}>
      <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          className="flex-1"
          contentContainerClassName="flex-grow justify-center px-4 py-6 web:mx-auto web:w-full web:max-w-[440px]"
          keyboardShouldPersistTaps="handled"
        >
          <VStack space="xl">
            <Pressable
              onPress={goBack}
              accessibilityRole="button"
              accessibilityLabel="Back to role selection"
              className="min-h-12 self-start justify-center rounded-md px-2 web:focus-visible:ring-2 web:focus-visible:ring-primary"
            >
              <Text className="text-base font-semibold text-primary">Back</Text>
            </Pressable>

            <VStack space="sm">
              <Text className="text-sm font-medium text-primary">Step 2 of 2</Text>
              <Heading size="2xl" className="text-foreground">Add your contact details</Heading>
              <Text className="text-base text-muted-foreground">Share a way to reach you about your car request or offer.</Text>
            </VStack>

            <VStack space="lg">
              <FormControl isInvalid={Boolean(phoneError)}>
                <FormControlLabel>
                  <FormControlLabelText>Phone number</FormControlLabelText>
                </FormControlLabel>
                <Input className="min-h-12 rounded-md border-0 bg-input shadow-none">
                  <InputField
                    ref={phoneRef as unknown as Ref<ComponentRef<typeof InputField>>}
                    value={phone}
                    onChangeText={updatePhone}
                    onBlur={() => validateOnBlur('phone')}
                    accessibilityLabel="Phone number"
                      aria-label="Phone number"
                    placeholder="+92 300 1234567"
                    keyboardType="phone-pad"
                    textContentType="telephoneNumber"
                    autoComplete="tel"
                    returnKeyType="next"
                    onSubmitEditing={() => addressRef.current?.focus()}
                    className="text-base"
                    accessibilityHint="Include your country code, for example plus 92."
                  />
                </Input>
                {phoneError ? (
                  <FormControlError>
                    <FormControlErrorText accessibilityRole="alert" accessibilityLiveRegion="polite">{phoneError}</FormControlErrorText>
                  </FormControlError>
                ) : null}
              </FormControl>

              <FormControl isInvalid={Boolean(addressError)}>
                <FormControlLabel>
                  <FormControlLabelText>Address</FormControlLabelText>
                </FormControlLabel>
                <Textarea className="rounded-md border-0 bg-input shadow-none data-[focus=true]:web:ring-2 data-[focus=true]:web:ring-primary">
                  <TextareaInput
                    ref={addressRef as unknown as Ref<ComponentRef<typeof TextareaInput>>}
                    value={address}
                    onChangeText={updateAddress}
                    onBlur={() => validateOnBlur('address')}
                    accessibilityLabel="Address"
                      aria-label="Address"
                    placeholder="Street, city, country"
                    autoComplete="street-address"
                    multiline
                    blurOnSubmit
                    returnKeyType="done"
                    className="text-base"
                  />
                </Textarea>
                <FormControlHelper>
                  <FormControlHelperText>Include your country, city, and street. We don’t verify addresses.</FormControlHelperText>
                </FormControlHelper>
                {addressError ? (
                  <FormControlError>
                    <FormControlErrorText accessibilityRole="alert" accessibilityLiveRegion="polite">{addressError}</FormControlErrorText>
                  </FormControlError>
                ) : null}
              </FormControl>
            </VStack>

            <Button size="lg" className="min-h-12 w-full" onPress={finishSetup} accessibilityLabel="Finish onboarding">
              <ButtonText>Finish setup</ButtonText>
            </Button>
          </VStack>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
