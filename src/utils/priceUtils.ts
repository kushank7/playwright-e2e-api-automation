/**
 * Parses a currency string such as "$29.99", "Item total: $39.98", or "Tax: $3.20"
 * into a floating-point number rounded to two decimal places.
 */
export function parsePrice(raw: string): number {
  const match = raw.match(/\d+(?:\.\d{1,2})?/);
  if (!match) {
    throw new Error(`Unable to parse numeric price from value: "${raw}"`);
  }
  return Number(parseFloat(match[0]).toFixed(2));
}

/**
 * Rounds currency calculations consistently to two decimals.
 */
export function roundCurrency(value: number): number {
  return Number(value.toFixed(2));
}
