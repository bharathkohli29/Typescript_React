import { describe, it, expect } from 'vitest';
import { ValidationUtility } from '../../src/utilities/validation';

describe('Vitest Suite: ValidationUtility', () => {
  it('should validate valid emails', () => {
    expect(ValidationUtility.isValidEmail('dev@react.org')).toBe(true);
  });

  it('should reject invalid emails', () => {
    expect(ValidationUtility.isValidEmail('invalid')).toBe(false);
  });

  it('should check positive numbers', () => {
    expect(ValidationUtility.isPositive(42)).toBe(true);
    expect(ValidationUtility.isPositive(-10)).toBe(false);
  });
});
