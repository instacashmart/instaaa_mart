import { CustomerActions } from "../components/orders/CustomerActions";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { GoogleIcon } from "../components/GoogleIcon";
import { useApp } from "../context/AppContext";
import { store, useStoreList } from "../lib/store";

const EMPTY_DETAILS = {
  name: "",
  phone: "",
  address: "",
};

function ProfileOrder({ item, type }) {
  const title =
    type === "sell"
      ? [item.model, item.storage].filter(Boolean).join(" • ") || "Sell pickup"
      : item.product || "Shop order";
  return (
    <div>
    <Link
      to={`/track?id=${encodeURIComponent(item.id)}`}
      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-brand-300 hover:shadow-sm"
    >
      <span className="min-w-0">
        <span className="block truncate text-sm font-bold text-slate-900">
          {title}
        </span>
        <span className="mt-1 block text-xs text-slate-500">
          {type === "sell" ? "Sell pickup" : "Shop order"} · {item.id}
        </span>
        {type === "sell" && item.note && item.status !== "Paid" && (
          <span className="mt-2 block whitespace-pre-line break-words text-sm text-slate-700">{item.note}</span>
        )}
        {type === "sell" && item.status === "Paid" && (
          <span className="mt-2 block text-sm font-semibold text-brand-700">
            {item.purchaseAmount ? "Pickup successful. ₹" + Number(item.purchaseAmount).toLocaleString("en-IN") + " paid." : "Pickup successful. Payment sent."}
          </span>
        )}
      </span>
      <span className="shrink-0 rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">
        {item.status === "Cancelled" && item.pickupOutcome === "unsuccessful" ? "Unsuccessful" : item.status || "New"}
      </span>
    </Link>
    <CustomerActions item={item} type={type}/>
    </div>
  );
}

function OrderHistory({ id, title, orders }) {
  return (
    <section id={id} className="scroll-mt-28">
      <h2 className="mb-3 text-lg font-extrabold text-slate-900">{title}</h2>
      {orders.length ? (
        <div className="space-y-2">
          {orders.map(({ item, type }) => (
            <ProfileOrder key={`${type}-${item.id}`} item={item} type={type} />
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-dashed border-slate-200 bg-white px-4 py-5 text-sm text-slate-500">
          No {title.toLowerCase()} yet.
        </p>
      )}
    </section>
  );
}

export function ProfilePage() {
  const { user, login, logout, showToast } = useApp();
  const sellOrders = useStoreList("sell");
  const buyOrders = useStoreList("buy");
  const [details, setDetails] = useState(EMPTY_DETAILS);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const orders = useMemo(
    () =>
      [
        ...sellOrders.map((item) => ({ item, type: "sell" })),
        ...buyOrders.map((item) => ({ item, type: "buy" })),
      ].sort((a, b) =>
        String(b.item.createdAt || "").localeCompare(
          String(a.item.createdAt || ""),
        ),
      ),
    [sellOrders, buyOrders],
  );
  const activeOrders = orders.filter(({ item }) => !["Cancelled", "Paid", "Delivered"].includes(item.status));
  const cancelledOrders = orders.filter(
    ({ item }) => item.status === "Cancelled",
  );
  const successfulOrders = orders.filter(
    ({ item }) => item.status === "Paid" || item.status === "Delivered",
  );

  useEffect(() => {
    if (!user) {
      setDetails(EMPTY_DETAILS);
      setIsEditing(false);
      return;
    }
    const key = `instacashmart.profile.${user.uid}`;
    try {
      const saved = localStorage.getItem(key);
      const parsed = saved ? JSON.parse(saved) : {};
      const lastPickup = store
        .list("sell")
        .find((order) => order.phone || order.address);
      setDetails({
        name: parsed.name || user.displayName || "",
        phone: parsed.phone || lastPickup?.phone || "",
        address: parsed.address || lastPickup?.address || "",
      });
    } catch (error) {
      console.error("Unable to load saved profile details.", error);
      showToast("Unable to load saved profile details.");
      setDetails({
        ...EMPTY_DETAILS,
        name: user.displayName || "",
      });
    }
  }, [user, showToast]);

  const handleSave = (event) => {
    event.preventDefault();
    if (!user) {
      return;
    }
    setIsSaving(true);
    try {
      localStorage.setItem(
        `instacashmart.profile.${user.uid}`,
        JSON.stringify({
          name: details.name.trim(),
          phone: details.phone.trim(),
          address: details.address.trim(),
        }),
      );
      setDetails((previous) => ({
        name: previous.name.trim(),
        phone: previous.phone.trim(),
        address: previous.address.trim(),
      }));
      setIsEditing(false);
      showToast("Profile details saved on this device.");
    } catch (error) {
      console.error("Unable to save profile details.", error);
      showToast("Unable to save profile details. Check your browser storage.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSignIn = async () => {
    setIsSigningIn(true);
    try {
      await login();
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await logout();
    } finally {
      setIsSigningOut(false);
    }
  };

  if (!user) {
    return (
      <>
        <main className="account-screen guest-screen">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 text-center sm:p-10">
            <div className="profile-scene" aria-hidden="true">
              <span className="part" style={{backgroundPosition:"0% 100%"}} />
              <span className="part" style={{backgroundPosition:"0% 66.666%"}} />
              <span className="part" style={{backgroundPosition:"100% 100%"}} />
            </div>
            <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
              Your Profile
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Sign in with Google to view your profile and order history.
            </p>
            <button
              type="button"
              onClick={handleSignIn}
              disabled={isSigningIn}
              className="mt-6 inline-flex items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
            >
              <GoogleIcon />
              {isSigningIn ? "Connecting..." : "Continue with Google"}
            </button>
          </section>
        </main>
      </>
    );
  }

  return (
    <>
      <main className="account-screen space-y-6 pb-10">
        <section className="flex flex-wrap items-center gap-4">
          {user.photoURL ? (
            <img
              src={user.photoURL}
              alt=""
              className="h-16 w-16 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-600 text-2xl font-bold text-white">
              {(user.displayName || user.email || "U").charAt(0).toUpperCase()}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Your Profile
            </h1>
            <p className="truncate text-sm text-slate-500">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            disabled={isSigningOut}
            className="rounded-xl border border-brand-200 px-4 py-2 text-sm font-bold text-brand-700 transition hover:bg-brand-50 disabled:opacity-60"
          >
            {isSigningOut ? "Please wait..." : "Sign out"}
          </button>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-extrabold text-slate-900">
            Active orders and pickups
          </h2>
          {activeOrders.length ? (
            <div className="space-y-2">
              {activeOrders.map(({ item, type }) => (
                <ProfileOrder
                  key={`${type}-${item.id}`}
                  item={item}
                  type={type}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-8 text-center">
              <p className="text-sm font-bold text-slate-800">
                No active requests or orders
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Your sell pickups and shop orders will appear here.
              </p>
              <Link
                to="/devices"
                className="mt-4 inline-flex rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-700"
              >
                Explore devices
              </Link>
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
                Contact & Pickup Details
              </p>
              {!isEditing && (
                <>
                  <h2 className="mt-3 text-xl font-extrabold text-slate-900">
                    {details.name || "Add your contact name"}
                  </h2>
                  <div className="mt-3 space-y-1 text-sm text-slate-600">
                    <p>{details.phone || "Phone number not added"}</p>
                    <p className="whitespace-pre-wrap">
                      {details.address || "Pickup address not added"}
                    </p>
                  </div>
                </>
              )}
            </div>
            {!isEditing && (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-700"
              >
                Edit Profile
              </button>
            )}
          </div>

          {isEditing && (
            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <label className="block text-sm font-semibold text-slate-700">
                Contact name
                <input
                  type="text"
                  autoComplete="name"
                  value={details.name}
                  onChange={(event) =>
                    setDetails((previous) => ({
                      ...previous,
                      name: event.target.value,
                    }))
                  }
                  className="mt-1 block w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-normal text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
                  required
                />
              </label>
              <label className="block text-sm font-semibold text-slate-700">
                Phone number
                <input
                  type="tel"
                  autoComplete="tel"
                  value={details.phone}
                  onChange={(event) =>
                    setDetails((previous) => ({
                      ...previous,
                      phone: event.target.value,
                    }))
                  }
                  className="mt-1 block w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-normal text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
              </label>
              <label className="block text-sm font-semibold text-slate-700">
                Pickup address
                <textarea
                  autoComplete="street-address"
                  rows={3}
                  value={details.address}
                  onChange={(event) =>
                    setDetails((previous) => ({
                      ...previous,
                      address: event.target.value,
                    }))
                  }
                  className="mt-1 block w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-normal text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
              </label>
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-700 disabled:opacity-60"
                >
                  {isSaving ? "Saving..." : "Save Profile"}
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                >
                  Cancel
                </button>
              </div>
              <p className="text-xs text-slate-400">
                Contact and pickup details are saved in this browser.
              </p>
            </form>
          )}
        </section>

        <section className="grid gap-3 sm:grid-cols-2">
          <a
            href="#cancelled-history"
            className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-brand-300"
          >
            <span className="block text-sm font-bold text-slate-900">
              Cancelled History ({cancelledOrders.length})
            </span>
            <span className="mt-1 block text-xs font-semibold text-brand-700">
              View cancelled orders{" "}
              <i className="fa-solid fa-arrow-right ml-1" />
            </span>
          </a>
          <a
            href="#successful-history"
            className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-brand-300"
          >
            <span className="block text-sm font-bold text-slate-900">
              Successful History ({successfulOrders.length})
            </span>
            <span className="mt-1 block text-xs font-semibold text-brand-700">
              View completed orders{" "}
              <i className="fa-solid fa-arrow-right ml-1" />
            </span>
          </a>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <OrderHistory
            id="cancelled-history"
            title="Cancelled History"
            orders={cancelledOrders.map(({ item, type }) => ({ item, type }))}
          />
          <OrderHistory
            id="successful-history"
            title="Successful History"
            orders={successfulOrders.map(({ item, type }) => ({ item, type }))}
          />
        </div>
      </main>
    </>
  );
}
