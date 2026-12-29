import pickupArt from "../assets/pickup.webp";
import { Link, useSearchParams } from "react-router-dom";
import { MyOrders } from "../components/orders/MyOrders";
import { TrackOrderForm } from "../components/orders/TrackOrderForm";

function PickupGuide() {
  return (
    <section className="pickup-guide" aria-labelledby="pickup-guide-title">
      <h2 id="pickup-guide-title">How pickup works</h2>
      <ol>
        {["Request sent", "Technician assigned", "Device checked", "Payment sent"].map(label => (
          <li key={label}>
            <span aria-hidden="true" />
            {label}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function TrackPage() {
  const [A, e] = useSearchParams();
  const initialId = A.get("id") || "";
  const onSelect = (a) => {
    e({
      id: a,
    });
    document.getElementById("trackingInput")?.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      block: "center",
    });
  };
  return (
    <main className="account-screen tracking-screen">
      <section id="track" className="pickup-lookup">
        <div className="pickup-cover">
          <img src={pickupArt} alt="" fetchPriority="high" />
        </div>
        <div className="pickup-entry">
          <h1>Track your pickup</h1>
          <TrackOrderForm initialId={initialId} large />
        </div>
      </section>
      <MyOrders onSelect={onSelect} className="mt-4 p-4 sm:p-6" />
      <PickupGuide />
      <p className="pickup-history">Missing your order ID? <Link to="/profile">View order history</Link></p>
    </main>
  );
}
