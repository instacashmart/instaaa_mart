import { CustomerChange } from "./CustomerChange";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { GoogleIcon } from "../../components/GoogleIcon";
import { SimpleHeader, headerButtonClass } from "../../components/Logo";
import {
  auth,
  authReady,
  hasAdminAccess,
  signInAdmin,
  sendAdminPasswordLink,
  signInWithGoogle,
  signOutAdmin,
} from "../../firebase";
import { useAdminModels } from "../../data/sellModels";
import { formatDate, formatPrice } from "../../lib/format";
import { useStoreList } from "../../lib/store";
import { PickupCard } from "./PickupCard";
import { AdminOrderCard } from "./AdminOrderCard";
import { FeedbackAdmin } from "./FeedbackAdmin";
import { ReviewsAdmin } from "./ReviewsAdmin";
import { SellModelsAdmin } from "./SellModelsAdmin";
import { ALL_DEVICE_QUESTIONS } from "../sell/DeviceQuestionsPage";
import { LeadsAdmin, ListingsAdmin } from "./VehicleAdmin";
import { VehicleProductsAdmin } from "./VehicleProductsAdmin";
import { EmptyState } from "./shared";

import { AdminWorkspace, ADMIN_TABS } from "./AdminWorkspace";
import "./dashboard.css";
import { friendlyError } from "../../lib/errors";

function initialAdminTab() {
  try {
    const A = new URLSearchParams(location.search).get("tab") || (import.meta.env.MODE === "admin-app" ? "sell" : sessionStorage.getItem("adminTab"));
    if (ADMIN_TABS.some((e) => e.key === A)) {
      return A;
    }
    return "sell";
  } catch {
    return "sell";
  }
}

function mostRecent(a, b) {
  const time = item => Math.max(Date.parse(item.createdAt) || 0, (item.customerChangedAt?.seconds || 0) * 1000);
  return time(b) - time(a);
}

export function AdminPage() {
  const OrderCard = import.meta.env.MODE === "admin-app" ? PickupCard : AdminOrderCard;
  const A = useStoreList("vehicleProducts");
  const e = {
    sell: useStoreList("sell").filter(
      (item) => item.authProvider === "google.com",
    ).sort(mostRecent),
    feedback: useStoreList("feedback"),
    reviews: useStoreList("reviews"),
    bikes: A.filter((P) => P.type === "bike"),
    cars: A.filter((P) => P.type === "car"),
    vehicles: useStoreList("vehicles"),
    vehicleLeads: useStoreList("vehicleLeads"),
    models: useAdminModels(),
  };
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const pickups = term
    ? e.sell.filter(item => [item.id, item.customerName, item.status, item.phone, item.model, item.location, item.pickupOutcome]
        .some(value => String(value ?? "").toLowerCase().includes(term)))
    : e.sell;
  const [t, setT] = useState(initialAdminTab);
  const [a, setA] = useState("");
  const [isCloudAdmin, setIsCloudAdmin] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [linkSent, setLinkSent] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const iRef = useRef(null);
  useEffect(() => {
    document.title = "InstaCashMart Admin";
    try {
      sessionStorage.setItem("adminTab", t);
    } catch {}
  }, [t]);
  const showToast = (P) => {
    setA(P);
    clearTimeout(iRef.current);
    iRef.current = setTimeout(() => setA(""), 2500);
  };
  useEffect(() => {
    if (!auth) {
      setIsCloudAdmin(false);
      return undefined;
    }
    let active = true;
    let unsubscribe;
    const listenForAuthChanges = () => {
      if (!active) {
        return;
      }
      unsubscribe = onAuthStateChanged(
        auth,
        async (user) => {
          if (!user) {
            setIsCloudAdmin(false);
            return;
          }
          try {
            const token = await user.getIdTokenResult(true);
            setIsCloudAdmin(hasAdminAccess(user, token.claims));
          } catch (error) {
            console.error("Could not check Firebase admin access:", error);
            setIsCloudAdmin(false);
            setAuthError(friendlyError(error));
          }
        },
        (error) => {
          console.error("Firebase authentication state failed:", error);
          setIsCloudAdmin(false);
          setAuthError(friendlyError(error));
        },
      );
    };
    authReady.then(listenForAuthChanges, (error) => {
      console.error("Firebase authentication initialization failed:", error);
      listenForAuthChanges();
    });
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);
  // Admin can also sign in with the Google account of an authorized admin
  // email (e.g. instacashmart@gmail.com) — same admin check as password login.
  const handleGoogleAdminSignIn = async () => {
    setAuthBusy(true);
    setAuthError("");
    try {
      const credential = await signInWithGoogle();
      const token = await credential.user.getIdTokenResult(true);
      if (!hasAdminAccess(credential.user, token.claims)) {
        await signOutAdmin();
        setAuthError(
          `${credential.user.email || "This Google account"} is not authorized to access the admin panel.`,
        );
        return;
      }
      showToast("Admin signed in successfully.");
    } catch (error) {
      console.error("Google admin sign-in failed:", error);
      if (
        error.code !== "auth/popup-closed-by-user" &&
        error.code !== "auth/cancelled-popup-request"
      ) {
        setAuthError(friendlyError(error, "Google sign-in didn't work. Please try again."));
      }
    } finally {
      setAuthBusy(false);
    }
  };
  const handleAdminSignIn = async (event) => {
    event.preventDefault();
    setAuthBusy(true);
    setAuthError("");
    try {
      const credential = await signInAdmin(email.trim(), password);
      const token = await credential.user.getIdTokenResult(true);
      if (!hasAdminAccess(credential.user, token.claims)) {
        await signOutAdmin();
        setAuthError(
          "This account is not allowed to open the admin panel.",
        );
        return;
      }
      setEmail("");
      setPassword("");
      showToast("Admin signed in successfully.");
    } catch (error) {
      console.error("Firebase admin sign-in failed:", error);
      setAuthError(
        ["auth/invalid-credential", "auth/invalid-email", "auth/wrong-password", "auth/user-not-found"].includes(error.code)
          ? "Wrong username or password. To choose a new password, tap “Set or reset password”."
          : friendlyError(error),
      );
    } finally {
      setAuthBusy(false);
    }
  };
  const handlePasswordLink = async () => {
    setAuthBusy(true);
    setAuthError("");
    try {
      await sendAdminPasswordLink();
      setLinkSent(true);
    } catch (error) {
      console.error("Could not send the password link:", error);
      setAuthError(friendlyError(error, "Could not send the email. Please try again."));
    } finally {
      setAuthBusy(false);
    }
  };
  const handleAdminSignOut = async () => {
    setAuthBusy(true);
    setAuthError("");
    try {
      await signOutAdmin();
    } catch (error) {
      console.error("Firebase admin sign-out failed:", error);
      setAuthError(friendlyError(error));
    } finally {
      setAuthBusy(false);
    }
  };
  return (
    <>
      <SimpleHeader
        subtitle="Admin Panel"
        action={
          // The Android admin app has no website to go back to.
          import.meta.env.MODE === "admin-app" ? null : (
            <Link to="/" className={headerButtonClass}>
              <i className="fa-solid fa-arrow-left text-xs" />
              <span>Back to Site</span>
            </Link>
          )
        }
      />
      <main className="admin-shell">
        {isCloudAdmin === true ? (
          <AdminWorkspace records={e} active={t} onSelect={import.meta.env.MODE === "admin-app" ? tab => { if (tab === "sell") setQuery(""); setT(tab); } : setT}
            email={auth?.currentUser?.email} busy={authBusy} onSignOut={handleAdminSignOut}>
            {authError && <p role="alert" className="text-red-700">{authError}</p>}
        {t === "sell" && (
          <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
            <label className="desk-search">
              <i aria-hidden="true" className="fa-solid fa-magnifying-glass" />
              <input type="search" value={query} onChange={event => setQuery(event.target.value)}
                placeholder="Search pickups" aria-label="Search by order ID, customer, phone or status" />
              {term && <button type="button" onClick={() => setQuery("")}>Clear</button>}
            </label>
            <div className="mt-4 space-y-3">
              {pickups.length ? (
                pickups.map((P) => (
                  <OrderCard
                    key={P.id}
                    type="sell"
                    item={P}
                    showToast={showToast}
                    rows={[
                      ["Customer", P.customerName || "Name not saved"],
                      ["Email", P.customerEmail],
                      ["Pickup date", formatDate(P.date)],
                      ["Time slot", P.timeSlot],
                      ["Location", P.location],
                      ["Address", P.address],
                      ["Mobile", P.phone ? `+91 ${P.phone}` : ""],
                      ["Condition", P.condition],
                      // The "Base price" the customer saw (saved on bookings made after this change).
                      [
                        "Base price",
                        P.basePrice ? formatPrice(P.basePrice) : "",
                      ],
                      ["Base quote", P.quote ? formatPrice(P.quote) : ""],
                      [
                        "Deductions",
                        P.deduction
                          ? `−${formatPrice(P.deduction)}${P.deductions ? ` (${P.deductions})` : ""}`
                          : "",
                      ],
                      [
                        "Estimated price",
                        P.estimatedPrice ? formatPrice(P.estimatedPrice) : "",
                      ],
                      [
                        "Customer expected price",
                        P.expectedPrice ? formatPrice(P.expectedPrice) : "",
                      ],
                      ["Variant / Colour", P.variant],
                      ["Accessories", P.accessories || "None"],
                      ["Battery", P.battery],
                      ["Screen & body issues", P.screenBodyIssues],
                      ["Functional problems", P.functionalProblems],
                      // Only the checks this order's device type was asked.
                      ...ALL_DEVICE_QUESTIONS.filter((q) => P[q.key]).map(
                        (q) => [q.label, P[q.key]],
                      ),
                      // Orders placed before the screen & body checklist kept free-text notes.
                      ["Extra details", P.extra],
                    ]}
                  />
                ))
              ) : (
                <EmptyState>
                  {term ? "No matching pickups. Try a different name or order ID." : "Confirmed pickups will appear here."}
                </EmptyState>
              )}
            </div>
          </section>
        )}
        {import.meta.env.MODE === "admin-app" && t === "buy" && <AccessoryOrders />}
        {t === "feedback" && (
          <FeedbackAdmin feedback={e.feedback} showToast={showToast} />
        )}
        {t === "reviews" && (
          <ReviewsAdmin reviews={e.reviews} showToast={showToast} />
        )}
        {t === "models" && (
          <SellModelsAdmin adminModels={e.models} showToast={showToast} />
        )}
        {(t === "bikes" || t === "cars") && (
          <VehicleProductsAdmin
            key={t}
            type={t === "cars" ? "car" : "bike"}
            items={e[t]}
            showToast={showToast}
          />
        )}
        {t === "vehicles" && (
          <ListingsAdmin listings={e.vehicles} showToast={showToast} />
        )}
        {t === "vehicleLeads" && (
          <LeadsAdmin leads={e.vehicleLeads} showToast={showToast} />
        )}
          </AdminWorkspace>
        ) : (
          <section className="admin-login">
            <i aria-hidden="true" className="fa-solid fa-user-shield" />
            <h1>Admin sign in</h1>
            <p role="status">{isCloudAdmin === null ? "Checking access…" : "Use your authorized admin account."}</p>
              <form
                onSubmit={handleAdminSignIn}
                className="mt-4 grid gap-3 "
              >
                <label htmlFor="admin-email">Username</label>
                <input id="admin-email"
                  type="text"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Username"
                  aria-label="Username"
                  className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
                <label htmlFor="admin-password">Password</label>
                <div className="relative">
                  <input id="admin-password"
                    type={showPassword ? "text" : "password"}
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Password"
                    aria-label="Admin password"
                    className="w-full rounded-xl border border-slate-300 py-2.5 pl-3.5 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((shown) => !shown)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-slate-500 hover:text-slate-900"
                  >
                    <i aria-hidden="true" className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"}`} />
                  </button>
                </div>
                <button
                  type="submit"
                  disabled={authBusy || isCloudAdmin === null || !auth}
                  className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {authBusy ? "Signing in…" : "Sign in"}
                </button>
                {authError && (
                  <p
                    role="alert"
                    className="text-xs font-semibold text-red-700 "
                  >
                    {authError}
                  </p>
                )}
                {linkSent ? (
                  <p role="status" className="text-xs font-semibold text-brand-700">
                    Email sent to the InstaCashMart owner's Gmail. Open the link in it, choose a password, then sign in here. Check Spam too.
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={handlePasswordLink}
                    disabled={authBusy || !auth}
                    className="min-h-11 text-sm font-bold text-brand-700 underline disabled:opacity-60"
                  >
                    Set or reset password
                  </button>
                )}
              </form>
              {import.meta.env.MODE !== "admin-app" && <>
              <div className="mt-3 flex items-center gap-3 text-[11px] font-semibold text-slate-400">
                <span className="h-px flex-1 bg-slate-200" />
                OR
                <span className="h-px flex-1 bg-slate-200" />
              </div>
              <button
                type="button"
                onClick={handleGoogleAdminSignIn}
                disabled={authBusy || isCloudAdmin === null || !auth}
                className="mt-3 w-full rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 hover:border-slate-400 disabled:cursor-not-allowed disabled:opacity-60 inline-flex items-center justify-center gap-2"
              >
                <GoogleIcon />
                Continue with Google
              </button></>}
          </section>
        )}
      </main>
      {a && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-xl"
        >
          {a}
        </div>
      )}
    </>
  );
}

// Purchase alerts need their own destination in the APK, separate from pickups.
function AccessoryOrders() {
  const orders = [...useStoreList("buy")].sort(mostRecent);
  return (
    <section className="space-y-3">
      {orders.length === 0 && <EmptyState>No orders yet.</EmptyState>}
      {orders.map(item => (
        <article key={item.id} data-alert={"buy/" + item.id} className="rounded-2xl border border-slate-200 p-4">
          <small>{item.id}</small>
          <h3 className="font-bold">{item.product}</h3>
          <p>{item.customerName || item.name}</p>
          <p>{item.status}</p>
          <CustomerChange item={item} />
          <p>{item.phone}</p><p>{item.address} · {item.pincode}</p>
        </article>
      ))}
    </section>
  );
}
