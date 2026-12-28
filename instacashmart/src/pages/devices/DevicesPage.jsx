import { SellingSteps } from "../../components/SellingSteps";
import { Categories } from "../home/SellCategoryGrid";
import { DeviceSearch } from "../../components/layout/Header";

export function DevicesPage() {
  return (
    <main className="device-menu">
      <DeviceSearch />
      <Categories heading="h1"><SellingSteps /></Categories>
    </main>
  );
}
