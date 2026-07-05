/**
 * Format a whole-ruble price for display, e.g. 12990 → "12 990 ₽".
 * Products imported from 1C have no price yet (0) → shown as «Цена по запросу».
 */
export function formatPrice(rubles: number): string {
  if (!rubles) return "Цена по запросу";
  return `${new Intl.NumberFormat("ru-RU").format(rubles)} ₽`;
}

/** Russian plural: pluralize(5, "товар", "товара", "товаров") → "товаров". */
export function pluralize(n: number, one: string, few: string, many: string): string {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return few;
  return many;
}
