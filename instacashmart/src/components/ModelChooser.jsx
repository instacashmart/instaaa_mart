import { useState } from "react";
import { Link } from "react-router-dom";
import { modelSeries } from "../lib/series";

const otherCardClass =
  "group flex flex-col items-center justify-center text-center p-3 sm:p-4 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/60 hover:border-brand-500 hover:bg-brand-50/40 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70 duration-300";

function OtherCardBody() {
  return (
    <>
      <span className="w-full h-28 sm:h-36 flex items-center justify-center">
        <span className="w-14 h-14 rounded-full bg-white border border-slate-200 shadow-sm text-brand-600 flex items-center justify-center text-xl group-hover:scale-110 transition duration-300">
          <i className="fa-solid fa-pen-to-square" />
        </span>
      </span>
      <span className="mt-3 text-sm sm:text-[15px] font-semibold text-slate-900 group-hover:text-brand-700 transition">
        Others
      </span>
      <span className="mt-1 text-[11px] text-slate-500">Type your model</span>
    </>
  );
}

// Search + "Choose by series" chips + image card grid. Each model: { name, image, cover?, note?, to }.
// `other` adds a trailing "Others" card: { onClick } or { to }.
export function ModelChooser({ vehicle = false, brand, models, renderEmpty, other }) {
  const [query, setQuery] = useState("");
  const [series, setSeries] = useState("");
  const labels = modelSeries(
    models.map((m) => m.name),
    brand,
  );
  const groups = [...new Set(labels)];
  const showSeries = groups.length > 1 && groups.length < models.length;
  const q = query.trim().toLowerCase();
  const shown = models.filter(
    (m, i) =>
      (!series || labels[i] === series) &&
      (!q || m.name.toLowerCase().includes(q)),
  );
  return (
    <div>
      <div className="relative">
        <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-brand-600 pointer-events-none" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for model"
          aria-label={`Search ${brand} models`}
          className="w-full pl-11 pr-4 py-3.5 text-sm bg-white border border-slate-200 rounded-2xl shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition"
        />
      </div>
      {showSeries && (
        <>
          <h2 className="mt-8 flex items-center gap-2 text-base sm:text-lg font-bold text-slate-900">
            <span
              aria-hidden="true"
              className="w-1 h-5 rounded-full bg-brand-500"
            />
            Choose by series
          </h2>
          <div className="flex gap-2 overflow-x-auto custom-scrollbar pb-3 mt-3">
            {["", ...groups].map((g) => {
              const active = g === series;
              return (
                <button
                  key={g || "all"}
                  type="button"
                  onClick={() => setSeries(g)}
                  aria-pressed={active}
                  className={`shrink-0 min-w-[88px] px-4 py-2.5 rounded-full border text-sm whitespace-nowrap transition ${active ? "border-slate-900 bg-slate-900 text-white font-bold shadow-sm" : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"}`}
                >
                  {g || "All"}
                </button>
              );
            })}
          </div>
        </>
      )}
      <h2 className="mt-8 flex items-center gap-2 text-base sm:text-lg font-bold text-slate-900">
        <span
          aria-hidden="true"
          className="w-1 h-5 rounded-full bg-brand-500"
        />
        Choose your model
      </h2>
      {shown.length || (other && !(renderEmpty && q)) ? (
        <div data-vehicle={vehicle || undefined} className="model-grid reveal-group grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 mt-4">
          {shown.map((m) => (
            <Link
              key={m.name}
              to={m.to}
              className="group flex flex-col items-center text-center p-3 sm:p-4 rounded-2xl border border-slate-200/80 bg-white hover:border-brand-500 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70 duration-300"
            >
              <span className="w-full h-28 sm:h-36 flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-slate-50 to-slate-100/40 group-hover:from-brand-50/60 group-hover:to-white transition-colors">
                <img
                  src={m.image}
                  alt=""
                  loading="lazy"
                  className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
                />
              </span>
              <span className="mt-3 text-sm sm:text-[15px] font-semibold text-slate-900 leading-snug group-hover:text-brand-700 transition">
                {m.name}
              </span>
              {m.note && (
                <span className="mt-1 text-[11px] font-bold text-brand-700">
                  {m.note}
                </span>
              )}
            </Link>
          ))}
          {other &&
            (other.to ? (
              <Link to={other.to} className={otherCardClass}>
                <OtherCardBody />
              </Link>
            ) : (
              <button
                type="button"
                onClick={other.onClick}
                className={otherCardClass}
              >
                <OtherCardBody />
              </button>
            ))}
        </div>
      ) : (
        renderEmpty?.(query.trim())
      )}
    </div>
  );
}
