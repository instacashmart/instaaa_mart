import { OTHER_BRAND } from "../../data/sellBrands";
import {
  SELL_CATALOG,
  findModel,
  variantOptions,
} from "../../data/sellCatalog";

// The catalog model at this brand/index, or null.
const modelAt = (A, e, t) =>
  t == null ? null : SELL_CATALOG[A]?.models[e]?.[t] || null;

const defaultVariants = (A, model) => ({
  storage: variantOptions(A, model)?.storage?.def ?? null,
  ram: variantOptions(A, model)?.ram?.def ?? null,
});

export const initialSelection = (A, e, t = null) => {
  const brand = e || SELL_CATALOG[A].brands[0];
  return {
    category: A,
    brand,
    modelIndex: t,
    ...defaultVariants(A, modelAt(A, brand, t)),
  };
};

// Storage and RAM picked on the model page arrive as their labels ("128 GB").
function variantsFromParams(A, category, model) {
  const out = {};
  for (const key of ["storage", "ram"]) {
    const idx = variantOptions(category, model)?.[key]?.opts.indexOf(A.get(key));
    if (idx >= 0) {
      out[key] = idx;
    }
  }
  return out;
}

export function selectionFromParams(A) {
  const e = SELL_CATALOG[A.get("cat")] ? A.get("cat") : "phone";
  const t = A.get("brand");
  const quickModel = A.get("model");
  if (t === OTHER_BRAND) {
    return {
      ...initialSelection(e, OTHER_BRAND),
      ...variantsFromParams(A, e),
      otherBrand: A.get("otherBrand") || "",
      otherModel: A.get("otherModel") || "",
    };
  }
  if (t && quickModel) {
    const a = findModel(t, quickModel, A.get("cat"));
    if (a) {
      return {
        ...initialSelection(a.category, a.brand, a.index),
        ...variantsFromParams(
          A,
          a.category,
          modelAt(a.category, a.brand, a.index),
        ),
        quickModel,
      };
    }
  }
  return initialSelection(e, SELL_CATALOG[e].brands.includes(t) ? t : null);
}
