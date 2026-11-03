import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { BackToHome } from "../../components/BackToHome";
import { BrandLogo } from "../../components/BrandLogo";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import {
  estimateVehiclePrice,
  slugify,
  useVehicles,
  vehicleBrandModels,
  vehicleBrandPath,
  vehicleBrandsWithCounts,
  vehicleModelPath,
  vehicleType,
  vehicleTypePath,
} from "../../data/vehicles";
import { formatPriceShort } from "../../lib/format";
import { ContactSellerModal } from "./ContactSellerModal";
import { sellVehicleUrl } from "./VehicleBrandsPage";
import { VehicleCard } from "./VehicleCard";

const RESALE_AGES = [1, 3, 5];

export function VehicleModelPage({ type }) {
  const e = vehicleType(type);
  const { brand = "", model = "" } = useParams();
  const vehicles = useVehicles();
  const brands = useMemo(
    () => vehicleBrandsWithCounts(vehicles, type),
    [vehicles, type],
  );
  const n = brands.find((b) => slugify(b.key) === brand);
  const models = n ? vehicleBrandModels(vehicles, type, n.key) : [];
  const m = models.find((x) => slugify(x.name) === model);
  const [contact, setContact] = useState(null);
  useEffect(() => {
    if (n && m) {
      document.title = `${n.name} ${m.name} – Price, Resale Value & Listings | InstaCashMart`;
    }
  }, [n?.key, m?.name]);
  if (!m) {
    return (
      <main>
        <BackToHome />
        <section className="max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-lg font-extrabold text-slate-900">
            Model not found
          </p>
          <Link
            to={n ? vehicleBrandPath(type, n.key) : vehicleTypePath(type)}
            className="inline-block mt-5 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold"
          >
            {n ? `All ${n.name} models` : `All ${e.short.toLowerCase()} brands`}
          </Link>
        </section>
      </main>
    );
  }
  const year = new Date().getFullYear();
  const avgKm = type === "car" ? 12000 : 8000;
  const resale = m.newPrice
    ? RESALE_AGES.map((age) => ({
        age,
        range: estimateVehiclePrice({
          type,
          brand: n.key,
          model: m.name,
          year: year - age,
          km: age * avgKm,
          owners: "1st",
        }),
      }))
    : [];
  const from = m.listings.length
    ? Math.min(...m.listings.map((v) => v.price))
    : 0;
  const others = models.filter((x) => x.name !== m.name);
  return (
    <main>
      <BackToHome />
      <section className="reveal max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
        <Breadcrumbs
          items={[
            [e.short, vehicleTypePath(type)],
            ["Brand", vehicleTypePath(type)],
            ["Model", vehicleBrandPath(type, n.key)],
            [m.name],
          ]}
        />
        <div className="grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-6 md:gap-10 mt-5">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 flex items-center justify-center overflow-hidden h-64 sm:h-80">
            <img
              src={m.image || e.image}
              alt={`${n.name} ${m.name}`}
              className={
                m.image ? "w-full h-full object-cover" : "w-3/4 h-3/4 object-contain"
              }
            />
          </div>
          <div className="min-w-0">
            <span className="inline-flex h-8 items-center">
              <BrandLogo brand={n} />
            </span>
            <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              {n.name} {m.name}
            </h1>
            <div className="flex flex-wrap gap-2 mt-3">
              {m.newPrice && (
                <span className="px-3 py-1.5 rounded-full bg-slate-100 text-xs font-bold text-slate-700">
                  New: {formatPriceShort(m.newPrice)}
                </span>
              )}
              <span className="px-3 py-1.5 rounded-full bg-brand-50 border border-brand-200 text-xs font-bold text-brand-700">
                {m.listings.length
                  ? `${m.listings.length} for sale • from ${formatPriceShort(from)}`
                  : "None for sale yet"}
              </span>
            </div>
            {resale.length > 0 && (
              <>
                <p className="mt-5 text-sm font-bold text-slate-900">
                  Estimated resale value
                </p>
                <div className="mt-2 rounded-xl border border-slate-200 divide-y divide-slate-100">
                  {resale.map(({ age, range }) => (
                    <div
                      key={age}
                      className="flex items-center justify-between gap-3 px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          {year - age} model
                        </p>
                        <p className="text-xs text-slate-500">
                          {age} yr old • ~{(age * avgKm).toLocaleString("en-IN")}{" "}
                          km • 1st owner
                        </p>
                      </div>
                      <p className="text-sm font-extrabold text-slate-900">
                        {formatPriceShort(range.low)} –{" "}
                        {formatPriceShort(range.high)}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-[11px] text-slate-500">
                  Estimates for a well-kept vehicle. Get an exact figure when
                  you list it.
                </p>
              </>
            )}
            <div className="flex flex-col sm:flex-row gap-3 mt-5">
              <Link
                to={sellVehicleUrl(type, n.key, m.name)}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold transition"
              >
                Sell your {m.name}{" "}
                <i className="fa-solid fa-arrow-right text-xs" />
              </Link>
              {m.listings.length > 0 && (
                <a
                  href="#listings"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-slate-300 hover:border-slate-900 text-sm font-bold text-slate-900 transition"
                >
                  View {m.listings.length} for sale
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
      <section
        id="listings"
        className="max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
        aria-label={`${m.name} for sale`}
      >
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 mb-4">
          {n.name} {m.name} for sale{" "}
          <span className="text-slate-400 font-semibold">
            ({m.listings.length})
          </span>
        </h2>
        {m.listings.length ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
            {m.listings.map((v) => (
              <VehicleCard
                key={v.id}
                vehicle={v}
                onContact={() => setContact(v)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 py-12 px-6 text-center">
            <p className="text-base font-extrabold text-slate-900">
              No {m.name} for sale right now
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Have one? List it for free and reach buyers.
            </p>
          </div>
        )}
      </section>
      {others.length > 0 && (
        <section
          className="reveal max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
          aria-label={`More ${n.name} models`}
        >
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2 className="text-sm font-extrabold text-slate-900">
              More {n.name} models
            </h2>
            <Link
              to={vehicleBrandPath(type, n.key)}
              className="text-xs font-bold text-brand-700 hover:text-brand-800"
            >
              All models <i className="fa-solid fa-arrow-right text-[10px]" />
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto custom-scrollbar pb-2">
            {others.map((x) => (
              <Link
                key={x.name}
                to={vehicleModelPath(type, n.key, x.name)}
                className="shrink-0 w-36 flex flex-col items-center text-center p-2 rounded-xl border border-slate-200 hover:border-brand-500 bg-white transition"
              >
                <span className="h-20 w-full rounded-lg overflow-hidden bg-slate-50 flex items-center justify-center">
                  <img
                    src={x.image || e.image}
                    alt={x.name}
                    loading="lazy"
                    className={
                      x.image
                        ? "w-full h-full object-cover"
                        : "w-3/4 h-3/4 object-contain"
                    }
                  />
                </span>
                <span className="mt-2 text-xs font-semibold text-slate-900 line-clamp-2">
                  {x.name}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
      {contact && (
        <ContactSellerModal
          vehicle={contact}
          onClose={() => setContact(null)}
        />
      )}
    </main>
  );
}
