export type LoginErrors = {
  email?: string;
  password?: string;
};

export type LoginValidation = {
  email: string;
  errors: LoginErrors;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin(emailValue: string, password: string): LoginValidation {
  const email = emailValue.trim();
  const errors: LoginErrors = {};

  if (email.length === 0) {
    errors.email = 'Enter your email address.';
  } else if (!emailPattern.test(email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (password.length === 0) {
    errors.password = 'Enter your password.';
  }

  return { email, errors };
}
