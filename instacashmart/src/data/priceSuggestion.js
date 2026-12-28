import { QUOTE_BONUS, SELL_CATALOG } from "./sellCatalog";

// Suggests a price for a phone that has none, from the two nearest phones of the
// same line that do: "Vivo V28" from "Vivo V27" and "Vivo V29". Existing prices are
// only read. Tested on 552 priced phones (28 Dec 2026): typical error 10%, but 9% of
// suggestions were over 25% too high, so an admin must always confirm the price.
const MAX_GAP = 2; // Neighbours further apart than this say too little.

const parse = (name) => {
  const clean = String(name)
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/\+/g, " plus")
    .replace(/\b(5g|4g|samsung|apple|google|xiaomi|mi)\b/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  const number = clean.match(/\d+/)?.[0];
  return number && { number: Number(number), line: clean.replace(/\d+/, "#") };
};

// What customers see: listed prices already include the bonus, others get it added.
const shownPrice = (m) => (m.cashify && !m.adminId ? m.base : m.base + QUOTE_BONUS);

/** Returns { base, shown, from: [older, newer] } or null when there is no good match. */
export function suggestPhonePrice(brand, name) {
  const target = parse(name);
  if (!target) {
    return null;
  }
  const line = (SELL_CATALOG.phone.models[brand] || [])
    .filter((m) => m.base > 0)
    .map((m) => ({ ...parse(m.name), name: m.name, price: shownPrice(m) }))
    .filter((m) => m.line === target.line && m.number !== target.number)
    .sort((a, b) => a.number - b.number);
  const older = line.findLast((m) => m.number < target.number);
  const newer = line.find((m) => m.number > target.number);
  if (!older || !newer) {
    return null;
  }
  const gap = Math.max(newer.price / older.price, older.price / newer.price);
  if (gap > MAX_GAP) {
    return null;
  }
  const t = (target.number - older.number) / (newer.number - older.number);
  const shown = Math.round((older.price ** (1 - t) * newer.price ** t) / 50) * 50;
  const base = shown - QUOTE_BONUS; // The site adds the bonus to prices saved by an admin.
  return base > 0 ? { base, shown, from: [older, newer] } : null;
}
