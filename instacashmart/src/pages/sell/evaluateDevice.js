import { specKey } from "../../data/priceRecords";
import { ACCESSORY_BONUSES, CONDITIONS, SELL_CATALOG, resaleVariants } from "../../data/sellCatalog";
import { estimatePrice, initialOffer } from "./estimate";

// Both the estimate and pickup use the same catalog lookup. Do not trust a price
// or a pricing mode supplied by an old link for a listed phone variant.
export function evaluateDevice(params, questions) {
  const field = key => (params.get(key) || "").trim();
  const category = field("cat") || "phone";
  const brand = field("brand");
  const model = SELL_CATALOG[category]?.models[brand]?.find?.(m => m.name === field("model"));
  const variant = resaleVariants(category, brand, model).find(v =>
    v.ram === field("ram") && v.storage === field("storage"));
  const resale = !!variant;
  const legacy = Number(field("price")) || 0;
  const saved = model?.book?.prices[specKey(field("ram"), field("storage"))];
  const listed = saved ?? (variant?.price || Number(field("basePrice")) || legacy);
  const condition = CONDITIONS.find(c => c.label === field("condition"));
  const extras = field("accessories").split(", ");
  const credit = ACCESSORY_BONUSES.reduce((sum, item) =>
    sum + (extras.includes(item.label) ? item.bonus : 0), 0);
  const quote = !saved && !resale && !condition && legacy > 0 ? legacy :
    initialOffer(listed, condition?.multiplier ?? 1, params.has("accessories") ? credit : 1500, resale);
  const get = key => key === "basePrice" ? String(listed) : field(key);
  return {listed, resale, ...estimatePrice(quote, questions, get, resale)};
}
