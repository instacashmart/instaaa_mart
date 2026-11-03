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
        <section className="max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-lg font-extrabold text-slate-900">
            Brand not found
          </p>
          <p className="text-sm text-slate-500 mt-1">
            Pick your {e.noun}
            {e.noun.endsWith("s") ? "'" : "'s"} brand from the full list.
          </p>
          <Link
            to={e.path}
            className="inline-block mt-5 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold"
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
  const pickSeries = hasSeries && !inSeries;
  const otherSeries = `Other ${r.name} ${Noun}s`;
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
        className="reveal max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8"
        aria-label={`${r.name} models`}
      >
        <Breadcrumbs
          items={
            hasSeries
              ? [
                  ["Device", "/#gadgets"],
                  ["Brand", e.path],
                  ["Series", pickSeries ? "" : sellBrandPath(category, r)],
                  ...(pickSeries ? [] : [["Model"]]),
                ]
              : [["Device", "/#gadgets"], ["Brand", e.path], ["Model"]]
          }
        />
        <div className="flex items-center gap-4 mt-5">
          <span className="hidden sm:flex w-24 h-16 shrink-0 rounded-xl border border-slate-200 bg-white items-center justify-center p-2">
            <BrandLogo brand={r} />
          </span>
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
              {seriesName
                ? slug === OTHER_BRAND
                  ? `Sell ${seriesName} Online At Best Price`
                  : `Sell Old ${r.name} ${seriesName.replace(/\s*\(.*\)$/, "")} Online At Best Price`
                : `Sell Old ${r.name} ${Noun} Online At Best Price`}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              {P.length
                ? `${P.length} models • `
                : "Choose Others and type your model • "}
              Free doorstep pickup & instant payment
            </p>
          </div>
        </div>
        {pickSeries ? (
          <>
            <h2 className="mt-7 text-lg sm:text-xl font-bold text-slate-900">
              Select Series
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Pick the series your {r.name} {e.noun} belongs to.
            </p>
            <div className="reveal-group grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 sm:gap-3 mt-4">
              {[
                ...r.series.map((t) => [t, seriesSlug(t)]),
                [otherSeries, OTHER_BRAND],
              ].map(([label, key]) => {
                const models = seriesModels(category, r, key) || [];
                // The newest model (catalog lists newest first) pictures the series.
                const cover = models[0];
                return (
                  <Link
                    key={key}
                    to={sellSeriesPath(category, r, key)}
                    className="group min-w-0 flex flex-col items-center text-center p-3 rounded-xl border border-slate-200 bg-white hover:border-brand-500 hover:shadow-sm transition"
                  >
                    <span className="flex items-center justify-center w-full h-24 sm:h-28 rounded-lg bg-slate-50">
                      {cover ? (
                        <img
                          src={modelImage(category, cover.name, r.key)}
                          alt=""
                          loading="lazy"
                          className="max-h-full max-w-full object-contain p-1.5 transition group-hover:scale-105"
                        />
                      ) : (
                        <i className="fa-solid fa-mobile-screen-button text-3xl text-slate-300" />
                      )}
                    </span>
                    {/* Zero-width space after "/" lets "(regional/legacy)" wrap inside narrow tiles. */}
                    <span className="mt-2 min-w-0 max-w-full text-[13px] sm:text-sm font-bold leading-snug text-slate-900 [overflow-wrap:anywhere]">
                      {label.replace(/\//g, "/​")}
                    </span>
                    <span className="mt-0.5 text-[11px] sm:text-xs text-slate-500">
                      {models.length
                        ? `${models.length} ${models.length === 1 ? "model" : "models"}`
                        : "Type your model"}
                    </span>
                  </Link>
                );
              })}
            </div>
          </>
        ) : (
          <div className="mt-6">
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
                    className="mt-3 px-5 py-2.5 rounded-full bg-brand-600 hover:bg-brand-700 text-sm font-bold text-white transition"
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
          <p className="mt-6 pt-5 border-t border-slate-100 text-center text-xs text-slate-500">
            Don't see your model?{" "}
            <button
              type="button"
              onClick={() => setI(true)}
              className="font-bold text-brand-700 hover:text-brand-800"
            >
              Type your {r.name} model
            </button>
          </p>
        )}
      </section>
      <section
        className="reveal max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
        aria-label="Other brands"
      >
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="text-sm font-extrabold text-slate-900">
            Other {e.noun} brands
          </h2>
          <Link
            to={e.path}
            className="text-xs font-bold text-brand-700 hover:text-brand-800"
          >
            All brands <i className="fa-solid fa-arrow-right text-[10px]" />
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto custom-scrollbar pb-2">
          {e.brands
            .filter((w) => w.key !== r.key)
            .map((w) => (
              <Link
                key={w.key}
                to={sellBrandPath(category, w)}
                aria-label={w.name}
                className="shrink-0 w-28 h-16 rounded-xl border border-slate-200 hover:border-brand-500 bg-white flex items-center justify-center px-3 transition"
              >
                <BrandLogo brand={w} />
              </Link>
            ))}
        </div>
      </section>
    </main>
  );
}
