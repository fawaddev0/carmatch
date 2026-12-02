export type ContactValidationErrors = {
  phone?: string;
  address?: string;
  province?: string;
  city?: string;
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
  return Boolean(errors.phone || errors.address || errors.province || errors.city);
}

export function normalizePakistanPhone(value: string): string | null {
  if (!/^[0-9\s().-]+$/.test(value.trim())) return null;
  const digits = value.replace(/\D/g, '').replace(/^0/, '');
  return digits.length >= 9 && digits.length <= 10 ? `+92${digits}` : null;
}

export function validatePakistanContact(phone: string, province: string, city: string, address: string): ContactValidationErrors {
  return {
    phone: normalizePakistanPhone(phone) ? undefined : 'Enter a valid phone number.',
    province: province ? undefined : 'Select a province.',
    city: city.trim() ? undefined : 'Select or enter a city.',
    address: address.trim() ? undefined : 'Enter your address.',
  };
}
