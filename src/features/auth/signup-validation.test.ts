import { validateSignup } from './signup-validation';

describe('validateSignup', () => {
  it('requires a name with non-whitespace content', () => {
    expect(validateSignup({ fullName: '', email: 'person@example.com', password: 'long-pass' }).fullName).toBeTruthy();
    expect(validateSignup({ fullName: '  \t ', email: 'person@example.com', password: 'long-pass' }).fullName).toBeTruthy();
  });

  it('accepts trimmed Unicode names, spaces, apostrophes, and hyphens', () => {
    expect(validateSignup({ fullName: '  李 O’Neil-Smith  ', email: 'person@example.com', password: 'long-pass' })).toEqual({});
  });

  it.each(['', 'person', 'person@', '@example.com', 'person @example.com', 'person@example', 'person@example..com'])('rejects malformed email %j', email => {
    expect(validateSignup({ fullName: 'A', email, password: 'long-pass' }).email).toBeTruthy();
  });

  it('accepts a valid email with surrounding whitespace', () => {
    expect(validateSignup({ fullName: 'A', email: ' person@example.com ', password: 'long-pass' })).toEqual({});
  });

  it('enforces password length from 8 through 128 Unicode code points', () => {
    expect(validateSignup({ fullName: 'A', email: 'person@example.com', password: '1234567' }).password).toBeTruthy();
    expect(validateSignup({ fullName: 'A', email: 'person@example.com', password: '12345678' }).password).toBeUndefined();
    expect(validateSignup({ fullName: 'A', email: 'person@example.com', password: '😀'.repeat(128) }).password).toBeUndefined();
    expect(validateSignup({ fullName: 'A', email: 'person@example.com', password: '😀'.repeat(129) }).password).toBeTruthy();
  });
});
