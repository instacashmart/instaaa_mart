import { resaleVariants, variantFactor, variantOptions } from "./sellCatalog";

export const specKey = (ram, storage) => [ram || "", storage || ""].join("|");
export function priceRecord(category, brand, model) {
  const prices = {};
  const mode = resaleVariants(category, brand, model).length ? "resale" : "standard";
  if (model.variants?.length) {
    for (const v of model.variants) prices[specKey(v.ram, v.storage)] = v.price;
  } else {
    const options = variantOptions(category, model);
    for (const [s, storage] of (options.storage?.opts || [""]).entries()) {
      for (const [r, ram] of (options.ram?.opts || [""]).entries()) {
        prices[specKey(ram, storage)] = model.cashify && !model.adminId
          ? model.base : Math.floor(model.base * variantFactor(category, s, r, model));
      }
    }
  }
  return {base: model.base, mode, prices};
}

export function pricedModel(model, book) {
  if (!book) return model;
  return {...model, book, base: book.base,
    ...(model.variants?.length && {variants: model.variants.map(v => ({
      ...v, price: book.prices[specKey(v.ram, v.storage)]
    }))})};
}

export function makeBooks(catalog, vehicles) {
  const books = {};
  for (const [category, brands] of Object.entries(catalog)) {
    const values = {};
    for (const [brand, models] of Object.entries(brands)) {
      values[brand] = Object.fromEntries(models.map(model =>
        [model.name, priceRecord(category, brand, model)]));
    }
    books[category] = {brands: values};
  }
  for (const [category, brands] of Object.entries(vehicles)) {
    const values = {};
    for (const [brand, models] of Object.entries(brands)) {
      values[brand] = Object.fromEntries(Object.entries(models).map(([name,base]) => [name,{base}]));
    }
    books[category] = {brands: values};
  }
  return books;
}
