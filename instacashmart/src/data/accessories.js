const SELLERS = {
  nova: {
    name: "InstaCashMart Certified",
    rating: 4.9,
    sales: 12480,
    verified: true,
  },
  volt: {
    name: "Volt Accessories Hub",
    rating: 4.7,
    sales: 8940,
    verified: true,
  },
  garage: {
    name: "Gadget Garage",
    rating: 4.8,
    sales: 3210,
    verified: true,
  },
  renew: {
    name: "ReNew Mobiles",
    rating: 4.6,
    sales: 1845,
    verified: true,
  },
  casecraft: {
    name: "CaseCraft Store",
    rating: 4.5,
    sales: 2310,
    verified: true,
  },
  urban: {
    name: "Urban Tech Traders",
    rating: 4.3,
    sales: 620,
    verified: false,
  },
};

export const ACCESSORY_CATEGORIES = [
  {
    key: "all",
    label: "All",
    icon: "fa-border-all",
  },
  {
    key: "Chargers",
    label: "Chargers",
    icon: "fa-plug",
  },
  {
    key: "Cables",
    label: "Cables",
    icon: "fa-plug-circle-bolt",
  },
  {
    key: "Cases",
    label: "Cases & Covers",
    icon: "fa-shield-halved",
  },
  {
    key: "Screen Guards",
    label: "Screen Guards",
    icon: "fa-mobile-screen",
  },
  {
    key: "Audio",
    label: "Earbuds & Audio",
    icon: "fa-headphones",
  },
  {
    key: "Power Banks",
    label: "Power Banks",
    icon: "fa-battery-full",
  },
  {
    key: "Watch Bands",
    label: "Watch Bands",
    icon: "fa-clock",
  },
  {
    key: "Mounts",
    label: "Mounts & Stands",
    icon: "fa-car",
  },
];

export const SHOP_CATEGORIES = ACCESSORY_CATEGORIES.filter(
  (A) => A.key !== "all",
);

export const categoryLabel = (category) =>
  (ACCESSORY_CATEGORIES.find((e) => e.key === category) || {}).label ||
  category;

export const categoryIcon = (A) =>
  (ACCESSORY_CATEGORIES.find((e) => e.key === A) || {}).icon || "fa-box";

export const makeProduct = (
  A,
  e,
  name,
  r,
  specs,
  rating,
  i,
  mrp,
  sellerKey,
  x,
) => ({
  id: A,
  name,
  brand: r,
  category: e,
  specs,
  rating,
  price: i,
  mrp,
  sellerKey,
  image: x,
  grade: "New",
  icon: categoryIcon(e),
  warranty: "1 year",
  replacement: "7 days",
});

export const sellerOf = (A) => SELLERS[A.sellerKey] || SELLERS.nova;

export const discountPercent = (A) => Math.round((1 - A.price / A.mrp) * 100);

export const searchTokens = (A) =>
  A.toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((e) => {
      if (e.length > 3) {
        return e.replace(/s$/, "");
      }
      return e;
    });

export function productMatches(A, e) {
  const t =
    `${A.name} ${A.brand} ${A.category} ${categoryLabel(A.category)} ${A.specs} ${sellerOf(A).name}`.toLowerCase();
  return e.every((r) => t.includes(r));
}
