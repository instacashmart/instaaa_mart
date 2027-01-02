import { VEHICLE_PRICES } from "./vehicles";
import { makeBooks, pricedModel } from "./priceRecords";
import { usePriceBooks } from "./priceBooks";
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

const vehicleDefaults = JSON.parse(JSON.stringify(VEHICLE_PRICES));
let activeAdminModels, activeBooks;

function catalogModels(rows) {
  const catalog = Object.fromEntries(Object.entries(BUILT_IN_MODELS).map(([category, brands]) =>
    [category, Object.fromEntries(Object.entries(brands).map(([brand, list]) => [brand, [...list]]))]));
  for (const row of rows) {
    if (!SELL_CATALOG[row.category]?.brands?.includes(row.brand)) continue;
    const models = catalog[row.category][row.brand] ??= [];
    if (!Array.isArray(models) || !row.name) continue;
    const i = models.findIndex(m => m.name.toLowerCase() === row.name.toLowerCase());
    const model = {...models[i], name: row.name, base:Number(row.base),
      series:row.series || "", adminId:row.id};
    if (i < 0) models.push(model);
    else models[i] = model;
  }
  return catalog;
}

export const defaultBooks = rows => makeBooks(catalogModels(rows), vehicleDefaults);

function applyAdminModels(rows, books) {
  if (activeAdminModels === rows && activeBooks === books) return;
  activeAdminModels = rows;
  activeBooks = books;
  for (const [category, brands] of Object.entries(catalogModels(rows))) {
    for (const [brand, list] of Object.entries(brands)) {
      const records = books[category]?.brands[brand];
      SELL_CATALOG[category].models[brand] = list.map(m => pricedModel(m, records?.[m.name]));
    }
  }
  for (const [type, brands] of Object.entries(vehicleDefaults)) {
    for (const [brand, models] of Object.entries(brands)) {
      for (const [name, base] of Object.entries(models)) {
        VEHICLE_PRICES[type][brand][name] = books[type]?.brands[brand]?.[name]?.base ?? base;
      }
    }
  }
}

applyAdminModels(store.list("sellModels"), {});

export function useAdminModels() {
  const rows = useStoreList("sellModels");
  const {books} = usePriceBooks();
  applyAdminModels(rows, books);
  return rows;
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
