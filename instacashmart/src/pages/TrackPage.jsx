import pickupArt from "../assets/pickup.webp";
import { useSearchParams } from "react-router-dom";
import { BackToHome } from "../components/BackToHome";
import { MyOrders } from "../components/orders/MyOrders";
import { TrackOrderForm } from "../components/orders/TrackOrderForm";

export function TrackPage() {
  const [A, e] = useSearchParams();
  const initialId = A.get("id") || "";
  const onSelect = (a) => {
    e({
      id: a,
    });
    document.getElementById("trackingInput")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };
  return (
    <main>
      <BackToHome />
      <section id="track" className="pickup-lookup">
        <div className="pickup-cover">
          <h1>Track your pickup</h1>
          <img src={pickupArt} alt="" />
        </div>
        <TrackOrderForm
          initialId={initialId}
          large
        />
      </section>
      <MyOrders onSelect={onSelect} className="mt-4 p-4 sm:p-6" />
    </main>
  );
}
