export type ContactValidationErrors = {
  phone?: string;
  address?: string;
};

export function normalizeInternationalPhone(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed || !/^\+[0-9\s().-]+$/.test(trimmed)) return null;

  const digits = trimmed.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15) return null;
  return `+${digits}`;
}

export function validateContactDetails(phone: string, address: string): ContactValidationErrors {
  const errors: ContactValidationErrors = {};

  if (!normalizeInternationalPhone(phone)) {
    errors.phone = 'Enter a complete international phone number, including country code.';
  }
  if (!address.trim()) {
    errors.address = 'Enter your country, city, and street address.';
  }

  return errors;
}

export function hasContactValidationErrors(errors: ContactValidationErrors): boolean {
  return Boolean(errors.phone || errors.address);
}
