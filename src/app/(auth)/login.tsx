import { useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Link, router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Box } from '@/components/ui/box';
import { Button, ButtonText } from '@/components/ui/button';
import {
  FormControl,
  FormControlError,
  FormControlErrorText,
  FormControlLabel,
  FormControlLabelText,
} from '@/components/ui/form-control';
import { Heading } from '@/components/ui/heading';
import {
  EyeIcon,
  EyeOffIcon,
  Icon,
  LockIcon,
  MailIcon,
} from '@/components/ui/icon';
import { Input, InputField, InputIcon, InputSlot } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { theme } from '@/constants/theme';
import { validateLogin } from '@/features/auth/login-validation';
import { useDemoSession } from '@/features/auth/session';
import type { LoginErrors } from '@/features/auth/login-validation';

type TextInputHandle = { focus: () => void; isFocused: () => boolean };

export default function LoginScreen() {
  const { startDemoSession } = useDemoSession();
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

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: theme.background }}
      edges={['top', 'bottom']}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
        >
          <Box className="w-full max-w-md self-center px-6 py-8">
            <VStack space="2xl">
              <VStack space="sm">
                <Text
                  style={{ color: theme.primary, fontFamily: theme.font.semibold }}
                  size="lg"
                >
                  CarMatch
                </Text>
                <Heading
                  size="2xl"
                  style={{ color: theme.text, fontFamily: theme.font.semibold }}
                >
                  Welcome back
                </Heading>
                <Text style={{ color: theme.muted }} className="leading-6">
                  Sign in to continue finding the right car for you.
                </Text>
              </VStack>

              <VStack space="lg">
                <FormControl isInvalid={Boolean(errors.email)}>
                  <FormControlLabel>
                    <FormControlLabelText>Email</FormControlLabelText>
                  </FormControlLabel>
                  <Input
                    className={`min-h-12 rounded-xl border-0 bg-input px-3 shadow-none focus:border-0 web:focus-visible:ring-2 ${errors.email ? 'bg-destructive/10' : ''}`}
                    isInvalid={Boolean(errors.email)}
                  >
                    <InputIcon as={MailIcon} />
                    <InputField
                      ref={node => {
                        emailRef.current = node as unknown as TextInputHandle | null;
                      }}
                      value={email}
                      onChangeText={updateEmail}
                      onBlur={() => {
                        const error = validateLogin(email, password).errors.email;
                        if (error) setErrors(current => ({ ...current, email: error }));
                      }}
                      placeholder="you@example.com"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoCorrect={false}
                      autoComplete="email"
                      textContentType="emailAddress"
                      returnKeyType="next"
                      onSubmitEditing={() => passwordRef.current?.focus()}
                      accessibilityLabel="Email"
                      aria-label="Email"
                      accessibilityHint={errors.email}
                      className="text-base"
                    />
                  </Input>
                  {errors.email ? (
                    <FormControlError>
                      <FormControlErrorText accessibilityLiveRegion="polite">{errors.email}</FormControlErrorText>
                    </FormControlError>
                  ) : null}
                </FormControl>

                <FormControl isInvalid={Boolean(errors.password)}>
                  <FormControlLabel>
                    <FormControlLabelText>Password</FormControlLabelText>
                  </FormControlLabel>
                  <Input
                    className={`min-h-12 rounded-xl border-0 bg-input px-3 shadow-none focus:border-0 web:focus-visible:ring-2 ${errors.password ? 'bg-destructive/10' : ''}`}
                    isInvalid={Boolean(errors.password)}
                  >
                    <InputIcon as={LockIcon} />
                    <InputField
                      ref={node => {
                        passwordRef.current = node as unknown as TextInputHandle | null;
                      }}
                      value={password}
                      onChangeText={updatePassword}
                      onFocus={() => {
                        passwordFocusedOnToggle.current = true;
                      }}
                      onBlur={() => {
                        if (!passwordTogglePressed.current) passwordFocusedOnToggle.current = false;
                        if (!password) setErrors(current => ({ ...current, password: 'Enter your password.' }));
                      }}
                      placeholder="Enter your password"
                      secureTextEntry={!passwordVisible}
                      autoCapitalize="none"
                      autoCorrect={false}
                      autoComplete="current-password"
                      textContentType="password"
                      returnKeyType="done"
                      onSubmitEditing={submit}
                      accessibilityLabel="Password"
                      aria-label="Password"
                      accessibilityHint={errors.password}
                      className="text-base"
                    />
                    <InputSlot
                      className="h-12 min-w-12"
                      accessibilityRole="button"
                      accessibilityLabel={passwordVisible ? 'Hide password' : 'Show password'}
                      onFocus={() => {
                        passwordFocusedOnToggle.current = true;
                      }}
                      onPressIn={() => {
                        if (passwordRef.current?.isFocused()) {
                          passwordTogglePressed.current = true;
                          passwordFocusedOnToggle.current = true;
                        }
                      }}
                      onPress={togglePasswordVisibility}
                    >
                      <Icon
                        as={passwordVisible ? EyeOffIcon : EyeIcon}
                        size="md"
                        color={theme.muted}
                      />
                    </InputSlot>
                  </Input>
                  {errors.password ? (
                    <FormControlError>
                      <FormControlErrorText accessibilityLiveRegion="polite">
                        {errors.password}
                      </FormControlErrorText>
                    </FormControlError>
                  ) : null}
                </FormControl>

                <Button
                  className="min-h-12 rounded-xl shadow-none"
                  onPress={submit}
                  accessibilityLabel="Log in"
                >
                  <ButtonText style={{ fontFamily: theme.font.semibold }} size="default">
                    Log in
                  </ButtonText>
                </Button>
              </VStack>

              <VStack space="md" className="items-center">
                <Text style={{ color: theme.muted }}>
                  New to CarMatch?{' '}
                  <Link
                    href="/signup"
                    accessibilityRole="link"
                    style={{ color: theme.primary, fontFamily: theme.font.semibold }}
                  >
                    Sign up
                  </Link>
                </Text>
                <Text className="text-center leading-5" style={{ color: theme.muted }} size="sm">
                  Demo sign-in only. No account or password is saved.
                </Text>
              </VStack>
            </VStack>
          </Box>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
