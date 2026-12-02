import { useMemo, useRef, useState } from 'react';
import { type TextInputInstance } from 'react-native';
import { router } from 'expo-router';
import { Button, IconButton, TextLink } from '@/components/ui/bmw/button';
import { Icon } from '@/components/ui/bmw/icon';
import { FormField, Input } from '@/components/ui/bmw/input';
import { Stack } from '@/components/ui/bmw/layout';
import { FormScreen } from '@/components/ui/bmw/screen';
import { Heading, Text } from '@/components/ui/bmw/text';
import { colors } from '@/constants/design-tokens';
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

  return <FormScreen><Stack space="xl" style={{ width: '100%', maxWidth: 440, alignSelf: 'center' }}>
    <Stack space="xs"><Text style={{ color: colors.onDark }}>CarMatch</Text><Heading>Create your account</Heading></Stack>
    <Stack space="lg">
      <FormField label="Full name" error={errors.fullName}><Input ref={nameRef} accessibilityLabel="Full name" autoComplete="name" autoCapitalize="words" autoCorrect={false} placeholder="e.g. Alex Morgan" returnKeyType="next" value={values.fullName} onChangeText={value => updateValue('fullName', value)} onBlur={() => setTouched(current => ({ ...current, fullName: true }))} onSubmitEditing={() => emailRef.current?.focus()} invalid={Boolean(errors.fullName)} accessibilityHint={errors.fullName} /></FormField>
      <FormField label="Email" error={errors.email}><Input ref={emailRef} accessibilityLabel="Email" autoComplete="email" autoCapitalize="none" autoCorrect={false} keyboardType="email-address" placeholder="you@example.com" returnKeyType="next" textContentType="emailAddress" value={values.email} onChangeText={value => updateValue('email', value)} onBlur={() => setTouched(current => ({ ...current, email: true }))} onSubmitEditing={() => passwordRef.current?.focus()} invalid={Boolean(errors.email)} accessibilityHint={errors.email} /></FormField>
      <FormField label="Password" error={errors.password}><Input ref={passwordRef} accessibilityLabel="Password" autoComplete="new-password" autoCapitalize="none" autoCorrect={false} placeholder="Create a password" returnKeyType="done" secureTextEntry={!showPassword} textContentType="newPassword" value={values.password} onChangeText={value => updateValue('password', value)} onBlur={() => setTouched(current => ({ ...current, password: true }))} onSubmitEditing={submit} invalid={Boolean(errors.password)} accessibilityHint={errors.password} trailing={<IconButton accessibilityLabel={showPassword ? 'Hide password' : 'Show password'} onPress={togglePasswordVisibility}><Icon name={showPassword ? 'eyeOff' : 'eye'} /></IconButton>} /></FormField>
      <Button variant="primary" onPress={submit}>Create account</Button><Button variant="outline" onPress={() => { startDemoSession({ email: 'mock@example.com', fullName: 'Mock User' }); router.replace('/onboarding/role'); }}>Continue with mock account</Button>
    </Stack><Stack horizontal space="xs" style={{ alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}><Text>Already have an account?</Text><TextLink href="/login">Log in</TextLink></Stack>
  </Stack></FormScreen>;
}
