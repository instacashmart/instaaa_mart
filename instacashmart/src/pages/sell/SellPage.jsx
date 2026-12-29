import { ProductArt } from "../../components/ProductArt";
import { cappedQuote } from "./estimate";
import { SellProgress } from "./SellProgress";
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { BackArrowIcon } from "../../components/BackToHome";
import { SimpleHeader } from "../../components/Logo";
import { useApp } from "../../context/AppContext";
import { OTHER_BRAND, brandName, findSellBrand } from "../../data/sellBrands";
import {
  ACCESSORY_BONUSES,
  CONDITIONS,
  SELL_CATALOG,
  quotePrice,
  sellCategory,
  variantFactor,
  variantOptions,
  variantPrice,
} from "../../data/sellCatalog";
import { modelImage, useAdminModels } from "../../data/sellModels";
import { formatPrice } from "../../lib/format";
import { fieldClass } from "./FieldLabel";
import { ModelPicker } from "./ModelPicker";
import { selectionFromParams } from "./sellForm";

function Section({ step, icon, title, hint, children }) {
  return (
    <section>
      <h2 className="flex items-center gap-2.5 mb-3">
        <span className="w-6 h-6 shrink-0 rounded-full bg-brand-600 text-white text-[11px] font-bold flex items-center justify-center">
          {step}
        </span>
        <span className="text-sm font-bold text-slate-900">{title}</span>
        <i className={`fa-solid ${icon} text-xs text-slate-400`} />
        {hint && (
          <span className="ml-auto text-[11px] font-medium text-slate-400">
            {hint}
          </span>
        )}
      </h2>
      {children}
    </section>
  );
}

export function SellPage() {
  const [A] = useSearchParams();
  const location = useLocation();
  const saved = location.state?.details;
  const [conditionPage, setConditionPage] = useState(!!saved);
  const changePage = value => {
    setConditionPage(value);
    window.scrollTo(0, 0);
  };
  const e = useNavigate();
  const { showToast } = useApp();
  useAdminModels();
  const [r, setR] = useState(() => saved?.device || selectionFromParams(A));
  const [x, setX] = useState(saved?.condition || "flawless");
  const [battery, setBattery] = useState(saved?.battery || "");
  const [l, setL] = useState(saved?.accessories || {
    box: true,
    charger: true,
    bill: true,
  });
  const { category, brand, modelIndex } = r;
  const u = SELL_CATALOG[category];
  const H = brand === OTHER_BRAND;
  // Battery health is only asked for Apple phones (iPhones show it in Settings).
  const askBattery = category === "phone" && brand === "Apple";
  // Arriving from a brand/model page: the brand is already picked, so skip that step.
  const brandChosen = !!A.get("brand") && A.get("cat") === category;
  const step = (n) => (brandChosen ? n - 1 : n);
  const models = u.models[brand] || [];
  const selected = H || modelIndex == null ? null : models[modelIndex] || null;
  // This model's storage/RAM choices (some phones add sizes, e.g. Redmi 9A's 32 GB).
  const U = variantOptions(category, selected) || {
    storage: null,
    ram: null,
  };
  // Phones with Cashify prices list their own RAM/storage variants, each with its price.
  const listed = selected?.variants?.length ? selected.variants : null;
  const hasSpecs = !!(listed || U.storage || U.ram);
  const [variantIdx, setVariantIdx] = useState(0);
  useEffect(() => {
    // Preselect the variant passed from the model page ("8 GB" + "256 GB"), else the first.
    if (!listed) {
      return;
    }
    if (saved && saved.device.modelIndex === modelIndex && saved.device.brand === brand) {
      setVariantIdx(saved.variantIdx);
      return;
    }
    const exact = listed.findIndex(
      (v) => v.ram === A.get("ram") && v.storage === A.get("storage"),
    );
    const sameStorage = listed.findIndex((v) => v.storage === A.get("storage"));
    setVariantIdx(Math.max(exact >= 0 ? exact : sameStorage, 0));
  }, [listed, A]);
  const variant = listed ? listed[variantIdx] || listed[0] : null;
  const B = useMemo(() => {
    const k = CONDITIONS.find((Q) => Q.value === x);
    if (!selected) {
      return {
        condition: k.label,
        price: "",
        basePrice: "",
      };
    }
    const S = ACCESSORY_BONUSES.reduce(
      (acc, item) => acc + (l[item.key] ? item.bonus : 0),
      0,
    );
    const ramLabel = U.ram ? U.ram.opts[r.ram] : null;
    const storageLabel = U.storage ? U.storage.opts[r.storage] : null;
    // The Cashify price already includes the ₹1,000 bonus, so it is not added again.
    const cashify = variant
      ? variant.price
      : variantPrice(selected, ramLabel, storageLabel) ||
        (selected.cashify && !selected.adminId ? selected.base : 0);
    if (cashify) {
      return {
        condition: k.label,
        basePrice: cashify,
        price: cappedQuote(category, cashify, Math.round((cashify * k.multiplier + S) / 50) * 50),
      };
    }
    const factor = variantFactor(category, r.storage, r.ram, selected);
    const basePrice = quotePrice(selected.base, factor, 1, 0);
    return {
      condition: k.label,
      basePrice,
      price: cappedQuote(category, basePrice, quotePrice(selected.base, factor, k.multiplier, S)),
    };
  }, [selected, variant, category, r.storage, r.ram, x, l]);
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
    if (!conditionPage) {
      changePage(true);
      return;
    }
    const pct = Number(battery);
    if (
      askBattery &&
      (!battery || !Number.isInteger(pct) || pct < 1 || pct > 100)
    ) {
      showToast("Enter your battery percentage (1 to 100) to continue");
      document.getElementById("batteryInput")?.focus();
      return;
    }
    const k = new URLSearchParams({
      cat: category,
      ...(!H && { brand }),
      model: d,
      storage: variant
        ? variant.storage
        : U.storage
          ? U.storage.opts[r.storage]
          : "",
      ram: variant ? variant.ram : U.ram ? U.ram.opts[r.ram] : "",
      condition: B.condition,
      accessories: ACCESSORY_BONUSES.filter((Q) => l[Q.key])
        .map((Q) => Q.label)
        .join(", "),
      battery: askBattery ? `${pct}%` : "",
      price: B.price,
      basePrice: B.basePrice,
    });
    // Every device answers the quick device checks (step 2) before the pickup page.
    e(location.pathname + location.search, {
      replace: true,
      state: { details: { device: r, condition: x, battery, accessories: l, variantIdx } },
    });
    e(`/device-check?${k}`);
  };
  const categoryInfo = sellCategory(category);
  const catLabel = categoryInfo?.short || "device";
  const pill = (on, dashed = false) =>
    `relative p-3 rounded-xl border text-xs font-bold transition flex flex-col items-center justify-center gap-2 text-center min-h-[76px] ${on ? "border-brand-600 bg-brand-50/60 text-brand-800 ring-1 ring-brand-600" : `${dashed ? "border-dashed border-slate-300" : "border-slate-200"} bg-white text-slate-700 hover:border-brand-500 hover:shadow-sm`}`;
  return (
    <>
      <SimpleHeader
        action={
          <Link
            to="/"
            aria-label="Back to Home"
            title="Back to Home"
            className="inline-flex rounded-full text-white hover:text-white/80 hover:-translate-x-0.5 transition"
          >
            <BackArrowIcon />
          </Link>
        }
      />
      <main
        id="calculator"
        className="flow"
      >
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <SellProgress step={1} />
          <div className="sell-intro">
            <div>
          <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 mt-4">
            {conditionPage ? "Condition and accessories" : "Your " + catLabel.toLowerCase()}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {conditionPage ? selected?.name || [r.otherBrand, r.otherModel].join(" ") : "Check the model and choose the matching specifications."}
          </p>
            </div>
            <img src={categoryInfo?.tileImage || categoryInfo?.image} alt="" />
          </div>
          <div hidden={conditionPage} className="mt-6 space-y-7">
            {!brandChosen && (
              <Section step={1} icon="fa-tags" title="Select brand">
                <div className="inline-brands grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {u.brands.map((d) => {
                    const logo = findSellBrand(category, d)?.logo;
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() =>
                          setR((k) => {
                            // Keep the storage size (by name) on the usual list, as
                            // the old model's list may have had extra sizes.
                            const all = variantOptions(category, null).storage;
                            const idx = all
                              ? all.opts.indexOf(U.storage?.opts[k.storage])
                              : -1;
                            return {
                              ...k,
                              brand: d,
                              modelIndex: null,
                              ...(all && { storage: idx >= 0 ? idx : all.def }),
                            };
                          })
                        }
                        aria-pressed={d === brand}
                        className={pill(d === brand)}
                      >
                        {logo && (
                          <img
                            src={logo}
                            alt=""
                            className="h-6 w-auto max-w-[70%] object-contain"
                          />
                        )}
                        <span>{brandName(category, d)}</span>
                      </button>
                    );
                  })}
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
                    className={pill(H, true)}
                  >
                    <i className="fa-solid fa-pen-to-square text-base text-slate-400" />
                    <span>Other</span>
                  </button>
                </div>
              </Section>
            )}
            {H ? (
              <Section
                step={step(2)}
                icon="fa-keyboard"
                title="Enter brand & model"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="otherBrandInput"
                      className="block text-xs font-semibold text-slate-600 mb-1.5"
                    >
                      Brand name <span className="text-red-500">*</span>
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
                      className={`${fieldClass} px-3.5 py-2.5`}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="otherModelInput"
                      className="block text-xs font-semibold text-slate-600 mb-1.5"
                    >
                      Model name <span className="text-red-500">*</span>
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
                      className={`${fieldClass} px-3.5 py-2.5`}
                    />
                  </div>
                </div>
                <p className="mt-2 text-[11px] text-slate-500">
                  <i className="fa-solid fa-circle-info text-brand-600 mr-1" />
                  We'll confirm the best price for this device after a quick
                  check at pickup.
                </p>
              </Section>
            ) : (
              <Section
                step={step(2)}
                icon="fa-magnifying-glass"
                title="Find your model"
              >
                <label htmlFor="modelSearch" className="sr-only">
                  Model
                </label>
                <ModelPicker category={category} brand={brand}
                  models={models}
                  selected={selected}
                  onSelect={(d) =>
                    setR((k) => {
                      // Keep the same storage size (by name) on the new model's list,
                      // else use its default; phones can list different sizes.
                      const prev = variantOptions(category, models[k.modelIndex]);
                      const next = variantOptions(category, models[d]);
                      const idx = next.storage
                        ? next.storage.opts.indexOf(prev.storage?.opts[k.storage])
                        : -1;
                      return {
                        ...k,
                        modelIndex: d,
                        ...(next.storage && {
                          storage: idx >= 0 ? idx : next.storage.def,
                        }),
                      };
                    })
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
                  <div className="selected-product mt-3 flex items-center gap-4 p-3 rounded-2xl bg-brand-50/50 border border-brand-100">
                    <span className="w-16 h-16 shrink-0 rounded-xl bg-white border border-slate-100 flex items-center justify-center overflow-hidden p-1.5">
                      <img
                        src={modelImage(category, selected.name, brand)}
                        alt={selected.name}
                        className="w-full h-full object-contain"
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {brandName(category, brand)}
                      </p>
                      <p className="text-sm font-extrabold text-slate-900 leading-snug">
                        {selected.name}
                      </p>
                    </div>
                    <i className="fa-solid fa-circle-check text-brand-600 text-lg shrink-0" />
                  </div>
                )}
              </Section>
            )}
            {hasSpecs && (
              <Section step={step(3)} icon="fa-microchip" title="Storage & RAM">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {listed && (
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="variantSelect"
                        className="block text-xs font-semibold text-slate-600 mb-1.5"
                      >
                        RAM / Storage
                      </label>
                      <select
                        id="variantSelect"
                        value={listed.indexOf(variant)}
                        onChange={(k) => setVariantIdx(Number(k.target.value))}
                        className={`${fieldClass} px-3.5 py-2.5 font-semibold`}
                      >
                        {listed.map((v, S) => (
                          <option key={`${v.ram}/${v.storage}`} value={S}>
                            {[v.ram, v.storage].filter(Boolean).join(" / ")} – {formatPrice(v.price)}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                  {B.basePrice > 0 && (
                    <div className="sm:col-span-2 flex items-center justify-between rounded-xl bg-brand-50 border border-brand-100 px-3.5 py-2.5">
                      <span className="text-xs font-semibold text-slate-600">
                        Base price
                        {variant && ` (${[variant.ram, variant.storage].filter(Boolean).join(" / ")})`}
                      </span>
                      <span className="text-base font-extrabold text-brand-700">
                        {formatPrice(B.basePrice)}
                      </span>
                    </div>
                  )}
                  {["storage", "ram"].map(
                    (d) =>
                      !listed &&
                      U[d] && (
                        <div key={d}>
                          <label
                            htmlFor={`${d}Select`}
                            className="block text-xs font-semibold text-slate-600 mb-1.5"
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
                            className={`${fieldClass} px-3.5 py-2.5 font-semibold`}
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
                </div>
              </Section>
            )}
          </div>
          <div hidden={!conditionPage} className="mt-6 space-y-7">
            <Section
              step={1}
              icon="fa-wand-magic-sparkles"
              title="Physical condition"
            >
              <div
                role="radiogroup"
                aria-label="Device physical condition"
                className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
              >
                {CONDITIONS.map((d, index) => {
                  const on = x === d.value;
                  return (
                    <button
                      key={d.value}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => setX(d.value)}
                      className={`wear text-left p-3.5 rounded-xl border transition flex items-start gap-3 ${on ? "border-brand-600 bg-brand-50/60 ring-1 ring-brand-600" : "border-slate-200 bg-white hover:border-brand-500"}`}
                    >
                      <span
                        className={`mt-0.5 w-4 h-4 shrink-0 rounded-full border-2 flex items-center justify-center ${on ? "border-brand-600" : "border-slate-300"}`}
                      >
                        {on && (
                          <span className="w-2 h-2 rounded-full bg-brand-600" />
                        )}
                      </span>
                      <ProductArt category={category} cell={index} className="wear-art" />
                      <span className="min-w-0">
                        <span className="block text-sm font-bold text-slate-900">
                          {d.title}
                        </span>
                        <span className="block text-[11px] text-slate-500 mt-0.5">
                          {d.hint}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </Section>
            <Section
              step={2}
              icon="fa-box-open"
              title="Accessories you have"
              hint={category === "phone" ? "Adds value to your price" : "Up to the base price"}
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {ACCESSORY_BONUSES.map((d, index) => {
                  const on = l[d.key];
                  return (
                    <label
                      key={d.key}
                      className={`equipment cursor-pointer flex items-center gap-3 p-3.5 rounded-xl border transition ${on ? "border-brand-600 bg-brand-50/60 ring-1 ring-brand-600" : "border-slate-200 bg-white hover:border-brand-500"}`}
                    >
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={(k) =>
                          setL((S) => ({
                            ...S,
                            [d.key]: k.target.checked,
                          }))
                        }
                        className="w-4 h-4 shrink-0 rounded border-slate-300 accent-brand-600"
                      />
                      <ProductArt category={category} cell={index + 3} />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold text-slate-900">
                          {d.label}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </Section>
            {askBattery && (
              <Section
                step={3}
                icon="fa-battery-three-quarters"
                title="Battery health"
              >
                <label
                  htmlFor="batteryInput"
                  className="block text-xs font-semibold text-slate-600 mb-1.5"
                >
                  Battery percentage <span className="text-red-500">*</span>
                </label>
                <div className="flex w-full sm:w-64 rounded-xl border border-slate-300 bg-white focus-within:ring-2 focus-within:ring-brand-500 overflow-hidden transition">
                  <input
                    id="batteryInput"
                    type="number"
                    inputMode="numeric"
                    min="1"
                    max="100"
                    step="1"
                    required
                    value={battery}
                    onChange={(d) =>
                      setBattery(d.target.value.replace(/\D/g, "").slice(0, 3))
                    }
                    placeholder="e.g. 87"
                    className="flex-1 min-w-0 px-3.5 py-2.5 text-sm font-semibold focus:outline-none"
                  />
                  <span className="px-3.5 flex items-center bg-slate-50 border-l border-slate-300 text-sm font-semibold text-slate-600">
                    %
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-slate-500">
                  <i className="fa-solid fa-circle-info text-brand-600 mr-1" />
                  Find it in Settings → Battery → Battery Health.
                </p>
              </Section>
            )}
          </div>
          <div className="flow-actions">
            {conditionPage && <button type="button" onClick={() => changePage(false)}>Back</button>}
            <button
              type="button"
              onClick={h}
              className="primary w-full bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm py-3.5 px-4 rounded-xl shadow-lg shadow-brand-500/20 transition flex items-center justify-center gap-2"
            >
              {conditionPage ? "Continue to device check" : "Continue to condition"}
              <i className="fa-solid fa-arrow-right text-xs" />
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
