import {
  hasContactValidationErrors,
  normalizeInternationalPhone,
  validateContactDetails,
} from './validation';

describe('normalizeInternationalPhone', () => {
  it('removes common separators and returns a plus-prefixed international number', () => {
    expect(normalizeInternationalPhone('+92 (300) 123-4567')).toBe('+923001234567');
  });

  it('rejects numbers without a country code or with an invalid digit length', () => {
    expect(normalizeInternationalPhone('300 123 4567')).toBeNull();
    expect(normalizeInternationalPhone('+1234567')).toBeNull();
    expect(normalizeInternationalPhone('+1234567890123456')).toBeNull();
  });

  it('rejects unsupported characters and misplaced plus signs', () => {
    expect(normalizeInternationalPhone('+92 300 ABC1234')).toBeNull();
    expect(normalizeInternationalPhone('92 +300 1234567')).toBeNull();
  });
});

describe('validateContactDetails', () => {
  it('accepts a complete international phone and trims address edges on save', () => {
    const errors = validateContactDetails('+1 415 555 0132', '  1 Market St, San Francisco, USA  ');

    expect(errors).toEqual({});
    expect(hasContactValidationErrors(errors)).toBe(false);
  });

  it('requires phone and address', () => {
    const errors = validateContactDetails('', '   ');

    expect(errors.phone).toMatch(/international phone number/);
    expect(errors.address).toMatch(/country, city, and street/);
    expect(hasContactValidationErrors(errors)).toBe(true);
  });
});
