import { PickupPriceNotice } from "./PickupPriceNotice";
import { GoogleIcon } from "../../components/GoogleIcon";
import pickupArt from "../../assets/pickup.webp";
import { SellProgress } from "./SellProgress";
import { LocationButton } from "../../components/LocationGate";
import { useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { DetailRows } from "../../components/DetailRows";
import { SimpleHeader, headerButtonClass } from "../../components/Logo";
import { useApp } from "../../context/AppContext";
import { signInWithGoogle } from "../../firebase";
import { sellCategory } from "../../data/sellCatalog";
import { modelImage } from "../../data/sellModels";
import { formatDate, formatPrice, todayISO } from "../../lib/format";
import { store } from "../../lib/store";
import { BookingSuccess } from "./BookingSuccess";
import { estimatePrice } from "./estimate";
import { deviceQuestions } from "./DeviceQuestionsPage";
import { friendlyError } from "../../lib/errors";

import { TIME_SLOTS } from "../../lib/timeSlots";
export { TIME_SLOTS };

const CUSTOM_SLOT = "Custom";

// "14:30" -> "2:30 PM"
const formatTime = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

const SLOT_ICONS = {
  12: "fa-sun",
  15: "fa-cloud-sun",
  18: "fa-cloud-sun",
  21: "fa-moon",
};

const fieldBase =
  "w-full bg-white border border-slate-300 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition";

// Local-date ISO string ("2026-11-14") for today + `offset` days.
const isoInDays = (offset) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

function Section({ step, icon, title, children }) {
  return (
    <section>
      <h2 className="flex items-center gap-2.5 mb-3">
        <span className="w-6 h-6 rounded-full bg-brand-600 text-white text-[11px] font-bold flex items-center justify-center">
          {step}
        </span>
        <span className="text-sm font-bold text-slate-900">{title}</span>
        <i className={`fa-solid ${icon} text-xs text-slate-400`} />
      </h2>
      {children}
    </section>
  );
}

export function PickupPage() {
  const [A] = useSearchParams();
  const e = useNavigate();
  const submitLock = useRef(false);
  const t = (K) => (A.get(K) || "").trim();
  const [schedule, setSchedule] = useState(false);
  const [r, setR] = useState("");
  const [expectedPrice, setExpectedPrice] = useState("");
  const [n, setN] = useState("");
  const [f, setF] = useState(todayISO);
  const [slot, setSlot] = useState("");
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");
  const [x, setX] = useState(null);
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const { user, city } = useApp();
  const l = t("cat");
  const j = sellCategory(l);
  const quote = Number(t("price")) || 0;
  const basePrice = Number(t("basePrice")) || quote;
  const savedEstimate = Number(t("estimate")) || 0;
  // Reprice older links whose accessory bonuses exceeded the listed price.
  const corrected = basePrice > 0 &&
    (quote > basePrice || savedEstimate > basePrice)
    ? estimatePrice(quote || basePrice, deviceQuestions(l), t)
    : null;
  const estimate = corrected?.final ?? savedEstimate;
  const w = [t("storage"), t("ram") && `${t("ram")} RAM`]
    .filter(Boolean)
    .join(" • ");
  const F =
    [t("model"), w && `(${w})`].filter(Boolean).join(" ") || "Your device";
  const rows = [
    ["Model", t("model")],
    ["Storage", t("storage")],
    ["RAM", t("ram")],
    ["Variant / Colour", t("variant")],
    ["Condition", t("condition")],
    ["Accessories", t("accessories") || "None"],
    ["Battery", t("battery")],
    ...deviceQuestions(l).map((q) => [q.label, t(q.key)]),
    ["Screen & body issues", t("screenBody") || "None"],
    ["Functional problems", t("problems") || "None"],
    ["Estimated price", estimate ? formatPrice(estimate) : ""],
  ].filter(([, R]) => R);
  const u = `/sell${l ? `?cat=${encodeURIComponent(l)}` : ""}`;
  const isToday = f === todayISO();
  const nowHour = new Date().getHours();
  const slotPassed = (s) => isToday && nowHour >= s.end - 1;
  const nextDays = Array.from({ length: 7 }, (_, i) => isoInDays(i));
  const H = async (K) => {
    K.preventDefault();
    if (!schedule) {
      setSchedule(true);
      window.scrollTo(0, 0);
      return;
    }
    if (saving || submitLock.current) {
      return;
    }
    if (basePrice > 0 && Number(expectedPrice) > basePrice) {
      setSaveError("Enter an expected price up to " + formatPrice(basePrice) + ".");
      return;
    }
    let finalSlot = slot;
    if (slot === CUSTOM_SLOT) {
      if (!customFrom || !customTo) {
        setSaveError(
          "Please enter both start and end time for your custom slot.",
        );
        return;
      }
      if (customFrom >= customTo) {
        setSaveError("Custom slot end time must be after the start time.");
        return;
      }
      const now = new Date();
      const nowHHMM = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      if (isToday && customFrom <= nowHHMM) {
        setSaveError(
          "Custom slot start time must be later than the current time.",
        );
        return;
      }
      finalSlot = `${formatTime(customFrom)} – ${formatTime(customTo)}`;
    } else {
      const chosen = TIME_SLOTS.find((s) => s.label === slot);
      if (!chosen || slotPassed(chosen)) {
        setSaveError("Please select an available pickup time slot.");
        return;
      }
    }
    submitLock.current = true;
    setSaveError("");
    setSaving(true);
    // Orders are placed by a signed-in customer: ask for Google sign-in first.
    // The popup opens before any other await so browsers don't block it.
    let customer = user;
    if (!customer?.providerData?.some((provider) => provider.providerId === "google.com")) {
      setSigningIn(true);
      try {
        customer = (await signInWithGoogle()).user;
        if (
          !customer.providerData.some(
            (provider) => provider.providerId === "google.com",
          )
        ) {
          throw new Error("Please sign in with Google to confirm your pickup.");
        }
      } catch (error) {
        setSaveError(
          error.code === "auth/popup-closed-by-user" ||
            error.code === "auth/cancelled-popup-request"
            ? "Please sign in with Google to confirm your pickup."
            : friendlyError(error, "Google sign-in didn't work. Please try again."),
        );
        setSigningIn(false);
        setSaving(false);
        submitLock.current = false;
        return;
      }
      setSigningIn(false);
    }
    const R = store.newId("CN");
    try {
      const booking = {
        id: R,
        createdAt: new Date().toISOString(),
        category: l,
        model: t("model"),
        storage: t("storage"),
        ram: t("ram"),
        variant: t("variant"),
        condition: t("condition"),
        screenBodyIssues: t("screenBody") || "None",
        functionalProblems: t("problems") || "None",
        ...Object.fromEntries(deviceQuestions(l).map((q) => [q.key, t(q.key)])),
        accessories: t("accessories"),
        battery: t("battery"),
        // The "Base price" the customer saw (listed price of their variant).
        // Older links without it showed the quote there, so fall back to that.
        basePrice,
        quote: corrected?.base ?? quote,
        estimatedPrice: estimate,
        deduction: corrected?.totalDeduction ?? (Number(t("deduction")) || 0),
        deductions: corrected
          ? corrected.deductions.map(d => d.label + " (-" + d.amount + ")").join("; ")
          : t("deductions") || "",
        expectedPrice: Number(expectedPrice),
        location: city,
        address: r.trim(),
        phone: n,
        date: f,
        timeSlot: finalSlot,
        status: "New",
        userId: customer.uid,
        authProvider: "google.com",
        customerName: customer.displayName || "",
        customerEmail: customer.email || "",
      };
      await store.addAndWait("sell", booking);
    } catch (error) {
      setSaveError(friendlyError(error));
      setSaving(false);
      submitLock.current = false;
      return;
    }
    setSaving(false);
    setX({
      id: R,
      location: city,
      address: r.trim(),
      date: f,
      timeSlot: finalSlot,
    });
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const detailRows = rows.filter(([K]) => K !== "Estimated price");
  const dateLabel = (iso, opts) => formatDate(iso, opts);
  return (
    <>
      <SimpleHeader
        action={
          <Link
            to={u}
            onClick={(K) => {
              if (window.history.state?.idx > 0) {
                K.preventDefault();
                e(-1);
              }
            }}
            className={headerButtonClass}
          >
            <i className="fa-solid fa-arrow-left text-xs" />
            <span>Edit Details</span>
          </Link>
        }
      />
      <main className="flow space-y-4">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <SellProgress step={4} />
          <img className="pickup-scene" src={pickupArt} alt="" />
          <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 mt-4">
            {x ? "Pickup Confirmed" : "Schedule pickup"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {x
              ? "Everything's set. Here are your pickup details."
              : schedule ? "Choose a time and enter the price you expect." : "Check your estimate and enter your contact details."}
          </p>
          <div hidden={schedule && !x} className="mt-5 rounded-2xl border border-slate-200 overflow-hidden">
            <div className="p-4 flex items-center gap-4">
              <div className="w-20 h-20 shrink-0 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-800 text-3xl overflow-hidden">
                {modelImage(l, t("model"), t("brand")) ||
                (j != null && j.image) ? (
                  <img
                    src={modelImage(l, t("model"), t("brand")) || j.image}
                    alt={t("model")}
                    className="w-full h-full object-contain p-1.5"
                  />
                ) : (
                  <i className={`fa-solid ${j?.icon || "fa-mobile-screen"}`} />
                )}
              </div>
              <div className="min-w-0 flex-1">
                {j?.label && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {j.label}
                  </span>
                )}
                <h2 className="text-sm sm:text-base font-bold text-slate-900 break-words leading-snug">
                  {F}
                </h2>
                {t("condition") && (
                  <span className="inline-block mt-1 text-[11px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">
                    {t("condition")}
                  </span>
                )}
              </div>
            </div>
            {estimate > 0 && (
              <div className="flex items-center justify-between gap-3 px-4 py-3 bg-brand-50 border-t border-brand-100">
                <span className="text-xs font-semibold text-slate-700">
                  <i className="fa-solid fa-tag text-brand-600 mr-1.5" />
                  Estimated price
                </span>
                <span className="text-lg font-extrabold text-brand-700">
                  {formatPrice(estimate)}
                </span>
              </div>
            )}
            <div className="p-3">
              <PickupPriceNotice />
            </div>
            <details className="group border-t border-slate-100">
              <summary className="flex items-center justify-between cursor-pointer list-none px-4 py-3 text-xs font-bold text-slate-700 hover:bg-slate-50">
                <span>
                  <i className="fa-solid fa-list-check text-slate-400 mr-1.5" />
                  View device details
                </span>
                <i className="fa-solid fa-chevron-down text-[10px] text-slate-400 transition group-open:rotate-180" />
              </summary>
              <DetailRows
                rows={detailRows}
                className="px-4 pb-4 pt-1 space-y-2 text-xs text-slate-600"
              />
            </details>
          </div>
        </section>
        {x ? (
          <BookingSuccess
            booking={x}
            estimate={estimate}
          />
        ) : (
          <form
            onSubmit={H}
            className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-7"
          >
            {!schedule ? <>
            <Section step={1} icon="fa-location-dot" title="Pickup address">
              <div className="pickup-city">Pickup city <LocationButton /></div>
              <label htmlFor="addressInput" className="sr-only">
                Address
              </label>
              <textarea
                id="addressInput"
                required
                rows={3}
                value={r}
                onChange={(K) => setR(K.target.value)}
                placeholder="House/Flat No, Building, Street, Area, Landmark, Pincode"
                className={`${fieldBase} px-3.5 py-2.5 resize-none`}
              />
            </Section>
            <Section step={2} icon="fa-phone" title="Contact number">
              <label
                htmlFor="phoneInput"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                Mobile number <span className="text-red-500">*</span>
              </label>
              <div className="flex w-full sm:w-72 rounded-xl border border-slate-300 bg-white focus-within:ring-2 focus-within:ring-brand-500 focus-within:border-brand-500 overflow-hidden transition">
                <span className="px-3 flex items-center bg-slate-50 border-r border-slate-300 text-sm font-semibold text-slate-600">
                  +91
                </span>
                <input
                  id="phoneInput"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  required
                  maxLength={10}
                  pattern="[6-9][0-9]{9}"
                  title="Enter a 10-digit mobile number starting with 6, 7, 8 or 9"
                  value={n}
                  onChange={(K) =>
                    setN(K.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                  placeholder="98765 43210"
                  className="flex-1 min-w-0 px-3.5 py-2.5 text-sm focus:outline-none"
                />
              </div>
              <p className="text-[11px] text-slate-400 mt-1.5">
                Our pickup executive will call this number before arriving.
              </p>
            </Section>
            <button type="submit" className="primary w-full">Choose pickup time →</button>
            </> : <>
            <button type="button" className="edit-contact" disabled={saving}
              onClick={() => { setSchedule(false); setSaveError(""); window.scrollTo(0, 0); }}>
              ← Edit address and phone number
            </button>
            <Section
              step={1}
              icon="fa-calendar-days"
              title="Pickup date & time"
            >
              <p className="text-xs font-semibold text-slate-600 mb-2">
                Choose a date <span className="text-red-500">*</span>
              </p>
              <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
                {nextDays.map((iso, i) => {
                  const on = f === iso;
                  return (
                    <button
                      key={iso}
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        setF(iso);
                        setSlot("");
                      }}
                      className={`shrink-0 w-[4.5rem] py-2.5 rounded-xl border text-center transition ${on ? "border-brand-600 bg-brand-600 text-white shadow-sm" : "border-slate-200 bg-white text-slate-700 hover:border-brand-500"}`}
                    >
                      <span
                        className={`block text-[10px] font-semibold uppercase ${on ? "text-white/80" : "text-slate-400"}`}
                      >
                        {i === 0
                          ? "Today"
                          : i === 1
                            ? "Tmrw"
                            : dateLabel(iso, { weekday: "short" })}
                      </span>
                      <span className="block text-lg font-extrabold leading-tight">
                        {dateLabel(iso, { day: "numeric" })}
                      </span>
                      <span
                        className={`block text-[10px] font-semibold ${on ? "text-white/80" : "text-slate-500"}`}
                      >
                        {dateLabel(iso, { month: "short" })}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-2 flex items-center gap-2">
                <label
                  htmlFor="dateInput"
                  className="text-[11px] font-semibold text-slate-500"
                >
                  Or pick another date:
                </label>
                <input
                  id="dateInput"
                  type="date"
                  required
                  min={todayISO()}
                  value={f}
                  onChange={(K) => {
                    setF(K.target.value);
                    setSlot("");
                  }}
                  className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <fieldset className="mt-5">
                <legend className="text-xs font-semibold text-slate-600 mb-2">
                  Choose a time slot <span className="text-red-500">*</span>
                </legend>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {TIME_SLOTS.map((s) => {
                    const passed = slotPassed(s);
                    const on = slot === s.label;
                    return (
                      <label
                        key={s.label}
                        className={`relative flex items-center gap-2.5 px-3 py-3 rounded-xl border text-xs font-semibold transition ${
                          passed
                            ? "cursor-not-allowed border-slate-200 bg-slate-50 text-slate-300"
                            : on
                              ? "cursor-pointer border-brand-600 bg-brand-50 text-brand-800 ring-1 ring-brand-600"
                              : "cursor-pointer border-slate-200 bg-white text-slate-700 hover:border-brand-500"
                        }`}
                      >
                        <input
                          type="radio"
                          name="timeSlot"
                          value={s.label}
                          checked={on}
                          disabled={passed}
                          onChange={() => setSlot(s.label)}
                          className="sr-only"
                        />
                        <span
                          className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center ${passed ? "bg-slate-100" : on ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-500"}`}
                        >
                          <i
                            className={`fa-solid ${SLOT_ICONS[s.end] || "fa-clock"} text-[11px]`}
                          />
                        </span>
                        <span className="min-w-0">
                          <span className="block">{s.label}</span>
                          {passed && (
                            <span className="block text-[10px] font-medium">
                              Not available
                            </span>
                          )}
                        </span>
                      </label>
                    );
                  })}
                  <label
                    className={`cursor-pointer flex items-center gap-2.5 px-3 py-3 rounded-xl border text-xs font-semibold transition ${
                      slot === CUSTOM_SLOT
                        ? "border-brand-600 bg-brand-50 text-brand-800 ring-1 ring-brand-600"
                        : "border-dashed border-slate-300 bg-white text-slate-700 hover:border-brand-500"
                    }`}
                  >
                    <input
                      type="radio"
                      name="timeSlot"
                      value={CUSTOM_SLOT}
                      checked={slot === CUSTOM_SLOT}
                      onChange={() => setSlot(CUSTOM_SLOT)}
                      className="sr-only"
                    />
                    <span
                      className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center ${slot === CUSTOM_SLOT ? "bg-brand-600 text-white" : "bg-slate-100 text-slate-500"}`}
                    >
                      <i className="fa-solid fa-sliders text-[11px]" />
                    </span>
                    Custom time
                  </label>
                </div>
                {slot === CUSTOM_SLOT && (
                  <div className="flex flex-wrap items-end gap-3 mt-3 p-3 rounded-xl border border-brand-200 bg-brand-50/40">
                    <div>
                      <label
                        htmlFor="customFromInput"
                        className="block text-[11px] font-bold text-slate-600 mb-1"
                      >
                        From *
                      </label>
                      <input
                        id="customFromInput"
                        type="time"
                        required
                        value={customFrom}
                        onChange={(K) => setCustomFrom(K.target.value)}
                        className="px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="customToInput"
                        className="block text-[11px] font-bold text-slate-600 mb-1"
                      >
                        To *
                      </label>
                      <input
                        id="customToInput"
                        type="time"
                        required
                        min={customFrom || undefined}
                        value={customTo}
                        onChange={(K) => setCustomTo(K.target.value)}
                        className="px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                      />
                    </div>
                  </div>
                )}
              </fieldset>
            </Section>
            <Section
              step={2}
              icon="fa-indian-rupee-sign"
              title="Your expected price"
            >
              <label
                htmlFor="expectedPriceInput"
                className="block text-xs font-semibold text-slate-600 mb-1.5"
              >
                How much do you expect? <span className="text-red-500">*</span>
              </label>
              <div className="flex w-full sm:w-72 rounded-xl border border-slate-300 bg-white focus-within:ring-2 focus-within:ring-brand-500 focus-within:border-brand-500 overflow-hidden transition">
                <span className="px-3.5 flex items-center bg-slate-50 border-r border-slate-300 text-sm font-semibold text-slate-600">
                  ₹
                </span>
                <input
                  id="expectedPriceInput"
                  max={basePrice > 0 ? basePrice : undefined}
                  aria-describedby="expectedPriceHelp"
                  type="number"
                  inputMode="numeric"
                  min="1"
                  step="1"
                  required
                  value={expectedPrice}
                  onChange={(K) => setExpectedPrice(K.target.value)}
                  placeholder="Enter the price you expect"
                  className="flex-1 min-w-0 px-3.5 py-2.5 text-sm focus:outline-none"
                />
              </div>
              <p id="expectedPriceHelp" className="text-xs text-slate-600 mt-1.5" aria-live="polite">
                {basePrice > 0 && Number(expectedPrice) > basePrice
                  ? <span className="font-bold text-red-700">Enter up to {formatPrice(basePrice)}.</span>
                  : basePrice > 0 ? "Maximum " + formatPrice(basePrice) : expectedPrice
                  ? `You expect ${formatPrice(Number(expectedPrice))}`
                  : "This helps our team prepare a fair final offer."}
                {estimate > 0 && ` • Our estimate: ${formatPrice(estimate)}`}
              </p>
            </Section>
            {saveError && (
              <p
                role="alert"
                className="flex items-center gap-2 text-xs font-semibold text-red-700 bg-red-50 border border-red-100 rounded-xl px-3 py-2.5"
              >
                <i className="fa-solid fa-circle-exclamation" />
                {saveError}
              </p>
            )}
            <div className="pt-1 space-y-3">
              <button
                type="submit"
                disabled={saving}
                className="w-full bg-brand-600 hover:bg-brand-700 disabled:opacity-70 disabled:cursor-wait text-white font-bold text-sm py-3.5 rounded-xl shadow-lg shadow-brand-500/20 transition flex items-center justify-center gap-2"
              >
                {saving ? (
                  <>
                    <i className="fa-solid fa-spinner fa-spin" />
                    {signingIn ? "Signing in…" : "Confirming…"}
                  </>
                ) : !user ? (
                  <>
                    <span className="rounded-full bg-white p-1"><GoogleIcon /></span>
                    Continue with Google to confirm
                  </>
                ) : (
                  <>
                    Confirm Pickup
                    <i className="fa-solid fa-arrow-right text-xs" />
                  </>
                )}
              </button>
              {!user && (
                <p className="text-[11px] text-slate-500 text-center">
                  Your pickup is booked as soon as you sign in.
                </p>
              )}
            </div>
            </>}
          </form>
        )}
      </main>
    </>
  );
}
