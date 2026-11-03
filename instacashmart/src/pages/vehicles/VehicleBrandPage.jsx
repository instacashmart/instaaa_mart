import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { BackToHome } from "../../components/BackToHome";
import { BrandLogo } from "../../components/BrandLogo";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { ModelChooser } from "../../components/ModelChooser";
import {
  slugify,
  useVehicles,
  vehicleBrandModels,
  vehicleBrandPath,
  vehicleBrandsWithCounts,
  vehicleModelPath,
  vehicleType,
  vehicleTypePath,
} from "../../data/vehicles";
import { ContactSellerModal } from "./ContactSellerModal";
import { sellVehicleUrl } from "./VehicleBrandsPage";
import { VehicleCard } from "./VehicleCard";

export function VehicleBrandPage({ type }) {
  const e = vehicleType(type);
  const { brand = "" } = useParams();
  const r = useVehicles();
  const a = useMemo(() => vehicleBrandsWithCounts(r, type), [r, type]);
  const n = a.find((H) => slugify(H.key) === brand);
  const [P, setP] = useState(null);
  useEffect(() => {
    if (n) {
      document.title = `${n.name} ${e.label} – Prices & Listings | InstaCashMart`;
    }
  }, [n?.key, e]);
  if (!n) {
    return (
      <main>
        <BackToHome />
        <section className="max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-lg font-extrabold text-slate-900">
            Brand not found
          </p>
          <Link
            to={vehicleTypePath(type)}
            className="inline-block mt-5 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold"
          >
            All {e.short.toLowerCase()} brands
          </Link>
        </section>
      </main>
    );
  }
  const c = r.filter(
    (H) => H.type === type && H.brand.toLowerCase() === n.key.toLowerCase(),
  );
  const w = vehicleBrandModels(r, type, n.key);
  const p = [...new Set(c.map((H) => H.fuel).filter(Boolean))];
  const u = [...new Set(c.map((H) => H.city).filter(Boolean))];
  return (
    <main>
      <BackToHome />
      <section className="reveal max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
        <Breadcrumbs
          items={[["Home", "/"], [e.label, vehicleTypePath(type)], [n.name]]}
        />
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8 mt-5">
          <div className="w-36 h-24 shrink-0 rounded-2xl border border-slate-200 bg-white flex items-center justify-center p-3">
            <BrandLogo brand={n} large />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              {n.name} {e.label}
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              {w.length
                ? `Models: ${w.map((H) => H.name).join(", ")}`
                : `Pre-owned ${n.name} ${e.short.toLowerCase()}s`}
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="px-3 py-1.5 rounded-full bg-slate-100 text-xs font-bold text-slate-700">
                {c.length} for sale
              </span>
              <span className="px-3 py-1.5 rounded-full bg-slate-100 text-xs font-bold text-slate-700">
                {w.length} models
              </span>
            </div>
          </div>
          <Link
            to={sellVehicleUrl(type, n.key)}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold transition"
          >
            Sell your {n.name} <i className="fa-solid fa-arrow-right text-xs" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6 pt-6 border-t border-slate-100 text-xs text-slate-600">
          <p className="flex items-center gap-2">
            <i className="fa-solid fa-gas-pump text-brand-600" />{" "}
            {p.length ? p.join(", ") : "Fuel types vary by listing"}
          </p>
          <p className="flex items-center gap-2">
            <i className="fa-solid fa-location-dot text-brand-600" />{" "}
            {u.length ? `Available in ${u.join(", ")}` : "No cities yet"}
          </p>
          <p className="flex items-center gap-2">
            <i className="fa-solid fa-shield-halved text-brand-600" /> Verified
            sellers & Assured listings
          </p>
        </div>
      </section>
      {w.length > 0 && (
        <section
          className="max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
          aria-label={`${n.name} models`}
        >
          <ModelChooser
            key={n.key}
            brand={n.name}
            models={w.map((H) => ({
              name: H.name,
              image: H.image || e.image,
              cover: !!H.image,
              note: H.listings.length ? `${H.listings.length} for sale` : "",
              to: vehicleModelPath(type, n.key, H.name),
            }))}
            other={{ to: sellVehicleUrl(type, n.key) }}
          />
        </section>
      )}
      <section
        id="listings"
        className="max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
        aria-label={`${n.name} ${e.short.toLowerCase()}s for sale`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
            {n.name} {e.short.toLowerCase()}s for sale{" "}
            <span className="text-slate-400 font-semibold">({c.length})</span>
          </h2>
        </div>
        {c.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
            {c.map((H) => (
              <VehicleCard key={H.id} vehicle={H} onContact={() => setP(H)} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 py-12 px-6 text-center">
            <p className="text-base font-extrabold text-slate-900">
              No {n.name} {e.short.toLowerCase()}s for sale right now
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Have one? List it for free and reach buyers.
            </p>
            <Link
              to={sellVehicleUrl(type, n.key)}
              className="inline-block mt-5 px-5 py-2.5 rounded-full bg-brand-600 hover:bg-brand-700 text-sm font-bold text-white transition"
            >
              Sell your {n.name}
            </Link>
          </div>
        )}
      </section>
      <section
        className="reveal max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
        aria-label="Other brands"
      >
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="text-sm font-extrabold text-slate-900">
            Other {e.short.toLowerCase()} brands
          </h2>
          <Link
            to={vehicleTypePath(type)}
            className="text-xs font-bold text-brand-700 hover:text-brand-800"
          >
            All brands <i className="fa-solid fa-arrow-right text-[10px]" />
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto custom-scrollbar pb-2">
          {a
            .filter((H) => H.key !== n.key)
            .map((H) => (
              <Link
                key={H.key}
                to={vehicleBrandPath(type, H.key)}
                aria-label={H.name}
                className="shrink-0 w-32 h-16 rounded-xl border border-slate-200 hover:border-brand-500 bg-white flex items-center justify-center px-3 transition"
              >
                <BrandLogo brand={H} />
              </Link>
            ))}
        </div>
      </section>
      {P && <ContactSellerModal vehicle={P} onClose={() => setP(null)} />}
    </main>
  );
}
