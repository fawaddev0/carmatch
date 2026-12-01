import { useMemo, useRef, useState, type ComponentProps } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, type TextInputInstance } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, router } from 'expo-router';
import { Button, ButtonText } from '@/components/ui/button';
import { FormControl, FormControlError, FormControlErrorText, FormControlHelper, FormControlHelperText, FormControlLabel, FormControlLabelText } from '@/components/ui/form-control';
import { EyeIcon, EyeOffIcon, Icon } from '@/components/ui/icon';
import { Heading } from '@/components/ui/heading';
import { Input, InputField, InputSlot } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { theme } from '@/constants/theme';
import { useDemoSession } from '@/features/auth/session';
import { validateSignup, type SignupErrors, type SignupValues } from '@/features/auth/signup-validation';

const initialValues: SignupValues = { fullName: '', email: '', password: '' };

export default function SignupScreen() {
  const { startDemoSession } = useDemoSession();
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState<Partial<Record<keyof SignupValues, boolean>>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const nameRef = useRef<TextInputInstance>(null);
  const emailRef = useRef<TextInputInstance>(null);
  const passwordRef = useRef<TextInputInstance>(null);

  const errors = useMemo<SignupErrors>(() => {
    const allErrors = validateSignup(values);
    return {
      fullName: submitted || touched.fullName ? allErrors.fullName : undefined,
      email: submitted || touched.email ? allErrors.email : undefined,
      password: submitted || touched.password ? allErrors.password : undefined,
    };
  }, [submitted, touched, values]);

  function updateValue(field: keyof SignupValues, value: string) {
    setValues(current => ({ ...current, [field]: value }));
  }

  function submit() {
    setSubmitted(true);
    const validationErrors = validateSignup(values);
    if (validationErrors.fullName) {
      nameRef.current?.focus();
      return;
    }
    if (validationErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (validationErrors.password) {
      passwordRef.current?.focus();
      return;
    }

    startDemoSession({ fullName: values.fullName.trim(), email: values.email.trim() });
    router.replace('/onboarding/role');
  }

  function togglePasswordVisibility() {
    setShowPassword(current => !current);
    requestAnimationFrame(() => passwordRef.current?.focus());
  }

  return (
    <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1, backgroundColor: theme.background }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ flexGrow: 1 }}
        >
          <VStack className="mx-auto w-full max-w-[440px] flex-1 px-4 py-8 sm:px-6" space="xl">
            <VStack space="xs">
              <Text style={{ color: theme.primary, fontFamily: theme.font.semibold, fontSize: 16 }}>CarMatch</Text>
              <Heading size="2xl" style={{ fontFamily: theme.font.semibold, color: theme.text }}>Create your account</Heading>
              <Text style={{ color: theme.muted, fontFamily: theme.font.regular, fontSize: 16, lineHeight: 24 }}>
                Join CarMatch to find the right connection for your next car.
              </Text>
            </VStack>

            <VStack space="lg">
              <FormControl isInvalid={Boolean(errors.fullName)}>
                <FormControlLabel>
                  <FormControlLabelText style={{ color: theme.text, fontFamily: theme.font.medium }}>Full name</FormControlLabelText>
                </FormControlLabel>
                <Input className="min-h-12 border-0 bg-input px-4 shadow-none data-[focus=true]:bg-background data-[focus=true]:shadow-sm data-[focus=true]:web:ring-2 data-[focus=true]:web:ring-ring/50" isInvalid={Boolean(errors.fullName)}>
                  <InputField
                    ref={nameRef as unknown as ComponentProps<typeof InputField>['ref']}
                    accessibilityLabel="Full name"
                      aria-label="Full name"
                    autoComplete="name"
                    autoCapitalize="words"
                    autoCorrect={false}
                    placeholder="e.g. Alex Morgan"
                    placeholderTextColor={theme.muted}
                    returnKeyType="next"
                    value={values.fullName}
                    onChangeText={value => updateValue('fullName', value)}
                    onBlur={() => setTouched(current => ({ ...current, fullName: true }))}
                    onSubmitEditing={() => emailRef.current?.focus()}
                    style={{ color: theme.text, fontFamily: theme.font.regular, fontSize: 16 }}
                  />
                </Input>
                {errors.fullName ? <SignupError message={errors.fullName} /> : null}
              </FormControl>

              <FormControl isInvalid={Boolean(errors.email)}>
                <FormControlLabel>
                  <FormControlLabelText style={{ color: theme.text, fontFamily: theme.font.medium }}>Email</FormControlLabelText>
                </FormControlLabel>
                <Input className="min-h-12 border-0 bg-input px-4 shadow-none data-[focus=true]:bg-background data-[focus=true]:shadow-sm data-[focus=true]:web:ring-2 data-[focus=true]:web:ring-ring/50" isInvalid={Boolean(errors.email)}>
                  <InputField
                    ref={emailRef as unknown as ComponentProps<typeof InputField>['ref']}
                    accessibilityLabel="Email"
                      aria-label="Email"
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect={false}
                    keyboardType="email-address"
                    placeholder="you@example.com"
                    placeholderTextColor={theme.muted}
                    returnKeyType="next"
                    textContentType="emailAddress"
                    value={values.email}
                    onChangeText={value => updateValue('email', value)}
                    onBlur={() => setTouched(current => ({ ...current, email: true }))}
                    onSubmitEditing={() => passwordRef.current?.focus()}
                    style={{ color: theme.text, fontFamily: theme.font.regular, fontSize: 16 }}
                  />
                </Input>
                {errors.email ? <SignupError message={errors.email} /> : null}
              </FormControl>

              <FormControl isInvalid={Boolean(errors.password)}>
                <FormControlLabel>
                  <FormControlLabelText style={{ color: theme.text, fontFamily: theme.font.medium }}>Password</FormControlLabelText>
                </FormControlLabel>
                <Input className="min-h-12 border-0 bg-input pl-4 pr-1 shadow-none data-[focus=true]:bg-background data-[focus=true]:shadow-sm data-[focus=true]:web:ring-2 data-[focus=true]:web:ring-ring/50" isInvalid={Boolean(errors.password)}>
                  <InputField
                    ref={passwordRef as unknown as ComponentProps<typeof InputField>['ref']}
                    accessibilityLabel="Password"
                      aria-label="Password"
                    autoComplete="new-password"
                    autoCapitalize="none"
                    autoCorrect={false}
                    placeholder="Create a password"
                    placeholderTextColor={theme.muted}
                    returnKeyType="done"
                    secureTextEntry={!showPassword}
                    textContentType="newPassword"
                    value={values.password}
                    onChangeText={value => updateValue('password', value)}
                    onBlur={() => setTouched(current => ({ ...current, password: true }))}
                    onSubmitEditing={submit}
                    style={{ color: theme.text, fontFamily: theme.font.regular, fontSize: 16 }}
                  />
                  <InputSlot
                    accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
                    accessibilityRole="button"
                    accessibilityState={{ expanded: showPassword }}
                    className="h-12 w-12 rounded-md data-[focus-visible=true]:web:ring-2 data-[focus-visible=true]:web:ring-ring/50"
                    onPress={togglePasswordVisibility}
                  >
                    <Icon as={showPassword ? EyeOffIcon : EyeIcon} className="text-muted-foreground" />
                  </InputSlot>
                </Input>
                <FormControlHelper>
                  <FormControlHelperText style={{ color: theme.muted, fontFamily: theme.font.regular, fontSize: 14 }}>
                    Use 8 to 128 characters. Any mix of characters is okay.
                  </FormControlHelperText>
                </FormControlHelper>
                {errors.password ? <SignupError message={errors.password} /> : null}
              </FormControl>

              <Button
                accessibilityRole="button"
                className="min-h-12 rounded-md bg-primary px-4 shadow-none data-[focus-visible=true]:web:ring-2 data-[focus-visible=true]:web:ring-ring/50"
                onPress={submit}
              >
                <ButtonText className="text-base" style={{ fontFamily: theme.font.semibold }}>Create account</ButtonText>
              </Button>
            </VStack>

            <VStack className="mt-auto" space="md">
              <Text accessibilityLiveRegion="polite" style={{ color: theme.muted, fontFamily: theme.font.regular, fontSize: 14, lineHeight: 20 }}>
                Demo only. No real account is created and your password is not saved.
              </Text>
              <Text style={{ color: theme.muted, fontFamily: theme.font.regular, fontSize: 16, textAlign: 'center' }}>
                Already have an account?{' '}
                <Link href="/login" accessibilityRole="link" style={{ color: theme.primary, fontFamily: theme.font.semibold }}>
                  Log in
                </Link>
              </Text>
            </VStack>
          </VStack>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function SignupError({ message }: { message: string }) {
  return (
    <FormControlError>
      <FormControlErrorText accessibilityRole="alert" accessibilityLiveRegion="polite" style={{ color: theme.error, fontFamily: theme.font.medium, fontSize: 14 }}>
        {message}
      </FormControlErrorText>
    </FormControlError>
  );
}
