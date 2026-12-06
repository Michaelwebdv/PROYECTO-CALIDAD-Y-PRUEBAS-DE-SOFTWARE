export function getShippingCost(subtotal: number): number {
  return subtotal === 0 || subtotal >= 250 ? 0 : 15;
}
