import { useEffect, useMemo, useState } from "react";
import { SectionHeading } from "../../components/SectionHeading";
import { useApp } from "../../context/AppContext";
import { searchTokens } from "../../data/accessories";
import { CATEGORY_IMAGES, TRENDING_FILTERS } from "../../data/site";
import { formatPrice } from "../../lib/format";
import { useStoreList } from "../../lib/store";
import { homeSectionClass } from "./sectionClass";

export function TrendingDevices({ query = "" }) {
  const [A, setA] = useState("all");
  const { openBuy } = useApp();
  const r = useStoreList("trending");
  const a = useMemo(() => {
    const i = new Set(r.map((f) => f.cat).filter(Boolean));
    return TRENDING_FILTERS.filter((f) => f.key === "all" || i.has(f.key));
  }, [r]);
  useEffect(() => {
    if (A !== "all" && !a.some((i) => i.key === A)) {
      setA("all");
    }
  }, [A, a]);
  const queryTokens = searchTokens(query);
  const n = r.filter((item) => {
    const searchable = searchTokens(
      `${item.name} ${item.brand} ${item.model || ""} ${item.specs || ""}`,
    ).join(" ");
    return (
      (A === "all" || item.cat === A) &&
      queryTokens.every((token) => searchable.includes(token))
    );
  });
  return (
    <section
      id="trending-devices"
      className={`${homeSectionClass} reveal py-8 lg:py-10`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-4">
          <SectionHeading
            accent
            eyebrow={query ? "Search Results" : "High Demand This Week"}
            title={
              query
                ? `Devices matching “${query}”`
                : "Trending Devices With Highest Resale Value"
            }
            className=""
          >
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Get immediate top-dollar buyback quotes for these popular models
            </p>
          </SectionHeading>
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100/80 self-start sm:self-auto">
            {a.map((i) => (
              <button
                key={i.key}
                type="button"
                onClick={() => setA(i.key)}
                aria-pressed={A === i.key}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${A === i.key ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"}`}
              >
                {i.label}
              </button>
            ))}
          </div>
        </div>
        {n.length === 0 ? (
          <div className="py-12 text-center text-sm text-slate-400 border border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
            {query
              ? `No trending devices match “${query}”. Try another device name.`
              : "No trending devices found in this category."}
          </div>
        ) : (
          <div className="reveal-group grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {n.map((i) => {
              const f = CATEGORY_IMAGES[i.cat];
              const P = i.image || f;
              return (
                <div
                  key={i.id || i.name}
                  className="group bg-white rounded-2xl border border-slate-200/80 hover:border-brand-500 p-4 sm:p-5 shadow-xs transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70 duration-300 flex flex-col justify-between h-full glow-card"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3 gap-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 truncate max-w-[120px]">
                        {i.brand}
                      </span>
                      {i.badge && (
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${i.badgeClass || "text-amber-700 bg-amber-50"}`}
                        >
                          {i.badge}
                        </span>
                      )}
                    </div>
                    <div className="h-36 flex items-center justify-center p-3 mb-4 bg-gradient-to-b from-slate-50 to-slate-100/40 rounded-xl overflow-hidden group-hover:from-brand-50/60 group-hover:to-white transition-colors">
                      {P ? (
                        <img
                          src={P}
                          alt={i.name}
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                      ) : (
                        <i
                          className={`fa-solid ${i.icon || "fa-mobile-screen"} text-slate-700 text-4xl group-hover:scale-110 transition-transform`}
                        />
                      )}
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm line-clamp-2 leading-snug">
                      {i.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 truncate">
                      {i.specs || `${i.brand} device`}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] text-slate-400 block font-medium">
                        Get Up To
                      </span>
                      <span className="text-lg font-extrabold text-brand-600 tracking-tight">
                        {formatPrice(i.price)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        openBuy({
                          name: i.name,
                          category: i.cat || "phone",
                          price: i.price,
                          specs: i.specs || `${i.brand} device`,
                          grade: "Certified",
                          image: P,
                          icon: i.icon || "fa-mobile-screen",
                        })
                      }
                      className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-brand-600 text-white font-bold text-xs shadow-sm transition shrink-0"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
