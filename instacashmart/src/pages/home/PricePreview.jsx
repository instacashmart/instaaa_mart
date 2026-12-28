import { SELL_CATALOG } from "../../data/sellCatalog";
import { vehicleModelPath } from "../../data/vehicles";
import { Link } from "react-router-dom";
import { modelUrl } from "../../components/layout/SearchSuggestions";
import { searchModels } from "../../data/sellCatalog";
import { modelImage } from "../../data/sellModels";
import { formatPrice } from "../../lib/format";

const examples = {
  phone: ["Apple iPhone 15 Pro Max", "Samsung Galaxy S24 Ultra", "OnePlus 12R"],
  laptop: ['MacBook Air M2 13"', "Dell Inspiron 15 (Core i5)", "HP Pavilion 15"],
  tablet: ["iPad Air M2 (6th Gen)", "Galaxy Tab S9", 'iPad Pro 11" M2'],
};

export function PricePreview({ category, brands, vehicles }) {
  const models = vehicles
    ? brands.slice(0, 3).map(brand => {
        const model = Object.keys(vehicles[brand])[0];
        return { name: brand + " " + model, to: vehicleModelPath(category, brand, model) };
      })
    : (examples[category] || brands.slice(0, 3).map(brand =>
        SELL_CATALOG[category].models[brand][0].name
      )).map(name => searchModels(name).find(item =>
        item.category === category && item.name === name && item.price > 0
      )).filter(Boolean);

  if (!models.length) return null;
  return (
    <section className="model-examples" aria-labelledby="prices-title">
      <h3 id="prices-title">{vehicles ? "Explore models" : "Example prices"}</h3>
      {models.map(item => (
        <Link key={item.name} to={item.to || modelUrl(item)}>
          {!vehicles && <img src={modelImage(category, item.name, item.brand)} alt="" loading="lazy" />}
          <span>{item.name}</span>
          {item.price && <strong><small>Up to</small> {formatPrice(item.price)}</strong>}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
        </Link>
      ))}
      <p>{vehicles ? "Your estimate depends on the year, mileage and ownership history." : "Your estimate depends on the model, variant and condition."}</p>
    </section>
  );
}
