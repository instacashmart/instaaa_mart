import { useAdminModels } from "./data/sellModels";
import { useEffect, lazy, Suspense } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { CookieChoice } from "./components/CookieChoice";
import { IntroSplash } from "./components/IntroSplash";
import { LocationGate } from "./components/LocationGate";
import { Toast } from "./components/Toast";
import { Layout } from "./components/layout/Layout";
import { AppProvider, useApp } from "./context/AppContext";
import { SELL_PAGES } from "./data/sellBrands";
import { useRevealOnScroll } from "./hooks/useRevealOnScroll";
import { FaqsPage } from "./pages/FaqsPage";
import { PrivacyPage, TermsPage } from "./pages/LegalPages";
import { FeedbackPage } from "./pages/FeedbackPage";
import { HowItWorksPage } from "./pages/HowItWorksPage";
import { ReviewsPage } from "./pages/ReviewsPage";
import { TrackPage } from "./pages/TrackPage";

import { BrandPage } from "./pages/brands/BrandPage";
import { BrandsPage } from "./pages/brands/BrandsPage";
import { SellBrandPage } from "./pages/brands/SellBrandPage";
import { SellCategoryPage } from "./pages/brands/SellCategoryPage";
import { SellModelPage } from "./pages/brands/SellModelPage";
import { DevicesPage } from "./pages/devices/DevicesPage";
import { HomePage } from "./pages/home/HomePage";
import { DeviceProblemsPage } from "./pages/sell/DeviceProblemsPage";
import { DeviceQuestionsPage } from "./pages/sell/DeviceQuestionsPage";
import { PickupPage } from "./pages/sell/PickupPage";
import { ProfilePage } from "./pages/ProfilePage";
import { SellPage } from "./pages/sell/SellPage";
import { SellVehiclePage } from "./pages/vehicles/SellVehiclePage";
import { VehicleBrandPage } from "./pages/vehicles/VehicleBrandPage";
import { VehicleBrandsPage } from "./pages/vehicles/VehicleBrandsPage";
import { VehicleModelPage } from "./pages/vehicles/VehicleModelPage";
import { VehiclesPage } from "./pages/vehicles/VehiclesPage";

const AdminPage = lazy(() => import("./pages/admin/AdminPage").then(module => ({ default: module.AdminPage })));

const PAGE_TITLES = {
  "/": "InstaCashMart | Sell Old Phones, Laptops & Gadgets Instantly for Cash",
  "/sell": "InstaCashMart | Sell Your Device – Instant Price Quote",
  "/pickup": "InstaCashMart | Confirm Pickup Address & Date",
  "/profile": "Your Profile | InstaCashMart",
  "/how-it-works": "How It Works | InstaCashMart",
  "/faqs": "FAQs | InstaCashMart",
  "/feedback": "Feedback | InstaCashMart",
  "/privacy": "Privacy Policy | InstaCashMart",
  "/terms": "Terms of Service | InstaCashMart",
  "/reviews": "Customer Reviews | InstaCashMart",
  "/track": "Track Your Order | InstaCashMart",
  "/brands": "All Brands by Device | InstaCashMart",
  "/devices": "Choose a Device to Sell | InstaCashMart",
  "/bikes-cars": "Buy Used Bikes & Cars | InstaCashMart",
  "/bikes-cars/sell": "Sell Your Bike or Car – Free Listing | InstaCashMart",
  "/sell-phone": "Sell Old Phone – Choose Your Brand | InstaCashMart",
  "/sell-laptop": "Sell Old Laptop – Choose Your Brand | InstaCashMart",
  "/sell-tablet": "Sell Old Tablet – Choose Your Brand | InstaCashMart",
  "/sell-smartwatch": "Sell Old Smartwatch – Choose Your Brand | InstaCashMart",
  "/sell-earbuds":
    "Sell Old Earbuds & Headphones – Choose Your Brand | InstaCashMart",
  "/sell-console":
    "Sell Old Gaming Console – Choose Your Brand | InstaCashMart",
  "/sell-camera": "Sell Old Camera – Choose Your Brand | InstaCashMart",
};

function RouteEffects() {
  const { pathname, search, hash } = useLocation();
  useEffect(() => {
    if (PAGE_TITLES[pathname]) {
      document.title = PAGE_TITLES[pathname];
    }
  }, [pathname]);
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const t = requestAnimationFrame(() =>
      document.getElementById(hash.slice(1))?.scrollIntoView(),
    );
    return () => cancelAnimationFrame(t);
  }, [pathname, search, hash]);
  return null;
}

// Keep the current route mounted while selecting a service city.
function LocationGuard({ children }) {
  const { city, modal } = useApp();
  const { pathname } = useLocation();
  const locked = (!city || modal === "city") && !/^\/(admin|privacy|terms)\/?$/i.test(pathname);
  useEffect(() => {
    if (!locked) {
      return undefined;
    }
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [locked]);
  return (
    <>
      <div className={/^\/admin\/?$/i.test(pathname) ? undefined : "customer"} inert={locked ? "" : undefined}>{children}</div>
      {locked && <LocationGate />}
      <CookieChoice hidden={locked || !!modal || /^\/admin\/?$/i.test(pathname)} />
    </>
  );
}

export default function App() {
  useAdminModels();
  useRevealOnScroll();
  return (
    <AppProvider>
      <RouteEffects />
      <LocationGuard>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            {/* The accessories store was removed; old links go to the home page. */}
            <Route path="accessories" element={<Navigate to="/" replace />} />
            <Route path="how-it-works" element={<HowItWorksPage />} />
            <Route path="faqs" element={<FaqsPage />} />
            <Route path="privacy" element={<PrivacyPage />} />
            <Route path="terms" element={<TermsPage />} />
            <Route path="feedback" element={<FeedbackPage />} />
            <Route path="reviews" element={<ReviewsPage />} />
            <Route path="track" element={<TrackPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="brands" element={<BrandsPage />} />
            <Route path="devices" element={<DevicesPage />} />
            <Route path="brand/:brand" element={<BrandPage />} />
            <Route path="bikes-cars" element={<VehiclesPage />} />
            <Route path="bikes-cars/sell" element={<SellVehiclePage />} />
            <Route
              path="bikes"
              element={<VehicleBrandsPage key="bike" type="bike" />}
            />
            <Route
              path="bikes/:brand"
              element={<VehicleBrandPage key="bike" type="bike" />}
            />
            <Route
              path="bikes/:brand/:model"
              element={<VehicleModelPage key="bike" type="bike" />}
            />
            <Route
              path="cars"
              element={<VehicleBrandsPage key="car" type="car" />}
            />
            <Route
              path="cars/:brand"
              element={<VehicleBrandPage key="car" type="car" />}
            />
            <Route
              path="cars/:brand/:model"
              element={<VehicleModelPage key="car" type="car" />}
            />
            {Object.entries(SELL_PAGES).flatMap(([A, e]) => [
              <Route
                key={A}
                path={e.path.slice(1)}
                element={<SellCategoryPage key={A} category={A} />}
              />,
              <Route
                key={`${A}-brand`}
                path={`${e.path.slice(1)}/:brand`}
                element={<SellBrandPage key={A} category={A} />}
              />,
              <Route
                key={`${A}-model`}
                path={`${e.path.slice(1)}/:brand/:model`}
                element={<SellModelPage key={A} category={A} />}
              />,
            ])}
          </Route>
          <Route path="sell" element={<SellPage />} />
          <Route path="device-check" element={<DeviceQuestionsPage />} />
          <Route path="device-problems" element={<DeviceProblemsPage />} />
          <Route path="pickup" element={<PickupPage />} />
          <Route path="admin" element={<Suspense fallback={<p role="status">Loading admin…</p>}><AdminPage /></Suspense>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </LocationGuard>
      <Toast />
      {import.meta.env.MODE !== "admin-app" && <IntroSplash />}
    </AppProvider>
  );
}

