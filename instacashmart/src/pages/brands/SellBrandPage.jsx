import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { BackToHome } from "../../components/BackToHome";
import { BrandLogo } from "../../components/BrandLogo";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { ModelChooser } from "../../components/ModelChooser";
import {
  OTHER_BRAND,
  brandModels,
  newestFirst,
  resolveSellBrand,
  sellBrandPath,
  sellModelPath,
  sellPage,
  sellSeriesPath,
  seriesModels,
  seriesSlug,
} from "../../data/sellBrands";
import { modelImage, useAdminModels } from "../../data/sellModels";
import { OtherDeviceModal } from "./OtherDeviceModal";

export function SellBrandPage({ category }) {
  const e = sellPage(category);
  const { brand = "" } = useParams();
  const [search] = useSearchParams();
  const resolvedBrand = resolveSellBrand(category, brand, search);
  const adminModels = useAdminModels();
  const r = resolvedBrand
    ? {
        ...resolvedBrand,
        series: [
          ...new Set([
            ...(resolvedBrand.series || []),
            ...adminModels
              .filter(
                (model) =>
                  model.category === category &&
                  model.brand === resolvedBrand.key &&
                  model.series?.trim(),
              )
              .map((model) => model.series.trim()),
          ]),
        ],
      }
    : null;
  const [a, setA] = useState("");
  const [i, setI] = useState(false);
  useEffect(() => {
    if (r) {
      document.title = `Sell Old ${r.name} ${e.noun[0].toUpperCase() + e.noun.slice(1)} | InstaCashMart`;
    }
    setA("");
    setI(false);
  }, [r?.key, r?.name, e]);
  if (!r) {
    return (
      <main>
        <BackToHome />
        <section className="max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-3xl border border-slate-200/70 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] p-10 text-center">
          <p className="text-lg font-extrabold text-slate-900">
            Brand not found
          </p>
          <p className="text-sm text-slate-500 mt-1">
            Pick your {e.noun}
            {e.noun.endsWith("s") ? "'" : "'s"} brand from the full list.
          </p>
          <Link
            to={e.path}
            className="inline-block mt-5 px-5 py-2.5 rounded-full bg-slate-900 hover:bg-brand-600 text-white text-xs font-bold shadow-sm transition"
          >
            All {e.noun} brands
          </Link>
        </section>
      </main>
    );
  }
  const Noun = e.noun[0].toUpperCase() + e.noun.slice(1);
  // Phones skip the series step: the brand opens straight on its models.
  const hasSeries = !!r.series && category !== "phone";
  const slug = search.get("series");
  const inSeries = hasSeries && slug ? seriesModels(category, r, slug) : null;

  const otherSeries = `Other ${r.name} ${Noun}s`;
  // Only offer a series selection when it narrows the list.
  const availableSeries = hasSeries ? [
    ...r.series.map(label => [label, seriesSlug(label)]),
    [otherSeries, OTHER_BRAND],
  ].map(([label, key]) => ({ label, key, models: seriesModels(category, r, key) }))
    .filter(group => group.models?.length) : [];
  const pickSeries = !inSeries && availableSeries.length > 1;
  const seriesName =
    inSeries &&
    (slug === OTHER_BRAND
      ? otherSeries
      : r.series.find((t) => seriesSlug(t) === slug));
  const listed = inSeries || brandModels(category, r.key);
  const P = category === "phone" ? newestFirst(listed) : listed;
  return (
    <main>
      <BackToHome />
      <section
        className="reveal relative overflow-hidden max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-3xl border border-slate-200/70 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] p-5 sm:p-8"
        aria-label={`${r.name} models`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-brand-200/30 blur-3xl"
        />
        <Breadcrumbs
          items={
            (pickSeries || inSeries)
              ? [
                  ["Device", "/#gadgets"],
                  ["Brand", e.path],
                  ["Series", pickSeries ? "" : sellBrandPath(category, r)],
                  ...(pickSeries ? [] : [["Model"]]),
                ]
              : [["Device", "/#gadgets"], ["Brand", e.path], ["Model"]]
          }
        />
        <div className="brand-title">
          <h1>{seriesName || r.name} {pickSeries ? "series" : "models"}</h1>
          <p>{pickSeries ? "Choose a series to find your model." : "Choose the model you want to sell."}</p>
        </div>
        {pickSeries ? (
          <>
            <div className="model-grid reveal-group grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 sm:gap-3 mt-4">
              {availableSeries.map(({label, key, models}) => {
                // The newest model (catalog lists newest first) pictures the series.
                const cover = models[0];
                return (
                  <Link
                    key={key}
                    to={sellSeriesPath(category, r, key)}
                    className="group min-w-0 flex flex-col items-center text-center p-3 rounded-2xl border border-slate-200/80 bg-white hover:border-brand-500 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70 duration-300"
                  >
                    <span className="flex items-center justify-center w-full h-24 sm:h-28 rounded-xl bg-gradient-to-b from-slate-50 to-slate-100/40 group-hover:from-brand-50/60 group-hover:to-white transition-colors">
                      <img src={modelImage(category, cover.name, r.key)} alt="" loading="lazy"
                        className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-105" />
                    </span>
                    {/* Zero-width space after "/" lets "(regional/legacy)" wrap inside narrow tiles. */}
                    <span className="mt-2 min-w-0 max-w-full text-[13px] sm:text-sm font-bold leading-snug text-slate-900 [overflow-wrap:anywhere]">
                      {label.replace(/\//g, "/​")}
                    </span>
                    {!models.length && <span>Type your model</span>}
                  </Link>
                );
              })}
            </div>
          </>
        ) : (
          <div className="relative mt-6">
            <ModelChooser
              key={`${r.key}-${slug || ""}`}
              brand={r.name}
              models={P.map((w) => ({
                name: w.name,
                image: modelImage(category, w.name, r.key),
                to: sellModelPath(category, r, w.name),
              }))}
              other={{ onClick: () => setI(true) }}
              renderEmpty={(q) => (
                <div className="mt-6 text-center">
                  <p className="text-sm text-slate-500">
                    No {r.name} model matches “{q}”.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setA(q);
                      setI(true);
                    }}
                    className="mt-3 px-5 py-2.5 rounded-full bg-brand-600 hover:bg-brand-700 text-sm font-bold text-white shadow-sm shadow-brand-500/20 transition"
                  >
                    Add it as another model
                  </button>
                </div>
              )}
            />
          </div>
        )}
        {i && (
          <OtherDeviceModal
            key={r.key}
            category={category}
            brand={r}
            initialModel={a}
            onClose={() => {
              setI(false);
              setA("");
            }}
          />
        )}
        {!i && (
          <p className="mt-8 pt-6 border-t border-slate-100 text-center text-xs text-slate-500">
            Don't see your model?{" "}
            <button
              type="button"
              onClick={() => setI(true)}
              className="ml-1 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900 hover:bg-brand-600 text-xs font-bold text-white shadow-sm transition"
            >
              <i className="fa-solid fa-pen-to-square text-[10px]" />
              Type your {r.name} model
            </button>
          </p>
        )}
      </section>
      <section
        className="reveal max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 mb-10 rounded-3xl border border-slate-200/70 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] p-5 sm:p-6"
        aria-label="Other brands"
      >
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-slate-900">
            <span
              aria-hidden="true"
              className="w-1 h-5 rounded-full bg-brand-500"
            />
            Other {e.noun} brands
          </h2>
          <Link
            to={e.path}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900 hover:bg-brand-600 text-xs font-bold text-white shadow-sm transition"
          >
            All brands <i className="fa-solid fa-arrow-right text-[10px]" />
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto custom-scrollbar pt-1 pb-3 -mx-1 px-1">
          {e.brands
            .filter((w) => w.key !== r.key)
            .map((w) => (
              <Link
                key={w.key}
                to={sellBrandPath(category, w)}
                aria-label={w.name}
                className="shrink-0 w-28 h-16 rounded-2xl border border-slate-200/80 bg-gradient-to-b from-slate-50 to-white hover:border-brand-500 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/70 flex items-center justify-center px-3 transition duration-300"
              >
                <BrandLogo brand={w} />
              </Link>
            ))}
        </div>
      </section>
    </main>
  );
}
