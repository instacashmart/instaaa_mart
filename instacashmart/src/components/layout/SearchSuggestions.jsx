import { modelImage } from "../../data/sellModels";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { findSellBrand, sellModelPath } from "../../data/sellBrands";
import { searchModels } from "../../data/sellCatalog";
import {
  useVehicles,
  vehicleMatches,
  vehicleTitle,
  vehicleType,
} from "../../data/vehicles";
import { formatPrice, formatPriceShort } from "../../lib/format";

// Shown before anything is typed: popular phones and laptops to sell, priced live.
const QUICK_SELL_DEVICES = [
  "Apple iPhone 15 Pro Max",
  "Samsung Galaxy S24 Ultra",
  'MacBook Air M2 13"',
];

const SuggestionHeading = ({ children }) => (
  <div className="text-[11px] font-bold text-slate-400 px-3 py-1.5 uppercase tracking-wider">
    {children}
  </div>
);

// The best catalog model for a search: an exact name (with or without the brand),
// then a name starting with the text, then any name containing it.
function bestModel(query) {
  const q = query.trim().toLowerCase();
  const all = searchModels(q);
  return (
    all.find((m) => {
      const n = m.name.toLowerCase();
      return n === q || n === `${m.brand.toLowerCase()} ${q}`;
    }) ||
    all.find((m) => {
      const n = m.name.toLowerCase();
      return n.startsWith(q) || n.startsWith(`${m.brand.toLowerCase()} ${q}`);
    }) ||
    all[0] ||
    null
  );
}

// Where a model's sell page is: its model page, or the sell form when its brand has no page.
export function modelUrl(m) {
  const brand = findSellBrand(m.category, m.brand);
  return brand
    ? sellModelPath(m.category, brand, m.name)
    : `/sell?${new URLSearchParams({ cat: m.category, brand: m.brand, model: m.name })}`;
}

const vehicleUrl = (r) =>
  `/bikes-cars?${new URLSearchParams({
    ...(r.type === "car" && {
      type: "car",
    }),
    q: `${r.brand} ${r.model}`,
  })}#listings`;

/**
 * Search across models to sell and bikes/cars for sale. `go(text)` opens the best
 * match: a model's sell page, else the matching bike/car listings, else a message.
 */
export function useSellSearch() {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const vehicles = useVehicles();
  return {
    vehicles,
    go: (text) => {
      const q = (text || "").trim();
      if (!q) {
        showToast("Type a phone, laptop, bike or car to search");
        return;
      }
      const m = bestModel(q);
      if (m) {
        navigate(modelUrl(m));
        return;
      }
      const v = vehicles.find((w) => vehicleMatches(w, q));
      if (v) {
        navigate(vehicleUrl(v));
        return;
      }
      showToast(`No match for "${q}". Try a phone, laptop or bike name.`);
    },
    openModel: (m) => navigate(modelUrl(m)),
    openVehicle: (v) => navigate(vehicleUrl(v)),
  };
}

export function SearchSuggestions({ query, onDone }) {
  const { vehicles, openModel, openVehicle } = useSellSearch();
  const P = query.trim();
  const pick = (fn) => (item) => {
    onDone();
    fn(item);
  };
  if (!P) {
    const quick = QUICK_SELL_DEVICES.map(bestModel).filter(Boolean);
    return (
      <>
        <SuggestionHeading>Sell yours</SuggestionHeading>
        {quick.map((w) => (
          <button
            key={w.name}
            type="button"
            onClick={() => pick(openModel)(w)}
            className="w-full flex items-center justify-between gap-3 p-2 hover:bg-slate-50 rounded-xl text-left text-xs transition"
          >
            <span className="result-device">
                <img src={modelImage(w.category, w.name, w.brand)} alt="" />
                {w.name}
            </span>
            <span className="shrink-0 text-brand-600 font-bold">
              Up to {formatPrice(w.price)}
            </span>
          </button>
        ))}
      </>
    );
  }
  const l = searchModels(P);
  const j = vehicles.filter((w) => vehicleMatches(w, P));
  if (!l.length && !j.length) {
    return (
      <div className="p-3 text-xs text-slate-400 text-center">
        No match found. Try "iPhone", "Galaxy", "MacBook", "Activa"...
      </div>
    );
  }
  return (
    <>
      {l.length > 0 && (
        <>
          <SuggestionHeading>
            Sell • {l.length} {l.length === 1 ? "model" : "models"}
          </SuggestionHeading>
          {l.slice(0, 5).map((w) => (
            <button
              key={`${w.category}/${w.name}`}
              type="button"
              onClick={() => pick(openModel)(w)}
              className="w-full flex items-center justify-between gap-3 p-2 hover:bg-slate-50 rounded-xl text-left text-xs transition"
            >
              <span className="result-device">
                <img src={modelImage(w.category, w.name, w.brand)} alt="" />
                {w.name}
              </span>
              <span className="shrink-0 text-brand-600 font-bold">
                Up to {formatPrice(w.price)}
              </span>
            </button>
          ))}
        </>
      )}
      {j.length > 0 && (
        <>
          <SuggestionHeading>
            Bikes & cars • {j.length} {j.length === 1 ? "listing" : "listings"}
          </SuggestionHeading>
          {j.slice(0, 3).map((w) => (
            <button
              key={w.id}
              type="button"
              onClick={() => pick(openVehicle)(w)}
              className="w-full flex items-center gap-3 p-2 hover:bg-slate-50 rounded-xl text-left text-xs transition"
            >
              <img
                src={w.image || vehicleType(w.type).image}
                alt=""
                className={`w-9 h-9 shrink-0 rounded-lg bg-slate-50 ${w.image ? "object-cover" : "object-contain p-0.5"}`}
              />
              <span className="flex-1 min-w-0">
                <span className="block font-semibold text-slate-900 truncate">
                  {vehicleTitle(w)}
                </span>
                <span className="block text-slate-400">
                  {[
                    w.brand,
                    w.km > 0 && `${w.km.toLocaleString("en-IN")} km`,
                    w.city,
                  ]
                    .filter(Boolean)
                    .join(" • ")}
                </span>
              </span>
              <span className="shrink-0 font-bold text-slate-900">
                {formatPriceShort(w.price)}
              </span>
            </button>
          ))}
        </>
      )}
    </>
  );
}
