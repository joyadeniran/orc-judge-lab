// Synthetic delivery quote for a judge-owned demo. All amounts are fictional.
export function quoteDelivery(kilometres) {
  if (!Number.isFinite(kilometres) || kilometres < 0 || kilometres > 100) throw new RangeError('Invalid distance');
  return Math.round(500 + 125 * kilometres);
}
