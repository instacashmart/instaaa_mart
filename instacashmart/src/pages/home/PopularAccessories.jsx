import { useMemo } from "react";
import { ProductThumb } from "../../components/ProductThumb";
import { useApp } from "../../context/AppContext";
import {
  categoryIcon,
  discountPercent,
  sellerOf,
} from "../../data/accessories";
import { formatPrice } from "../../lib/format";
import { useStoreList } from "../../lib/store";

export function PopularAccessories() {
  const { openBuy, goToStore } = useApp();
  const t = useStoreList("popular");
  const r = useMemo(
    () =>
      t.map((a) => ({
        ...a,
        price: Number(a.price),
        mrp: Number(a.mrp) || Number(a.price),
        icon: a.icon || categoryIcon(a.category),
        grade: a.grade || "New",
      })),
    [t],
  );
  if (r.length) {
    return (
      <section
        className="max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-6"
        aria-label="Popular accessories"
      >
        <div className="reveal rounded-3xl border border-slate-200/70 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04),0_8px_24px_-12px_rgba(15,23,42,0.08)] p-5 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="w-1 h-6 rounded-full bg-brand-500"
                />
                Popular accessories
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Top-rated chargers, cases, earbuds and more
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                goToStore({
                  category: "all",
                })
              }
              className="self-start sm:self-auto shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 hover:bg-brand-600 text-xs font-bold text-white shadow-sm transition"
            >
              Shop all accessories{" "}
              <i className="fa-solid fa-arrow-right text-[10px]" />
            </button>
          </div>
          <div className="reveal-group flex gap-3 sm:gap-4 overflow-x-auto custom-scrollbar pt-1 pb-3 -mx-1 px-1">
            {r.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => openBuy(a)}
                className="group shrink-0 w-40 sm:w-48 text-left rounded-2xl border border-slate-200/80 hover:border-brand-500 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70 duration-300 overflow-hidden bg-white"
              >
                <span className="relative block aspect-square bg-gradient-to-b from-slate-50 to-slate-100 overflow-hidden">
                  <ProductThumb
                    product={a}
                    boxClass="w-full h-full group-hover:scale-105 transition duration-500"
                    iconClass="text-5xl"
                  />
                  {discountPercent(a) > 0 && (
                    <span className="absolute top-2 left-2 text-[11px] font-bold px-2 py-0.5 rounded-full bg-brand-600 text-white shadow-sm">
                      {discountPercent(a)}% off
                    </span>
                  )}
                </span>
                <span className="block p-3">
                  <span className="block text-xs font-bold text-slate-900 leading-snug line-clamp-2 min-h-[2rem]">
                    {a.name}
                  </span>
                  <span className="mt-1.5 flex items-baseline gap-2">
                    <span className="text-base font-extrabold text-slate-900">
                      {formatPrice(a.price)}
                    </span>
                    {a.mrp > a.price && (
                      <span className="text-[11px] text-slate-400 line-through">
                        {formatPrice(a.mrp)}
                      </span>
                    )}
                  </span>
                  <span className="block text-[11px] text-slate-500 truncate mt-0.5">
                    by {sellerOf(a).name}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }
  return null;
}
