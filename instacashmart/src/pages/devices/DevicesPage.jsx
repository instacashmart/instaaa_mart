import { Link } from "react-router-dom";
import { BackToHome } from "../../components/BackToHome";
import { SELL_CATEGORIES } from "../../data/sellCatalog";
import { sellCategoryPath } from "../../data/sellBrands";
import { VEHICLE_TYPES, vehicleTypePath } from "../../data/vehicles";

export function DevicesPage() {
  const devices = [
    ...SELL_CATEGORIES.map((category) => ({
      key: category.key,
      label: category.label,
      tile: category.tile,
      image: category.image,
      icon: category.icon,
      to: sellCategoryPath(category.key),
    })),
    ...VEHICLE_TYPES.map((vehicle) => ({
      key: vehicle.key,
      label: vehicle.label,
      tile: `Sell ${vehicle.tile}`,
      image: vehicle.tileImage || vehicle.image,
      icon: vehicle.icon,
      to: vehicleTypePath(vehicle.key),
    })),
  ];

  return (
    <main>
      <BackToHome />
      <section className="reveal max-w-7xl mx-3 sm:mx-4 xl:mx-auto mt-4 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Sell with InstaCashMart
          </p>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Which device would you like to sell?
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Choose a category to browse brands and models and get your exact
            value.
          </p>
        </div>

        <div
          className="reveal-group grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 mt-6"
          aria-label="Devices available to sell"
        >
          {devices.map((device) => (
            <Link
              key={device.key}
              to={device.to}
              className="group flex flex-col items-center rounded-2xl border border-slate-200 bg-slate-50/60 p-4 text-center transition hover:border-brand-500 hover:bg-brand-50/30 hover:shadow-md"
            >
              <img
                src={device.image}
                alt=""
                className="h-20 w-20 object-contain transition group-hover:scale-110"
              />
              <span className="mt-3 text-sm font-bold text-slate-900 transition group-hover:text-brand-700">
                {device.tile}
              </span>
              <span className="mt-1 text-xs text-slate-500">
                {device.label}
              </span>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-brand-700">
                Choose device <i className="fa-solid fa-arrow-right text-[10px]" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
