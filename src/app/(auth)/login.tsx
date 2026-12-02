import { useRef, useState } from 'react';
import { type TextInputInstance } from 'react-native';
import { router } from 'expo-router';
import { Button, IconButton, TextLink } from '@/components/ui/bmw/button';
import { Icon } from '@/components/ui/bmw/icon';
import { FormField, Input } from '@/components/ui/bmw/input';
import { Stack } from '@/components/ui/bmw/layout';
import { FormScreen } from '@/components/ui/bmw/screen';
import { Heading, Text } from '@/components/ui/bmw/text';
import { colors } from '@/constants/design-tokens';
import { mockAccounts } from '@/features/auth/mock-accounts';
import { validateLogin } from '@/features/auth/login-validation';
import { useDemoSession } from '@/features/auth/session';
import type { LoginErrors } from '@/features/auth/login-validation';
type TextInputHandle = TextInputInstance;

export default function LoginScreen() {
  const { startDemoSession, startMockSession } = useDemoSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<LoginErrors>({});
  const [passwordVisible, setPasswordVisible] = useState(false);
  const emailRef = useRef<TextInputHandle | null>(null);
  const passwordRef = useRef<TextInputHandle | null>(null);
  const passwordFocusedOnToggle = useRef(false);
  const passwordTogglePressed = useRef(false);

  function submit() {
    const result = validateLogin(email, password);
    setErrors(result.errors);
    if (result.errors.email) {
      emailRef.current?.focus();
      return;
    }
    if (result.errors.password) {
      passwordRef.current?.focus();
      return;
    }

    startDemoSession({ email: result.email, fullName: null });
    router.replace('/onboarding/role');
  }

  function updateEmail(value: string) {
    setEmail(value);
    if (errors.email) {
      setErrors(current => ({
        ...current,
        email: validateLogin(value, password).errors.email,
      }));
    }
  }

  function updatePassword(value: string) {
    setPassword(value);
    if (errors.password) {
      setErrors(current => ({
        ...current,
        password: value.length === 0 ? 'Enter your password.' : undefined,
      }));
    }
  }

  function togglePasswordVisibility() {
    setPasswordVisible(current => !current);
    if (passwordFocusedOnToggle.current) {
      requestAnimationFrame(() => {
        passwordRef.current?.focus();
        passwordTogglePressed.current = false;
      });
    }
  }

  return <FormScreen><Stack space="xl" style={{ width: '100%', maxWidth: 440, alignSelf: 'center' }}>
    <Stack space="xs"><Text style={{ color: colors.onDark }}>CarMatch</Text><Heading>Welcome back</Heading></Stack>
    <Stack space="lg">
      <FormField label="Email" error={errors.email}><Input ref={emailRef} value={email} onChangeText={updateEmail} onBlur={() => { const error = validateLogin(email, password).errors.email; if (error) setErrors(current => ({ ...current, email: error })); }} invalid={Boolean(errors.email)} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} autoComplete="email" textContentType="emailAddress" returnKeyType="next" onSubmitEditing={() => passwordRef.current?.focus()} accessibilityLabel="Email" accessibilityHint={errors.email} /></FormField>
      <FormField label="Password" error={errors.password}><Input ref={passwordRef} value={password} onChangeText={updatePassword} onFocus={() => { passwordFocusedOnToggle.current = true; }} onBlur={() => { if (!passwordTogglePressed.current) passwordFocusedOnToggle.current = false; if (!password) setErrors(current => ({ ...current, password: 'Enter your password.' })); }} invalid={Boolean(errors.password)} placeholder="Enter your password" secureTextEntry={!passwordVisible} autoCapitalize="none" autoCorrect={false} autoComplete="current-password" textContentType="password" returnKeyType="done" onSubmitEditing={submit} accessibilityLabel="Password" accessibilityHint={errors.password} trailing={<IconButton accessibilityLabel={passwordVisible ? 'Hide password' : 'Show password'} onPressIn={() => { if (passwordRef.current?.isFocused()) { passwordTogglePressed.current = true; passwordFocusedOnToggle.current = true; } }} onPress={togglePasswordVisibility}><Icon name={passwordVisible ? 'eyeOff' : 'eye'} /></IconButton>} /></FormField>
      <Button variant="primary" onPress={submit}>Log in</Button>
      {mockAccounts.map(account => <Button key={account.identity.id} variant="outline" onPress={() => { startMockSession(account); router.replace('/'); }}>{account.label}</Button>)}
    </Stack><Stack horizontal space="xs" style={{ alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}><Text>{"Don't have an account?"}</Text><TextLink href="/signup">Sign up</TextLink></Stack>
  </Stack></FormScreen>;
}
