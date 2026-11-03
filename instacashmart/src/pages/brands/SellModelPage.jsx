import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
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
import { VARIANT_OPTIONS } from "../../data/sellCatalog";
import { modelImage, useAdminModels } from "../../data/sellModels";
import { HOW_IT_WORKS_STEPS } from "../../data/site";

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
  const variants = VARIANT_OPTIONS[category] || {};
  // RAM first, then storage, like the variant names on phone boxes ("8 GB / 128 GB").
  const pickers = [
    ["ram", "RAM"],
    ["storage", "Storage"],
  ].filter(([key]) => variants[key]);
  const defaults = () =>
    Object.fromEntries(pickers.map(([key]) => [key, variants[key].def]));
  const [picked, setPicked] = useState(defaults);
  useEffect(() => {
    if (m) {
      document.title = `Sell Old ${m.name} Online at Best Price | InstaCashMart`;
    }
    setPicked(defaults());
  }, [m?.name, category]);
  if (!m) {
    return (
      <main>
        <BackToHome />
        <section className="max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-lg font-extrabold text-slate-900">
            Model not found
          </p>
          <Link
            to={r ? sellBrandPath(category, r) : e.path}
            className="inline-block mt-5 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold"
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
    ...Object.fromEntries(
      pickers.map(([key]) => [key, variants[key].opts[picked[key]]]),
    ),
  })}`;
  const others = brandModels(category, r.key).filter((w) => w.name !== m.name);
  // The series this model belongs to, so the breadcrumb can lead back to its model list.
  const seriesLabel = r.series?.find((label) =>
    seriesModels(category, r, seriesSlug(label))?.some(
      (w) => w.name === m.name,
    ),
  );
  return (
    <main>
      <BackToHome />
      <section className="reveal max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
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
        <div className="grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-6 md:gap-10 mt-5">
          <div className="rounded-2xl border border-slate-200 bg-white flex items-center justify-center p-6 h-64 sm:h-80">
            <img
              src={modelImage(category, m.name, r.key)}
              alt={m.name}
              className="max-w-full max-h-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <span className="inline-flex h-8 items-center">
              <BrandLogo brand={r} />
            </span>
            <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Sell Old {m.name}
            </h1>
            {seriesLabel && (
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                {seriesLabel.replace(/\s*\(.*\)$/, "")} series
              </p>
            )}
            {pickers.length > 0 && (
              <p className="mt-5 text-sm font-bold text-slate-900">
                Choose your variant
              </p>
            )}
            {pickers.map(([key, label]) => (
              <div key={key} className="mt-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {label}
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {variants[key].opts.map((o, idx) => (
                    <button
                      key={o}
                      type="button"
                      onClick={() => setPicked((p) => ({ ...p, [key]: idx }))}
                      aria-pressed={idx === picked[key]}
                      className={`px-4 py-2 rounded-xl border text-sm transition ${idx === picked[key] ? "border-brand-600 bg-brand-50/40 font-bold text-slate-900" : "border-slate-200 text-slate-700 hover:border-slate-400"}`}
                    >
                      {o}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            {pickers.length > 1 && (
              <p className="mt-3 text-xs text-slate-500">
                Selected:{" "}
                <span className="font-bold text-slate-900">
                  {pickers
                    .map(([key]) => variants[key].opts[picked[key]])
                    .join(" / ")}
                </span>
              </p>
            )}
            <p className="mt-4 text-sm text-slate-500">
              Answer a few quick questions about its condition to get your exact
              price.
            </p>
            <Link
              to={quoteUrl}
              className="mt-4 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold transition"
            >
              Get Exact Value <i className="fa-solid fa-arrow-right text-xs" />
            </Link>
          </div>
        </div>
      </section>
      <section
        className="reveal max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
        aria-label="How it works"
      >
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
          How selling works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
          {HOW_IT_WORKS_STEPS.map((s, idx) => (
            <div
              key={s.title}
              className="flex gap-3 p-4 rounded-xl border border-slate-200"
            >
              <span
                className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${s.iconClass}`}
              >
                <i className={`fa-solid ${s.icon}`} />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">
                  {idx + 1}. {s.title}
                </p>
                <p className="text-xs text-slate-500 mt-0.5 line-clamp-3">
                  {s.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      {others.length > 0 && (
        <section
          className="reveal max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
          aria-label={`More ${r.name} models`}
        >
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="text-sm font-extrabold text-slate-900">
              More {r.name} models
            </h2>
            <Link
              to={sellBrandPath(category, r)}
              className="text-xs font-bold text-brand-700 hover:text-brand-800"
            >
              All models <i className="fa-solid fa-arrow-right text-[10px]" />
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto custom-scrollbar pb-2">
            {others.map((w) => (
              <Link
                key={w.name}
                to={sellModelPath(category, r, w.name)}
                className="shrink-0 w-36 flex flex-col items-center text-center p-3 rounded-xl border border-slate-200 hover:border-brand-500 bg-white transition"
              >
                <img
                  src={modelImage(category, w.name, r.key)}
                  alt={w.name}
                  loading="lazy"
                  className="h-20 w-full object-contain"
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
