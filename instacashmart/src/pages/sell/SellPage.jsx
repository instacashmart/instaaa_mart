import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { SimpleHeader, headerButtonClass } from "../../components/Logo";
import { RadioTiles } from "../../components/RadioTiles";
import { useApp } from "../../context/AppContext";
import { OTHER_BRAND, brandName } from "../../data/sellBrands";
import {
  ACCESSORY_BONUSES,
  CONDITIONS,
  SELL_CATALOG,
  VARIANT_OPTIONS,
  quotePrice,
  variantFactor,
} from "../../data/sellCatalog";
import { modelImage, useAdminModels } from "../../data/sellModels";
import { FieldLabel, fieldClass } from "./FieldLabel";
import { ModelPicker } from "./ModelPicker";
import { selectionFromParams } from "./sellForm";

export function SellPage() {
  const [A] = useSearchParams();
  const e = useNavigate();
  const { showToast } = useApp();
  useAdminModels();
  const [r, setR] = useState(() => selectionFromParams(A));
  const [n, setN] = useState("");
  const [x, setX] = useState("flawless");
  const [l, setL] = useState({
    box: true,
    charger: true,
    bill: true,
  });
  useEffect(() => {
    const d = selectionFromParams(A);
    setR(d);
    if (d.quickModel) {
      showToast(`Selected ${d.quickModel}. Ready for booking!`);
    }
  }, [A, showToast]);
  const { category, brand, modelIndex } = r;
  const u = SELL_CATALOG[category];
  const H = brand === OTHER_BRAND;
  // Arriving from a brand/model page: the brand is already picked, so skip that step.
  const brandChosen = !!A.get("brand") && A.get("cat") === category;
  const step = (n) => (brandChosen ? n - 1 : n);
  const models = u.models[brand] || [];
  const selected = H || modelIndex == null ? null : models[modelIndex] || null;
  const U = VARIANT_OPTIONS[category] || {
    storage: null,
    ram: null,
  };
  const B = useMemo(() => {
    const k = CONDITIONS.find((Q) => Q.value === x);
    if (!selected) {
      return {
        condition: k.label,
        price: "",
      };
    }
    const S = ACCESSORY_BONUSES.reduce(
      (acc, item) => acc + (l[item.key] ? item.bonus : 0),
      0,
    );
    return {
      condition: k.label,
      price: quotePrice(
        selected.base,
        variantFactor(category, r.storage, r.ram),
        k.multiplier,
        S,
      ),
    };
  }, [selected, category, r.storage, r.ram, x, l]);
  const h = () => {
    let d = selected?.name;
    if (!H && !selected) {
      showToast("Type your model and pick it from the list to continue");
      document.getElementById("modelSearch")?.focus();
      return;
    }
    if (H) {
      const Q = (r.otherBrand || "").trim();
      const J = (r.otherModel || "").trim();
      if (!Q || !J) {
        showToast("Enter your device's brand and model to continue");
        document
          .getElementById(Q ? "otherModelInput" : "otherBrandInput")
          ?.focus();
        return;
      }
      d = J.toLowerCase().startsWith(Q.toLowerCase()) ? J : `${Q} ${J}`;
    }
    const k = new URLSearchParams({
      cat: category,
      ...(!H && { brand }),
      model: d,
      storage: U.storage ? U.storage.opts[r.storage] : "",
      ram: U.ram ? U.ram.opts[r.ram] : "",
      variant: n.trim(),
      condition: B.condition,
      accessories: ACCESSORY_BONUSES.filter((Q) => l[Q.key])
        .map((Q) => Q.label)
        .join(", "),
      price: B.price,
    });
    // Every device answers the quick device checks (step 2) before the pickup page.
    e(`/device-check?${k}`);
  };
  return (
    <>
      <SimpleHeader
        action={
          <Link to="/" className={headerButtonClass}>
            <i className="fa-solid fa-arrow-left text-xs" />
            <span>Back to Home</span>
          </Link>
        }
      />
      <section
        id="calculator"
        className="max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 mb-10 rounded-2xl border border-slate-200 bg-white py-6 lg:py-8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-lg space-y-6">
            {!brandChosen && (
              <div>
                <FieldLabel>1. Select Brand</FieldLabel>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                  {u.brands.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() =>
                        setR((k) => ({
                          ...k,
                          brand: d,
                          modelIndex: null,
                        }))
                      }
                      aria-pressed={d === brand}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition text-center ${d === brand ? "border-brand-600 bg-brand-50/80 text-brand-700 shadow-2xs" : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"}`}
                    >
                      {brandName(category, d)}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      setR((d) => ({
                        ...d,
                        brand: OTHER_BRAND,
                        otherBrand: d.otherBrand || "",
                        otherModel: d.otherModel || "",
                      }))
                    }
                    aria-pressed={H}
                    className={`p-2.5 rounded-xl border border-dashed text-xs font-bold transition text-center ${H ? "border-brand-600 bg-brand-50/80 text-brand-700 shadow-2xs" : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"}`}
                  >
                    <i className="fa-solid fa-pen-to-square mr-1" />
                    Other
                  </button>
                </div>
              </div>
            )}
            <div>
              {H ? (
                <>
                  <FieldLabel htmlFor="otherBrandInput">
                    {step(2)}. Enter Brand & Model
                  </FieldLabel>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label
                        htmlFor="otherBrandInput"
                        className="block text-[11px] font-semibold text-slate-500 mb-1"
                      >
                        Brand name *
                      </label>
                      <input
                        id="otherBrandInput"
                        type="text"
                        required
                        value={r.otherBrand}
                        onChange={(d) =>
                          setR((k) => ({
                            ...k,
                            otherBrand: d.target.value,
                          }))
                        }
                        placeholder="e.g. Lava, Micromax, Gigabyte"
                        autoComplete="off"
                        className={`${fieldClass} px-3 py-2.5 font-semibold`}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="otherModelInput"
                        className="block text-[11px] font-semibold text-slate-500 mb-1"
                      >
                        Model name *
                      </label>
                      <input
                        id="otherModelInput"
                        type="text"
                        required
                        value={r.otherModel}
                        onChange={(d) =>
                          setR((k) => ({
                            ...k,
                            otherModel: d.target.value,
                          }))
                        }
                        placeholder="As written on the box or in Settings → About"
                        autoComplete="off"
                        className={`${fieldClass} px-3 py-2.5 font-semibold`}
                      />
                    </div>
                  </div>
                  <p className="mt-2 text-[11px] text-slate-500">
                    <i className="fa-solid fa-circle-info text-brand-600 mr-1" />
                    We'll confirm the best price for this device after a quick
                    check at pickup.
                  </p>
                </>
              ) : (
                <>
                  <FieldLabel htmlFor="modelSearch">
                    {step(2)}. Type Your Model
                  </FieldLabel>
                  <ModelPicker
                    models={models}
                    selected={selected}
                    onSelect={(d) =>
                      setR((k) => ({
                        ...k,
                        modelIndex: d,
                      }))
                    }
                    onCustom={(otherModel) =>
                      setR((k) => ({
                        ...k,
                        brand: OTHER_BRAND,
                        otherBrand: brandName(category, k.brand),
                        otherModel,
                      }))
                    }
                  />
                  {selected && (
                    <div className="mt-3 flex items-center gap-4 p-3 rounded-2xl bg-white border border-slate-200">
                      <span className="w-20 h-20 shrink-0 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center overflow-hidden p-1.5">
                        <img
                          src={modelImage(category, selected.name, brand)}
                          alt={selected.name}
                          className="w-full h-full object-contain"
                        />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          {brandName(category, brand)}
                        </p>
                        <p className="text-sm font-extrabold text-slate-900 leading-snug">
                          {selected.name}
                        </p>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
            <div>
              <FieldLabel>{step(3)}. Storage, RAM & Variant</FieldLabel>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {["storage", "ram"].map(
                  (d) =>
                    U[d] && (
                      <div key={d}>
                        <label
                          htmlFor={`${d}Select`}
                          className="block text-[11px] font-semibold text-slate-500 mb-1"
                        >
                          {d === "ram" ? "RAM" : "Storage"}
                        </label>
                        <select
                          id={`${d}Select`}
                          value={r[d]}
                          onChange={(k) =>
                            setR((S) => ({
                              ...S,
                              [d]: Number(k.target.value),
                            }))
                          }
                          className={`${fieldClass} px-3 py-2.5 font-semibold`}
                        >
                          {U[d].opts.map((k, S) => (
                            <option key={k} value={S}>
                              {k}
                            </option>
                          ))}
                        </select>
                      </div>
                    ),
                )}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="variantInput"
                    className="block text-[11px] font-semibold text-slate-500 mb-1"
                  >
                    Variant / Colour
                  </label>
                  <input
                    id="variantInput"
                    type="text"
                    value={n}
                    onChange={(d) => setN(d.target.value)}
                    placeholder="e.g. Natural Titanium, 5G, Dual SIM"
                    className={`${fieldClass} px-3 py-2.5`}
                  />
                </div>
              </div>
            </div>
            <div>
              <FieldLabel>{step(4)}. Device Physical Condition</FieldLabel>
              <RadioTiles
                name="deviceCondition"
                columns="grid-cols-2 sm:grid-cols-3"
                tileClass="p-3 bg-white border border-slate-200 rounded-xl text-center"
                value={x}
                onChange={setX}
                options={CONDITIONS.map((d) => ({
                  value: d.value,
                  content: (
                    <>
                      <span className="block text-xs font-bold text-slate-900">
                        {d.title}
                      </span>
                      <span className="block text-[10px] text-slate-500">
                        {d.hint}
                      </span>
                    </>
                  ),
                }))}
              />
            </div>
            <div>
              <FieldLabel>
                {step(5)}. Accessories Available with You (Bonus Value)
              </FieldLabel>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {ACCESSORY_BONUSES.map((d) => (
                  <label
                    key={d.key}
                    className="cursor-pointer flex items-center gap-2 p-2.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-700 hover:border-brand-500 transition"
                  >
                    <input
                      type="checkbox"
                      checked={l[d.key]}
                      onChange={(k) =>
                        setL((S) => ({
                          ...S,
                          [d.key]: k.target.checked,
                        }))
                      }
                      className="rounded border-slate-300 text-brand-600 focus:ring-brand-500 accent-brand-600"
                    />
                    <span>{d.label}</span>
                  </label>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={h}
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm py-3.5 px-4 rounded-xl shadow-lg shadow-brand-500/25 transition flex items-center justify-center gap-2"
            >
              <span>Next</span>
              <i className="fa-solid fa-arrow-right" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
