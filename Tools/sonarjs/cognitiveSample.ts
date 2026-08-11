export function evaluateRisk(amount: number, isVip: boolean): string {
  if (amount > 5000) {
    if (isVip) return 'low';
    return 'high';
  }
  return 'low';
}
