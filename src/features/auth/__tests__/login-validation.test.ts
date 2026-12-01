import { validateLogin } from '../login-validation';

describe('validateLogin', () => {
  it('trims email before checking and returns normalized email', () => {
    expect(validateLogin('  buyer@example.com  ', 'password')).toEqual({
      email: 'buyer@example.com',
      errors: {},
    });
  });

  it('requires a valid email and a non-empty password', () => {
    expect(validateLogin('   ', '')).toEqual({
      email: '',
      errors: {
        email: 'Enter your email address.',
        password: 'Enter your password.',
      },
    });
    expect(validateLogin('buyer-at-example.com', 'x').errors.email).toBe(
      'Enter a valid email address.',
    );
  });

  it('does not trim or change password input', () => {
    expect(validateLogin('buyer@example.com', '  pass  ')).toEqual({
      email: 'buyer@example.com',
      errors: {},
    });
    expect(validateLogin('buyer@example.com', ' ').errors.password).toBeUndefined();
  });
});
