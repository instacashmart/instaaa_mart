import { SELL_CATALOG } from "./sellCatalog";
import { CATEGORY_IMAGES } from "./site";
import { store, useStoreList } from "../lib/store";
import phoneGeneric from "../assets/categories/phone-generic.svg";
import realmePhone from "../assets/models/realme-phone.png";
import oneplusPhone from "../assets/models/oneplus-phone.png";
import vivoPhone from "../assets/models/vivo-phone.png";
import motorolaPhone from "../assets/models/motorola-phone.png";
import xiaomiPhone from "../assets/models/xiaomi-phone.jpg";
import samsungPhone from "../assets/models/samsung-phone.jpg";
import googlePhone from "../assets/models/google-phone.jpg";
import oppoPhone from "../assets/models/oppo-phone.jpg";
import redmiPhone from "../assets/models/redmi-phone.jpg";
import huaweiPhone from "../assets/models/huawei-phone.jpg";
import applePhone from "../assets/models/apple-phone.png";
import lenovoPhone from "../assets/models/lenovo-phone.jpg";
import aiplusPhone from "../assets/models/aiplus-phone.png";

const BUILT_IN_MODELS = Object.fromEntries(
  Object.entries(SELL_CATALOG).map(([A, e]) => [
    A,
    Object.fromEntries(Object.entries(e.models).map(([t, r]) => [t, [...r]])),
  ]),
);

let activeAdminModels = [];

function applyAdminModels(A) {
  if (A !== activeAdminModels) {
    activeAdminModels = A;
    for (const [e, t] of Object.entries(SELL_CATALOG)) {
      for (const r of Object.keys(t.models)) {
        t.models[r] = [...(BUILT_IN_MODELS[e][r] || [])];
      }
    }
    for (const e of A) {
      const t = SELL_CATALOG[e.category];
      if (!t || !e.name) {
        continue;
      }
      const r = t.models[e.brand] || (t.models[e.brand] = []);
      const a = {
        name: e.name,
        series: e.series || "",
        base: Number(e.base) || 0,
        adminId: e.id,
      };
      const n = r.findIndex(
        (i) => i.name.toLowerCase() === e.name.toLowerCase(),
      );
      if (n >= 0) {
        r[n] = {
          ...r[n],
          ...a,
        };
      } else {
        r.unshift(a);
      }
    }
  }
}

applyAdminModels(store.list("sellModels"));

export function useAdminModels() {
  const A = useStoreList("sellModels");
  applyAdminModels(A);
  return A;
}

const adminModelImage = (A, e, brand) => {
  const t = String(e || "").toLowerCase();
  return activeAdminModels.find(
    (a) =>
      a.category === A &&
      (!brand || a.brand === brand) &&
      a.image &&
      a.name.toLowerCase() === t,
  )?.image;
};

export const builtInModels = (A, e) => BUILT_IN_MODELS[A]?.[e] || [];

// "+" becomes "plus" so "Note 13 Pro" and "Note 13 Pro+" get separate images.
const imageSlug = (A) =>
  String(A)
    .toLowerCase()
    .replace(/\+/g, " plus")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Cut-out PNG/WebP images (scripts/phone-images.py) sort after .jpg, so they replace an older photo of the same model.
const MODEL_IMAGES = Object.fromEntries(
  Object.entries(
    import.meta.glob("../assets/models/*.{jpg,png,webp}", {
      eager: true,
      import: "default",
    }),
  )
    .sort(([a], [b]) => b.endsWith(".jpg") - a.endsWith(".jpg"))
    .map(([A, e]) => [
      A.split("/")
        .pop()
        .replace(/\.[^.]+$/, "")
        .toLowerCase(),
      e,
    ]),
);

const ownImage = (A, e, brand) =>
  adminModelImage(A, e, brand) || MODEL_IMAGES[imageSlug(e)];

// Family of a model: its tagged series, else its name up to the first number ("Samsung Galaxy A").
const familyOf = (m) => m.series || m.name.replace(/\s*\d.*$/, "");

// A real photo of a sibling phone, from the same series or (sameSeries false) any model of the same brand.
function relatedPhoto(A, e, sameSeries, brand) {
  for (const [modelBrand, list] of Object.entries(
    SELL_CATALOG[A]?.models || {},
  )) {
    if (brand && modelBrand !== brand) {
      continue;
    }
    const m = list.find((x) => x.name === e);
    if (!m) {
      continue;
    }
    const pool = sameSeries
      ? list.filter((x) => familyOf(x) === familyOf(m))
      : list;
    const sibling = pool.find(
      (x) => x !== m && ownImage(A, x.name, modelBrand),
    );
    return sibling && ownImage(A, sibling.name, modelBrand);
  }
  return null;
}

// Laptops, tablets etc. use a photo of the same brand, then the category picture.
// The phone category photo is an iPhone, so other phones fall back to a sibling's photo, then a neutral drawing.
const fallbackImage = (A, e, brand) => {
  if (A !== "phone") {
    return relatedPhoto(A, e, false, brand) || CATEGORY_IMAGES[A];
  }
  return (
    relatedPhoto(A, e, false) ||
    (/iphone/i.test(e) ? CATEGORY_IMAGES[A] : phoneGeneric)
  );
};

// Brand photo for phones with no photo of their own or of a same-series sibling.
const BRAND_PHONE_IMAGES = {
  Realme: realmePhone,
  OnePlus: oneplusPhone,
  Vivo: vivoPhone,
  Motorola: motorolaPhone,
  Xiaomi: xiaomiPhone,
  Samsung: samsungPhone,
  Google: googlePhone,
  Oppo: oppoPhone,
  Redmi: redmiPhone,
  Huawei: huaweiPhone,
  Apple: applePhone,
  Lenovo: lenovoPhone,
  "Ai+": aiplusPhone,
};

const brandPhoneImage = (A, e) => {
  if (A !== "phone") {
    return null;
  }
  const name = String(e || "");
  for (const [brand, img] of Object.entries(BRAND_PHONE_IMAGES)) {
    if (
      (SELL_CATALOG.phone?.models[brand] || []).some((x) => x.name === e) ||
      name.toLowerCase().startsWith(brand.toLowerCase())
    ) {
      return img;
    }
  }
  return null;
};

export const modelImage = (A, e, brand) =>
  ownImage(A, e, brand) ||
  relatedPhoto(A, e, true, brand) ||
  brandPhoneImage(A, e) ||
  fallbackImage(A, e, brand);
