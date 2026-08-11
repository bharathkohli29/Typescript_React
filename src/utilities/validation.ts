export class ValidationUtility {
  public static isValidEmail(email: string): boolean {
    if (!email) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  public static isPositive(val: number): boolean {
    return val > 0;
  }
}
