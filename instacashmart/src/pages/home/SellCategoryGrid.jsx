import { Link, useLocation, useNavigate } from "react-router-dom";
import "./showcase.css";

import { sellCategoryPath } from "../../data/sellBrands";
import { SELL_CATEGORIES, SELL_CATALOG } from "../../data/sellCatalog";
import { VEHICLE_TYPES, VEHICLE_PRICES, vehicleTypePath } from "../../data/vehicles";

import { DeviceSearch } from "../../components/layout/Header";
import { PricePreview } from "./PricePreview";
import cash from "../../assets/cash.webp";

export function SellCategoryGrid() {
  return (
    <>
      <section className="cash-stage">
        <svg className="signal-lines" aria-hidden="true" viewBox="0 0 600 360" preserveAspectRatio="none">
          {[0,1,2,3,4,5].map(i => <path key={i} transform={"translate(0," + (i * 11) + ")"}
            d="M-10 236C175 408 272 347 355 128S582 -44 637 87" />)}
        </svg>
        <div className="cash-copy">
          <h1>Sell your tech.<br/><em>Get paid.
            <svg aria-hidden="true" viewBox="0 0 220 18" fill="none">
              <path d="M3 14Q91 -1 216 8" pathLength="1" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/>
            </svg>
          </em></h1>
          <p>Free home pickup</p>
        </div>
        <div className="cash-photo" aria-hidden="true">
          <img src={cash} alt="" fetchPriority="high" />
        </div>
        <DeviceSearch />
      </section>
      <HomeCategories />
    </>
  );
}

const choices = [
  ...SELL_CATEGORIES.map(item => ({ ...item, to: sellCategoryPath(item.key) })),
  ...VEHICLE_TYPES.map(item => ({ ...item, to: vehicleTypePath(item.key) })),
];

function Arrow() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 19 19 5M6 5h13v13" />
    </svg>
  );
}

function HomeCategories() {
  return (
    <section id="gadgets" aria-labelledby="category-heading">
      <div className="section-row">
        <h2 id="category-heading">What are you selling?</h2>
        <Link to="/brands">All brands <Arrow /></Link>
      </div>
      <nav className="showcase" aria-labelledby="category-heading">
        {choices.map(item => {
          const featured = item.key === "phone" || item.key === "laptop";
          return (
            <Link key={item.key} to={item.to} data-item={item.key}
              className={featured ? "feature-category" : undefined}>
              <span>{item.tile.replace(/^Sell /, "")}</span>
              {featured ? <Arrow /> : <img src={item.tileImage || item.image} alt="" />}
            </Link>
          );
        })}
      </nav>
    </section>
  );
}

export function Categories({ heading: Heading = "h2", children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const current = choices.find(item => item.key === location.state?.selling) || choices[0];
  const { key, short, to } = current;
  const vehicles = VEHICLE_PRICES[key];
  const catalogue = vehicles || SELL_CATALOG[key].models;
  const brands = Object.keys(catalogue).filter(name => Object.keys(catalogue[name]).length);

  function select(item) {
    const preview = document.getElementById("selected-item");
    const action = preview.querySelector(".device-summary a");
    if (action.getBoundingClientRect().bottom > window.innerHeight - 100) {
      const group = document.querySelector(".category-switch");
      window.scrollBy({
        top: Math.min(group.getBoundingClientRect().top - 82,
          action.getBoundingClientRect().bottom - window.innerHeight + 125),
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
      });
    }
    if (item.key === key) return;
    navigate(location.pathname + location.search + location.hash, {
      replace: true, state: { ...location.state, selling: item.key }
    });
  }

  return (
    <section id="gadgets" aria-labelledby="category-heading">
      <div className="section-row">
        <Heading id="category-heading">What are you selling?</Heading>
        <Link to="/brands">All brands <Arrow /></Link>
      </div>
      <div role="group" aria-labelledby="category-heading" className="category-switch">
        {choices.map(item => (
          <button type="button" key={item.key} aria-pressed={item.key === key}
            onClick={() => select(item)} aria-controls="selected-item">
            <img src={item.tileImage || item.image} alt="" />
            {item.short}
          </button>
        ))}
      </div>
      <div id="selected-item" data-item={key} className="device-view">
        <div className="device-focus">
          <div className="device-portrait" key={key}>
            <img src={current.tileImage || current.image} alt="" />
          </div>
          <div className="device-summary" aria-live="polite" aria-atomic="true">
            <h3>{key === "bike" ? "Bikes & scooters" : short}</h3>
            <p>{vehicles ? "Find your vehicle or list it for sale" : "Choose your model for an estimate"}</p>
            <Link to={to} aria-label={"Choose a brand for your " + short.toLowerCase()}>
              Choose brand
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 12h16m-7-7 7 7-7 7"/>
              </svg>
            </Link>
          </div>
        </div>
        <PricePreview category={key} brands={brands} vehicles={vehicles} />
      </div>
      {!vehicles && children}
    </section>
  );
}
