import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BackToHome } from "../../components/BackToHome";
import { BrandLogo } from "../../components/BrandLogo";
import { brandModels, sellBrandPath, sellPage } from "../../data/sellBrands";
import { useAdminModels } from "../../data/sellModels";
import { OtherDeviceModal } from "./OtherDeviceModal";

export function SellCategoryPage({ category }) {
  const e = sellPage(category);
  const [t, setT] = useState("");
  const [a, setA] = useState(false);
  const i = useAdminModels();
  const f = useMemo(
    () =>
      e.brands.map((j) => {
        const w = brandModels(category, j.key);
        return { ...j, count: w.length };
      }),
    [e, category, i],
  );
  const c = t.trim().toLowerCase();
  const l = c
    ? f.filter(
        (j) =>
          j.name.toLowerCase().includes(c) ||
          brandModels(category, j.key).some((w) =>
            w.name.toLowerCase().includes(c),
          ),
      )
    : f;
  return (
    <main>
      <BackToHome />
      <section className="reveal relative overflow-hidden max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-3xl border border-slate-200/70 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] bg-gradient-to-br from-brand-50/70 via-white to-white p-5 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-brand-200/30 blur-3xl"
        />
        <nav
          aria-label="Breadcrumb"
          className="relative flex items-center gap-2 text-xs font-semibold text-slate-500"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 hover:text-brand-700"
          >
            <i className="fa-solid fa-house text-[10px]" />
            Home
          </Link>
          <i className="fa-solid fa-chevron-right text-[9px] text-slate-400" />
          <span className="text-brand-700">{e.crumb}</span>
        </nav>
        <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-6 mt-5">
          <div className="max-w-2xl">
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Choose your brand
            </h1>
          </div>
          <div className="relative w-full lg:w-96">
            <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none" />
            <input
              type="search"
              value={t}
              onChange={(j) => setT(j.target.value)}
              placeholder={`Brand or model, ${e.searchHint}`}
              aria-label="Search brand or model"
              className="w-full pl-11 pr-4 py-3.5 text-sm bg-white border border-slate-200 rounded-2xl shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition"
            />
          </div>
        </div>
      </section>
      <section
        className="max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 mb-10 rounded-3xl border border-slate-200/70 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] p-5 sm:p-8"
        aria-label={`${e.noun} brands`}
      >
        {l.length ? (
          <div className="logo-grid reveal-group grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {l.map((j) => (
              <Link
                key={j.key}
                to={sellBrandPath(category, j)}
                className="group flex flex-col items-center text-center p-4 sm:p-5 rounded-2xl border border-slate-200/80 bg-gradient-to-b from-slate-50 to-white hover:border-brand-500 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70 duration-300"
              >
                <span className="h-16 w-full flex items-center justify-center rounded-xl bg-white border border-slate-100 shadow-xs px-3 group-hover:scale-105 transition duration-300">
                  <BrandLogo brand={j} />
                </span>
                <span className="mt-3 text-sm font-bold text-slate-900 group-hover:text-brand-700 transition">
                  {j.name}
                </span>
              </Link>
            ))}
            <button
              type="button"
              onClick={() => setA(true)}
              aria-expanded={a}
              className={`group flex flex-col items-center justify-center text-center p-4 sm:p-5 rounded-2xl border-2 border-dashed transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70 duration-300 ${a ? "border-brand-500 bg-brand-50/60" : "border-slate-300 bg-slate-50/60 hover:border-brand-500 hover:bg-brand-50/40"}`}
            >
              <span className="h-16 w-full flex items-center justify-center">
                <span className="w-12 h-12 rounded-full bg-white border border-slate-200 text-brand-600 flex items-center justify-center text-lg group-hover:scale-105 transition">
                  <i className="fa-solid fa-pen-to-square" />
                </span>
              </span>
              <span className="mt-3 text-sm font-bold text-slate-900 group-hover:text-brand-700 transition">
                Others
              </span>
              <span className="text-[11px] text-slate-500 mt-0.5">
                Type your brand
              </span>
              <span className="mt-2 text-[11px] font-bold text-slate-600 bg-white border border-slate-200 px-2.5 py-0.5 rounded-full">
                Price on inspection
              </span>
            </button>
          </div>
        ) : (
          <div className="py-12 text-center">
            <span className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center text-xl">
              <i className="fa-solid fa-magnifying-glass" />
            </span>
            <p className="text-base font-extrabold text-slate-900">
              No brand or model matches “{t}”
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Check the spelling, or type your brand below.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setA(true)}
                className="px-5 py-2.5 rounded-full bg-brand-600 hover:bg-brand-700 text-sm font-bold text-white shadow-sm shadow-brand-500/20 transition"
              >
                Type your brand
              </button>
              <button
                type="button"
                onClick={() => setT("")}
                className="px-5 py-2.5 rounded-full border border-slate-200 text-sm font-bold text-slate-900 hover:border-slate-900 transition"
              >
                Show all brands
              </button>
            </div>
          </div>
        )}
        {a && (
          <OtherDeviceModal
            key={category}
            category={category}
            initialBrand={l.length ? "" : t.trim()}
            onClose={() => setA(false)}
          />
        )}
        {!a && (
          <p className="mt-8 pt-6 border-t border-slate-100 text-center text-xs text-slate-500">
            Can't find your brand?{" "}
            <button
              type="button"
              onClick={() => setA(true)}
              className="ml-1 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900 hover:bg-brand-600 font-bold text-white shadow-sm transition"
            >
              <i className="fa-solid fa-pen-to-square text-[10px]" />
              Type your brand
            </button>
          </p>
        )}
      </section>
    </main>
  );
}
