import { useEffect, useState } from "react";
import {
  Link,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { BackToHome } from "../../components/BackToHome";
import { BrandLogo } from "../../components/BrandLogo";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import {
  OTHER_BRAND,
  brandModels,
  findSellModel,
  resolveSellBrand,
  sellBrandPath,
  sellModelPath,
  sellPage,
  sellSeriesPath,
  seriesModels,
  seriesSlug,
} from "../../data/sellBrands";
import {
  variantOptions,
  quotePrice,
  variantFactor,
} from "../../data/sellCatalog";
import { offerLimit } from "../sell/estimate";
import { formatPrice } from "../../lib/format";
import { modelImage, useAdminModels } from "../../data/sellModels";
import { SellingSteps } from "../../components/SellingSteps";

// A catalog model by slug, or the model the user typed under "Others" (matched to the catalog when it exists).
function findModelOrTyped(category, r, slug, typed) {
  if (slug !== OTHER_BRAND) {
    return findSellModel(category, r.key, slug);
  }
  const name = (typed || "").trim();
  if (!name) {
    return null;
  }
  const full = name.toLowerCase().startsWith(`${r.name.toLowerCase()} `)
    ? name
    : `${r.name} ${name}`;
  return (
    brandModels(category, r.key).find((w) =>
      [name, full].some((n) => n.toLowerCase() === w.name.toLowerCase()),
    ) || { name: full, typed: name }
  );
}

export function SellModelPage({ category }) {
  const e = sellPage(category);
  const { brand = "", model = "" } = useParams();
  useAdminModels();
  const [search] = useSearchParams();
  const r = resolveSellBrand(category, brand, search);
  const m = r && findModelOrTyped(category, r, model, search.get("model"));
  // This model's storage/RAM choices (some phones add sizes, e.g. Redmi 9A's 32 GB).
  const variants = variantOptions(category, m) || {};
  // RAM first, then storage, like the variant names on phone boxes ("8 GB / 128 GB").
  const pickers = [
    ["ram", "RAM"],
    ["storage", "Storage"],
  ].filter(([key]) => variants[key]);
  const defaults = () =>
    Object.fromEntries(pickers.map(([key]) => [key, variants[key].def]));
  const [picked, setPicked] = useState(defaults);
  // Phones with Cashify prices: their own RAM/storage variants, each with its base price.
  const listed = m?.variants?.length ? m.variants : null;
  const [variantIdx, setVariantIdx] = useState(0);
  useEffect(() => {
    if (m) {
      document.title = `Sell Old ${m.name} Online at Best Price | InstaCashMart`;
    }
    setPicked(defaults());
    setVariantIdx(0);
  }, [m?.name, category]);
  const variant = listed ? listed[variantIdx] || listed[0] : null;
  // Base price for the popup, worked out like step 1 of the sell form: the chosen
  // variant's Cashify price, the model's Cashify price, else the catalog base for the
  // picked RAM/storage. 0 for a typed-in model with no price (goes straight on).
  const shownPrice = !m?.base
    ? 0
    : variant
      ? variant.price
      : m.cashify && !m.adminId
        ? m.base
        : quotePrice(
            m.base,
            variantFactor(category, picked.storage, picked.ram, m),
            1,
            0,
          );
  if (!m) {
    return (
      <main>
        <BackToHome />
        <section className="max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-3xl border border-slate-200/70 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] p-10 text-center">
          <p className="text-lg font-extrabold text-slate-900">
            Model not found
          </p>
          <Link
            to={r ? sellBrandPath(category, r) : e.path}
            className="inline-block mt-5 px-5 py-2.5 rounded-full bg-slate-900 hover:bg-brand-600 text-white text-xs font-bold shadow-sm transition"
          >
            {r ? `All ${r.name} models` : `All ${e.noun} brands`}
          </Link>
        </section>
      </main>
    );
  }
  const quoteUrl = `/sell?${new URLSearchParams({
    cat: category,
    ...(m.typed
      ? { brand: OTHER_BRAND, otherBrand: r.name, otherModel: m.typed }
      : { brand: r.key, model: m.name }),
    ...(variant
      ? { ram: variant.ram, storage: variant.storage }
      : Object.fromEntries(
          pickers.map(([key]) => [key, variants[key].opts[picked[key]]]),
        )),
  })}`;
  const others = brandModels(category, r.key).filter((w) => w.name !== m.name);
  // The series this model belongs to, so the breadcrumb can lead back to its model list.
  const seriesLabel = r.series?.find((label) =>
    seriesModels(category, r, seriesSlug(label))?.some(
      (w) => w.name === m.name,
    ),
  );
  return (
    <main key={m.name}>
      <BackToHome />
      <section className="reveal relative overflow-hidden max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-3xl border border-slate-200/70 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] p-5 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-brand-200/30 blur-3xl"
        />
        <Breadcrumbs
          items={
            r.series && category !== "phone"
              ? [
                  ["Device", "/#gadgets"],
                  ["Brand", e.path],
                  ["Series", sellBrandPath(category, r)],
                  [
                    "Model",
                    sellSeriesPath(
                      category,
                      r,
                      seriesLabel ? seriesSlug(seriesLabel) : OTHER_BRAND,
                    ),
                  ],
                  [m.name],
                ]
              : [
                  ["Device", "/#gadgets"],
                  ["Brand", e.path],
                  ["Model", sellBrandPath(category, r)],
                  [m.name],
                ]
          }
        />
        <div className="relative grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-6 md:gap-10 mt-5">
          <div
            className="mp-rise mp-stage group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-b from-slate-50 via-white to-brand-50/40 flex items-center justify-center p-6 sm:p-8 h-64 sm:h-80"
            style={{ "--d": "0.05s" }}
          >
            <span className="mp-glow" aria-hidden="true" />
            <span className="mp-ring" aria-hidden="true" />
            <span
              className="mp-spark"
              style={{ "--x": "18%", "--y": "22%", "--t": "0s" }}
              aria-hidden="true"
            />
            <span
              className="mp-spark"
              style={{ "--x": "80%", "--y": "30%", "--t": "0.8s" }}
              aria-hidden="true"
            />
            <span
              className="mp-spark"
              style={{ "--x": "72%", "--y": "78%", "--t": "1.6s" }}
              aria-hidden="true"
            />
            <span
              className="mp-spark"
              style={{ "--x": "24%", "--y": "70%", "--t": "2.2s" }}
              aria-hidden="true"
            />
            <img
              src={modelImage(category, m.name, r.key)}
              alt={m.name}
              className="mp-float relative max-w-full max-h-full object-contain drop-shadow-xl transition duration-500 group-hover:scale-105"
            />
          </div>
          <div className="min-w-0">
            <span
              className="mp-rise inline-flex h-10 items-center rounded-xl bg-white border border-slate-100 shadow-xs px-3"
              style={{ "--d": "0.15s" }}
            >
              <BrandLogo brand={r} />
            </span>
            <h1
              className="mp-rise mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900"
              style={{ "--d": "0.25s" }}
            >
              {m.name}
            </h1>
            {seriesLabel && (
              <p
                className="mp-rise mt-2 inline-flex text-xs font-semibold text-brand-700 bg-brand-50 border border-brand-100 px-2.5 py-0.5 rounded-full"
                style={{ "--d": "0.32s" }}
              >
                {seriesLabel.replace(/\s*\(.*\)$/, "")} series
              </p>
            )}
            {listed && (
              <div className="mp-rise mt-6" style={{ "--d": "0.38s" }}>
                <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <span
                    aria-hidden="true"
                    className="w-1 h-4 rounded-full bg-brand-500"
                  />
                  Choose your variant
                </p>
                <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  RAM / Storage
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {listed.map((v, idx) => {
                    const on = v === variant;
                    return (
                      <button
                        key={`${v.ram}/${v.storage}`}
                        type="button"
                        style={{ "--d": `${0.45 + idx * 0.05}s` }}
                        onClick={() => setVariantIdx(idx)}
                        aria-pressed={on}
                        className={`mp-pop px-4 py-2 rounded-xl border text-sm text-left transition hover:-translate-y-0.5 ${on ? "mp-select border-brand-600 bg-brand-50/60 text-brand-800 ring-1 ring-brand-600" : "border-slate-200 bg-white text-slate-700 hover:border-brand-500"}`}
                      >
                        <span className={on ? "font-bold" : ""}>
                          {[v.ram, v.storage].filter(Boolean).join(" / ")}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            {!listed && pickers.length > 0 && (
              <p
                className="mp-rise mt-6 flex items-center gap-2 text-sm font-bold text-slate-900"
                style={{ "--d": "0.38s" }}
              >
                <span
                  aria-hidden="true"
                  className="w-1 h-4 rounded-full bg-brand-500"
                />
                Choose your variant
              </p>
            )}
            {!listed && pickers.map(([key, label], row) => (
              <div
                key={key}
                className="mp-rise mt-3"
                style={{ "--d": `${0.45 + row * 0.1}s` }}
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {label}
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {variants[key].opts.map((o, idx) => (
                    <button
                      key={o}
                      type="button"
                      style={{ "--d": `${0.5 + row * 0.1 + idx * 0.05}s` }}
                      onClick={() => setPicked((p) => ({ ...p, [key]: idx }))}
                      aria-pressed={idx === picked[key]}
                      className={`mp-pop px-4 py-2 rounded-xl border text-sm transition hover:-translate-y-0.5 ${idx === picked[key] ? "mp-select border-brand-600 bg-brand-50/60 font-bold text-brand-800 ring-1 ring-brand-600" : "border-slate-200 bg-white text-slate-700 hover:border-brand-500"}`}
                    >
                      {o}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <div className="base-quote" aria-live="polite">
              {shownPrice > 0 && <div><span>Base price</span><strong>{formatPrice(shownPrice)}</strong></div>}
              {shownPrice > 0 && <div><span>Initial offer up to</span><strong>{formatPrice(offerLimit(shownPrice))}</strong></div>}
              <p>{shownPrice > 0 ? "The estimate is lower after used-device and condition deductions." : "We’ll confirm the price after checking your device."}</p>
            </div>
            <Link
              to={quoteUrl}
              className="mp-rise mp-cta relative overflow-hidden mt-4 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold shadow-lg shadow-brand-500/25 hover:-translate-y-0.5 transition"
              style={{ "--d": "0.8s" }}
            >
              Continue to details{" "}
              <i className="mp-arrow fa-solid fa-arrow-right text-xs" />
            </Link>
          </div>
        </div>
      </section>
      <SellingSteps />
      {others.length > 0 && (
        <section
          className="reveal max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 mb-10 rounded-3xl border border-slate-200/70 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] p-5 sm:p-6"
          aria-label={`More ${r.name} models`}
        >
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-slate-900">
              <span
                aria-hidden="true"
                className="w-1 h-5 rounded-full bg-brand-500"
              />
              More {r.name} models
            </h2>
            <Link
              to={sellBrandPath(category, r)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900 hover:bg-brand-600 text-xs font-bold text-white shadow-sm transition"
            >
              All models <i className="fa-solid fa-arrow-right text-[10px]" />
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto custom-scrollbar pt-1 pb-3 -mx-1 px-1">
            {others.map((w, idx) => (
              <Link
                key={w.name}
                to={sellModelPath(category, r, w.name)}
                style={{ "--d": `${1.1 + Math.min(idx, 10) * 0.06}s` }}
                className="mp-rise group shrink-0 w-36 flex flex-col items-center text-center p-3 rounded-2xl border border-slate-200/80 hover:border-brand-500 bg-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70 duration-300"
              >
                <img
                  src={modelImage(category, w.name, r.key)}
                  alt={w.name}
                  loading="lazy"
                  className="related-model h-20 w-full object-contain rounded-xl bg-gradient-to-b from-slate-50 to-white p-1.5 transition duration-300 group-hover:scale-105"
                />
                <span className="mt-2 text-xs font-semibold text-slate-900 line-clamp-2">
                  {w.name}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
