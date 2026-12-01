export type SignupValues = {
  fullName: string;
  email: string;
  password: string;
};

export type SignupErrors = Partial<Record<keyof SignupValues, string>>;

const emailPattern = /^[^\s@]+@(?:[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?\.)+[a-z]{2,63}$/i;

export function validateSignup(values: SignupValues): SignupErrors {
  const errors: SignupErrors = {};
  const fullName = values.fullName.trim();
  const email = values.email.trim();
  const passwordLength = Array.from(values.password).length;

  if (fullName.length === 0) {
    errors.fullName = 'Enter your full name.';
  }
  if (!emailPattern.test(email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (passwordLength < 8 || passwordLength > 128) {
    errors.password = 'Use 8 to 128 characters.';
  }

  return errors;
}
